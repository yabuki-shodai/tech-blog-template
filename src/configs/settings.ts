type Settings = {
  companyName: string | null;
  companyURL: string | null;
  githubURL: string | null;
  aboutURL: string | null;
  blogTitle: string | null;
  blogSubTitle: string | null;
  blogDescription: string | null;
}

export const settings: Settings = {
  companyName: process.env.COMPANY_NAME ?? null,
  companyURL: process.env.COMPANY_URL ?? null,
  githubURL: process.env.GITHUB_URL ?? null,
  aboutURL: process.env.ABOUT_URL ?? null,
  blogTitle: "SDI Tech Blog",
  blogSubTitle: "最新記事",
  blogDescription: "株式会社SDIのエンジニアが、Web開発、クラウド、AI活用、セキュリティ、開発プロセスに関する技術情報を発信しています。",
}