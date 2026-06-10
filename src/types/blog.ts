type Blog = {
  title: string;
  link: string;
  contentSnippet?: string;
  publishedAt?: string;
  dateMiliSeconds: number;
  member: {
    name: string;
    avatarUrl: string;
    role: string;
  };
};

export type { Blog };
