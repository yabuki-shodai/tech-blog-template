import { Member } from "../configs/member";
import { Blog } from "@/types/blog";
import Parser from "rss-parser";

const parser = new Parser();

const normalizeSourceUrl = (sourceUrl: string): string => {
  // Zenn のプロフィール URL が渡されても feed を取得できるようにそろえる。
  if (sourceUrl.includes("zenn.dev") && !sourceUrl.endsWith("/feed")) {
    return `${sourceUrl.replace(/\/$/, "")}/feed`;
  }

  return sourceUrl;
};

const isValidBlogItem = (title?: string, link?: string): title is string => {
  if (!title || !link) {
    return false;
  }

  try {
    const { protocol } = new URL(link);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
};

const createBlog = (
  member: Member,
  item: {
    title?: string;
    contentSnippet?: string;
    link?: string;
    isoDate?: string;
  },
): Blog | null => {
  const { title, contentSnippet, link, isoDate } = item;
  if (!isValidBlogItem(title, link)) {
    return null;
  }

  return {
    title,
    contentSnippet: contentSnippet?.replace(/\n/g, ""),
    link: link ?? "",
    publishedAt: isoDate,
    dateMiliSeconds: isoDate ? new Date(isoDate).getTime() : 0,
    member: {
      name: member.name,
      avatarUrl: member.avatarUrl,
      role: member.role,
    },
  };
};

const fetchMemberBlogs = async (member: Member, sourceUrl: string): Promise<Blog[]> => {
  const normalizedUrl = normalizeSourceUrl(sourceUrl);
  const feed = await parser.parseURL(normalizedUrl);

  if (!feed?.items?.length) {
    return [];
  }

  // フィードによって欠けている項目があるので、表示に使える記事だけ残す。
  return feed.items.flatMap((item) => {
    const blog = createBlog(member, item);
    return blog ? [blog] : [];
  });
};

export const getBlogs = async (members: Member[]): Promise<Blog[]> => {
  const blogGroups = await Promise.all(
    members.flatMap((member) =>
      member.sourceUrls.map((sourceUrl) => fetchMemberBlogs(member, sourceUrl)),
    ),
  );

  return blogGroups.flat().sort((a, b) => b.dateMiliSeconds - a.dateMiliSeconds);
};
