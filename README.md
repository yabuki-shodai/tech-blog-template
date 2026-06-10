# Tech Blog Template

![トップページのスクリーンショット](public/docs/toppage.png)

# 使い方

## 1. メンバーの登録
表示させたいユーザーを下記に記載。
src/configs/member.ts
```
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

];


```

## 2. サイトのタイトルなどを設定
基本設定は下記のファイルで行う。

src/configs/settings.ts
```
export const settings: Settings = {
  companyName: process.env.COMPANY_NAME ?? null,
  companyURL: process.env.COMPANY_URL ?? null,
  githubURL: process.env.GITHUB_URL ?? null,
  aboutURL: process.env.ABOUT_URL ?? null,
  blogTitle: "SDI Tech Blog",
  blogSubTitle: "最新記事",
  blogDescription: "株式会社SDIのエンジニアが、Web開発、クラウド、AI活用、セキュリティ、開発プロセスに関する技術情報を発信しています。",
}
```
ハードコーディングをしたくない場合は`.env`に記載してください。

## 3. 動作確認
```
npm run build
npm run start
```

# デプロイの方法

## 1. AWS 
## 2. Vercel


# デモサイト
https://tech-blog-template.vercel.app/
