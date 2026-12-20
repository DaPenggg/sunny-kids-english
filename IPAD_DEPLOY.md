# iPad / 手机免费 HTTPS 部署与安装指南

## 方式一：GitHub Pages（推荐，推送即自动更新）
1. 在 [GitHub](https://github.com/new) 新建一个仓库（例如 `sunny-kids-english`，设为 **Public** 即可免费开启 Pages）。
2. 在 `/root/kids-english` 目录执行：
   ```bash
   cd /root/kids-english
   git init
   git add .
   git commit -m "init: Sunny Kids English PWA"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/sunny-kids-english.git
   git push -u origin main
   ```
3. 打开 GitHub 仓库 → **Settings → Pages**：
   - **Source** 选择 **GitHub Actions**。
4. 等待约 1 分钟，`Deploy to GitHub Pages` 完成后，就会得到免费 HTTPS 地址：
   ```
   https://<你的用户名>.github.io/sunny-kids-english/
   ```
   （顺便，同一个仓库的 **Actions** 里还会自动帮你编译安卓 **`app-debug.apk`**！）

## 方式二：Cloudflare Pages（更省事，不用敲 git 命令）
1. 打开 [Cloudflare Pages](https://dash.cloudflare.com/) → **Workers & Pages → Create → Upload assets**。
2. 直接把 `/root/kids-english/www` 文件夹里的文件（共 7 个：`index.html`、`styles.css`、`app.js`、`manifest.json`、`sw.js`、`icon-192.png`、`icon-512.png`）拖进去上传即可！
3. 上传完立刻得到 `https://xxx.pages.dev` 免费 HTTPS 网址。

## 在 iPad 上安装为桌面 App
1. 用 iPad 的 **Safari** 打开上面生成的 `https://...` 网址。
2. 点击右上角 **分享图标（方框带向上箭头） → 「添加到主屏幕」**。
3. 点击 **「添加」**，桌面就会出现 **Sunny Kids 小太阳图标**，打开就是全屏无地址栏的 App！

## 以后改完网页怎么同步？
- 用方式一：`git add . && git commit -m "update" && git push`，约 1 分钟自动更新！
- 用方式二：运行 `npm run prepare:web`，重新上传 `www/` 文件夹即可。
