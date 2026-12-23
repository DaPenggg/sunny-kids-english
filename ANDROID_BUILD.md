# Sunny Kids Android APK 打包说明

本工程已经完成 **Capacitor 7 + Android 原生工程** 初始化，并配置好了网络与麦克风权限（用于在线语音朗读与跟读检测）。

## 关键文件
- `capacitor.config.json` — App 包名 `com.sunnykids.english`、名称 `Sunny Kids`，`webDir` 指向 `dist/`
- `vite.config.js` — Vite 构建配置（经典脚本原样输出，不加 hash）
- `android/` — 原生 Android Gradle 工程
- `android/app/src/main/AndroidManifest.xml` — 已声明 `INTERNET`、`RECORD_AUDIO`、`MODIFY_AUDIO_SETTINGS`
- `.github/workflows/build-android-apk.yml` — GitHub Actions 自动编译 Debug APK

## 方法 A：GitHub 云端自动编译 APK（推荐，免装环境）
1. 在 GitHub 新建一个仓库，把 `/root/kids-english` 推送上去：
   ```bash
   cd /root/kids-english
   git init
   git add .
   git commit -m "feat: add Capacitor Android project"
   git branch -M main
   git remote add origin <你的仓库地址>
   git push -u origin main
   ```
2. 推送后，GitHub **Actions** 会自动运行 `Build Android APK`。
3. 完成后在 **Artifacts** 里下载 `sunny-kids-debug-apk`，解压得到 `app-debug.apk`，直接发到安卓手机/平板安装即可！

## 方法 B：本地 Android Studio 编译
1. 安装 **Android Studio**（自带 Java 与 Android SDK）。
2. 在项目目录执行：
   ```bash
   npm run cap:sync
   npx cap open android
   ```
3. 在 Android Studio 中点击 **Build → Build Bundle(s) / APK(s) → Build APK(s)** 即可生成 APK。

## 以后改完网页怎么更新到 App？
```bash
cd /root/kids-english
npm run cap:sync
```
然后重新执行方法 A 或方法 B 打包即可。
