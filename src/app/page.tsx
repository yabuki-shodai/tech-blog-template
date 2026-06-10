import { getBlogs } from "@/feed/get-blogs";
import Image from "next/image";
import Link from "next/link";
import { members } from "../configs/member";
import { settings } from "@/configs/settings";

export default async function Home() {
  const blogs = await getBlogs(members);

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-[calc(100vh-160px)]">
      <div className="container mx-auto px-4 pt-10">
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">
          {settings.blogSubTitle}
        </h1>

        <p className="mt-6 text-base leading-8 text-slate-300 md:text-lg">
          {settings.blogDescription}
        </p>
      </div>

      <div className="py-10 flex-1">
        <div className="mx-auto max-w-5xl px-4">
          <ul className="grid grid-cols-1 gap-y-14 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
            {blogs.map((blog) => (
              <li key={blog.link} className="w-full text-center">
                <Link
                  href={blog.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full border-b border-slate-700 pb-8"
                >
                  <div className="flex justify-center">
                    <Image
                      src={blog.member.avatarUrl}
                      alt={blog.member.name}
                      width={120}
                      height={120}
                      className="rounded-full object-cover"
                    />
                  </div>

                  <p className="mt-5 text-xl font-bold text-white">{blog.member.name}</p>
                  <div className="mt-2 inline-block rounded bg-sky-950/60 px-3 py-1">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-400">
                      {blog.member.role}
                    </p>
                  </div>

                  <p className="mt-6 text-2xl font-bold leading-tight text-white md:text-3xl">
                    {blog.title}
                  </p>
                  <p className="mt-4 line-clamp-2 text-sm leading-7 text-gray-300">
                    {blog.contentSnippet}
                  </p>
                  <p className="mt-4 text-sm text-gray-400">
                    {new Date(blog.publishedAt ?? "").toLocaleDateString("ja-JP", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
