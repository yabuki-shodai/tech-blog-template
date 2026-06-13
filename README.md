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
github上に値を残したくない場合は`.env`に記載してください。

## 3. 動作確認
```
npm run dev
```

# デプロイの方法

# 1. AWS 

### コマンドの実行
```
npm run build

mkdir infra/aws/terraform.tfvars
```

terraform.tfvarsに値を設定。

```hcl
aws_region  = "ap-northeast-1"
bucket_name = "your-tech-blog-bucket" # backet_nameは全世界で固有のものを設定する必要がある。
```

### Terraform を適用
```bash
cd infra/aws
terraform init
terraform apply
```

## デモサイト
https://d34szx9079pl5m.cloudfront.net"


# 3. Vercel


## デモサイト
https://tech-blog-template.vercel.app/
