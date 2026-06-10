
type Member = {
  name: string;
  avatarUrl: string;
  role: string;
  bio: string;
  sourceUrls: Array<string>;
};

export type { Member };

export const members: Member[] = [
  {
    name: "Yabuki Shodai",
    avatarUrl: "https://github.com/yabuki-shodai.png",
    role: "Frontend Engineer",
    bio: "個人でWebアプリを作っています。",
    sourceUrls: [
      "https://qiita.com/sdi/feed",
    ],
  },
  {
    name: "SDI",
    avatarUrl: "/avators/a.png",
    role: "CEO",
    bio: "I'm a software engineer.",
    sourceUrls: [
      "https://note.com/sdi2025/rss"
    ],
  },
  {
    name: "John Doe",
    avatarUrl: "/avators/b.png",
    role: "CTO",
    bio: "I'm a software engineer.",
    sourceUrls: [

      "https://zenn.dev/sdi829/feed",
    ],
  }
];
