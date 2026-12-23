# Vite 打包改造报告

## 分支与提交

- 分支：`DaPenggg/vite-build`
- 主改造 commit：`b1c2b9e`（`build(vite): add Vite dev/build pipeline with verbatim static output`）
- 未 push、未合并 `main`。

## Vite 配置要点（`vite.config.js`）

- `base: './'`：GitHub Pages 项目子路径、Vercel 根路径与 Capacitor `file://` 都可用。
- `publicDir: false`，由自定义插件 `sunny-kids:copy-static-app` 在构建结束时复制静态资源：
  - 根目录所有 `.html/.css/.js/.json/.png/.svg/.ico/.webmanifest/.txt` 文件（排除 `package.json`、`package-lock.json`、`capacitor.config.json`、`vite.config.js`）；
  - `audio/` 整个目录原样复制。
- 不经过 Vite 的 HTML 资源管线：`index.html`、经典 `<script>`、CSS 链接和 `?v=` 查询串全部保持原样，因此 `sw.js` 的预缓存 URL 与实际产物完全一致。
- 关闭 hash：`entryFileNames/chunkFileNames = 'vite-entry.js'`，`assetFileNames = '[name][extname]'`；`modulePreload: false`，不向经典脚本注入 module preload。
- `scripts/vite-entry.js` 是仅供 `vite build` 使用的空入口，构建后从 `dist/` 删除。
- `build.outDir: 'dist'`、`emptyOutDir: true`。

## dist 结构

共 507 个文件：33 个顶层文件 + 474 个音频。

```text
dist/
├── index.html, admin.html
├── 10 个 CSS（styles/srs/parent/report/eyecare/stability/songs/tpr/listen2/plan-seed）
├── 18 个 JS（app/audio-map/analytics/family-sync/books-l1/data-songs/songs/
│              data-tpr/tpr/listen2/plan-seed/srs/coach-tips/parent/report/
│              eyecare/stability/sw）
├── manifest.json, icon-192.png, icon-512.png
└── audio/（474 个 MP3）
```

## 部署配置改动

- **Vercel**：新增 `vercel.json`，`buildCommand: npm run build`，`outputDirectory: dist`。
- **GitHub Pages**：`.github/workflows/deploy-pages.yml` 改为 `npm ci` → `npm run build` → 上传 `dist/`（保留 `.nojekyll`）。Android APK workflow 未改动。
- **Capacitor**：`capacitor.config.json` 的 `webDir` 由 `www` 改为 `dist`；`cap:sync` 改为 `npm run build && npx cap sync android`。旧的 `prepare:web`（复制到 `www/`）保留兼容。
- **README / ANDROID_BUILD.md / IPAD_DEPLOY.md**：补充开发、构建、部署与 `npx cap sync` 流程。

## Android 流程建议

`npm run cap:sync` 现在会先生成 `dist/` 再同步到 `android/app/src/main/assets/public`（该目录已被 Android 的 `.gitignore` 忽略）。本地已验证 `npx cap sync android` 成功。APK 打包仍由原有 GitHub Actions 完成，无需改 workflow。

## 验证结果

环境：Node 22.23.4、npm 10.9.9、Vite 8.4.5。

- `npm ci && npm run build`：成功。
- `dist/` 必需文件：33/33 存在；所有顶层文件与源文件 SHA-256 一致；474 个音频与 `audio/` 逐字节一致。
- 未泄漏 `package.json`、`package-lock.json`、`vite.config.js`、`capacitor.config.json`、`vite-entry.js`。
- `sw.js`：32 条 `APP_SHELL` 全部存在于 `dist/`；`index.html` 的 30 条资源引用全部存在且全部被预缓存覆盖。
- 运行时（jsdom，真实执行全部经典脚本）：
  - `vite preview`（dist）：0 JS 错误；9 个 tab；seed 显示 5 个 tab、starter/explorer 各 9 个；SRS 与麦克风入口仅 seed 隐藏；三档所有可见面板均可切换且有内容。
  - `vite dev`：0 JS 错误，三档结果相同。
  - 离线：直接以 `file://` 打开 `dist/index.html`（无服务器、无网络）0 JS 错误，三档导航正常。
- 改造前后对照：用静态服务器直接托管源码根目录 vs `vite preview` 托管 `dist/`，tab 数、各档可见 tab、面板激活状态和错误数完全一致（仅随机题目的文本长度不同）。

## 遗留风险

- 本环境没有无头/真实浏览器，Service Worker 的真实断网重载未实测；已通过“预缓存列表与实际产物逐项匹配 + file:// 离线加载”覆盖，建议部署后用浏览器 DevTools 做一次 Offline 重载确认。
- Android APK 未在本机编译（无 Android SDK），只验证了 `cap sync`；APK 由现有 CI 构建。
- 静态复制清单按扩展名动态收集，未来若在根目录新增部署配置类 `.json/.js` 文件，需要加入 `STATIC_EXCLUDE`。
