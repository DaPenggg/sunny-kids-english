# Sunny Kids 英语乐园（3–6 岁启蒙与互动学习）

面向 3–6 岁儿童的零依赖静态英语启蒙应用，支持 **Web / PWA / GitHub Pages / Vercel / Capacitor Android APK**。主打「有计划的每日微任务 + 娱乐闯关」，内置 **1051 个离线 MP3 音频**，国内网络与离线环境也可即点即听。

## 在线访问

- **GitHub Pages**：`https://dapenggg.github.io/sunny-kids-english/`
- **Vercel**：`https://sunny-kids-english.vercel.app/`（微信/QQ 内置浏览器可能拦截 `*.vercel.app` 二级域名，建议使用系统浏览器打开）
- **访问统计后台**：`/admin.html`（基于 Supabase，密码校验后查看全端 UV/PV 与互动排行）

## 核心功能（v2.0）

| 模块 | 内容与亮点 |
| --- | --- |
| **📅 今日学习计划 & 贴纸屋** | 支持 **3–4 岁亲子 / 4–5 岁启蒙 / 5–6 岁进阶** 三档难度；每天按日期自动轮换 3 个微任务（学主题词 → 绘本/跟读 → 趣味小游戏）；7 天连续打卡日历 + 42 个星星兑换贴纸 |
| **🔤 字母学习与描红** | 26 个英文字母发音、代表词、连续朗读与描红练习弹窗 |
| **🧸 主题单词** | **20 个主题、273 个单词**（动物、水果、颜色、数字、校园、动作、美食、交通工具、身体、家庭、天气、衣服、居家、情绪、形状、蔬菜、海洋、职业、乐器、太空） |
| **📚 绘本跟读** | **45 套绘本、380 页**，覆盖高频生活场景；支持 **一键自动翻页连读** 与进度星标 |
| **🎤 场景跟读** | **19 个日常场景、158 句短句**（打招呼、餐桌礼仪、情绪表达、玩具分享、天气穿搭、去公园、起床刷牙、超市、看医生等）；支持语音识别判定，兼容无语音识别环境下的自评打卡 |
| **🗺️ 趣味闯关 & 小游戏** | 主题闯关地图（按关解锁 + 星级奖励）、**翻翻乐记忆配对**、**戳泡泡听音找图**、听音选图、首字母配对 |
| **✏️ 拼写 & 句型** | **117 个拼写单词**（简单 58 / 进阶 59）与 **108 个常用句子** 排词练习 |
| **🔊 离线音频** | `audio/` 内置 **1051 个标准 MP3 音频**（由 `audio-map.js` 索引），本地优先播放，网络/TTS 自动兜底 |
| **📊 匿名访问统计** | 通过 `analytics.js` 上报匿名访问事件到 Supabase（自动区分 `vercel` / `pages` / `apk` / `web`），`admin.html` 提供趋势图、端/设备分布与热门模块排行 |

> 说明：孩子端的学习进度（星星、打卡日历、贴纸、绘本/跟读进度、闯关星级、难度档位）默认保存在各自设备的 `localStorage` 中，无需登录即可使用。

## 3–6 岁分层功能

应用按年龄分三档，内容和界面会随档位自动调整（数据来自 `AGE_TIER_PROFILES`，见 `app.js` 的 `AGE-TIER-B0` 标记块）：

| 年龄档 | key | 定位 | 说明 |
| --- | --- | --- | --- |
| 🧸 3–4 岁亲子 | `seed` | 听、做、指认 | 只保留 5 个入口（今日计划 / 主题单词 / 绘本 / 闯关 / 贴纸）；无 SRS 复习、无麦克风评分；闯关只保留 2 选项听音选图；护眼默认 10 分钟 |
| 🌱 4–5 岁启蒙 | `starter` | 听 + 跟读 | 9 个入口全开；SRS 每日上限 8；护眼默认 15 分钟 |
| 🚀 5–6 岁进阶 | `explorer` | 说 + 拼读 | 9 个入口全开；SRS 每日上限 8、选项更多；护眼默认 20 分钟 |

> SRS 每日上限以代码为准：`app.js` 的 `AGE_TIER_PROFILES`（seed 0 / starter 8 / explorer 8）。

分层新增的主要模块：

- **L1 亲子绘本**（`books-l1.js`）：10 本短句重复的亲子小绘本，并入绘本跟读。
- **2 选项听音**（`listen2.js` / `listen2.css`）：seed 档专用大图卡听音，一次 5 题。
- **seed 今日计划**（`plan-seed.js` / `plan-seed.css`）：2 个亲子小任务（绘本 / 听音），完成进度跨刷新保留。
- **家长共读卡**（`coach-tips.js`）：家长中心按当前年龄档给出共读建议。
- **分龄 SRS / 护眼 / 周报**：seed 不排队复习、周报用不含正确率的 seed 模板，护眼默认值按时段调整。

如何切换年龄档：

1. **今日计划页顶部**的「🧸 3–4岁亲子 / 🌱 4–5岁启蒙 / 🚀 5–6岁进阶」按钮，点一下立即生效；
2. **家长中心 → 宝宝年龄档**（家长 PIN 保护），适合家长设置；
3. **宝宝档案**（右上角「切换/同步」）新建档案时可选择年龄档，不同宝宝可以各用一档。

切换只影响后续的内容推荐与可见模块，已有的星星、贴纸、绘本和闯关进度不会丢失。家庭同步码（`family-sync.js`）也会同步儿歌、TPR、听音、seed 计划和 SRS 这些新进度。

## 项目结构

```text
.
├── index.html                 # 主页面（学习乐园）
├── admin.html                 # 访问统计后台（密码保护）
├── styles.css                 # 样式与响应式布局
├── app.js                     # 核心数据与交互逻辑
├── analytics.js               # Supabase 匿名埋点上报
├── audio-map.js               # 离线音频索引（1051 条）
├── audio/                     # 预生成的 MP3 音频资源
├── sw.js                      # Service Worker（应用壳 network-first，音频 cache-first）
├── manifest.json              # PWA 配置
├── vite.config.js             # Vite 开发服务器 / 生产构建配置
├── vercel.json                # Vercel 构建命令与输出目录
├── scripts/
│   ├── vite-entry.js          # Vite build 的空入口（构建后删除）
│   ├── copy-web.mjs           # 旧流程：复制静态资源与 audio/ 到 www/
│   ├── generate-audio.mjs     # 增量生成并校验 MP3 音频与 audio-map.js
│   ├── lib/app-data.mjs       # Node 侧加载纯数据（主题词/绘本/跟读…），供脚本共用
│   ├── check-syntax.mjs       # 全量 JS 语法检查（node --check）
│   ├── content-check.mjs      # 主题 × 三档矩阵 + 音频映射覆盖校验
│   ├── html-check.mjs         # HTML 标签闭合 / 结构校验（parse5）
│   └── smoke.mjs              # 三档浏览器 smoke + 三视口可见性探针（Playwright）
├── android/                   # Capacitor Android 工程
└── .github/workflows/         # CI 回归、GitHub Pages 与 Android APK 自动构建部署
```

## 开发 / 构建 / 部署

需要 Node.js 22+（与 GitHub Actions 一致）。

```bash
npm install      # 安装依赖（包含 Vite）
npm run dev      # 开发服务器，默认 http://localhost:5173
npm run build    # 生产构建，输出到 dist/
npm run preview  # 本地预览 dist/，默认 http://localhost:4173
```

构建说明：应用保持纯 HTML/CSS/JS（无框架、经典 `<script>` 标签）。`vite.config.js` 只提供开发服务器与构建编排，不把现有脚本转成 ES module，也不给文件加 hash；`dist/` 中的文件名（包括 `index.html` 里的 `?v=` 查询串）与源码一致，因此 `sw.js` 的预缓存列表始终和实际产物匹配，离线缓存继续可用。`audio/` 与 `audio-map.js` 原样复制。

部署：

- **GitHub Pages**：`.github/workflows/deploy-pages.yml` 在 `main` 推送后执行 `npm ci && npm run build`，发布 `dist/`。
- **Vercel**：`vercel.json` 指定 `buildCommand: npm run build`、`outputDirectory: dist`（也可以在 Vercel 项目设置里配置）。
- **Android（Capacitor）**：`capacitor.config.json` 的 `webDir` 已改为 `dist`，同步前会先构建：

```bash
npm run cap:sync      # = npm run build && npx cap sync android
npx cap open android  # 可选：打开 Android Studio
```

旧的 `npm run prepare:web`（复制到 `www/`）保留用于兼容旧流程，不再用于 Capacitor。

### 检查 JS 语法

```bash
npm run check:syntax   # 对仓库内全部 .js/.mjs 执行 node --check
```

### CI 回归（三档 smoke + 内容矩阵）

`.github/workflows/ci.yml` 在 push / PR 时跑三个 job：

```bash
npm run check:syntax    # 语法
npm run check:content   # 主题 × 三档无空档 + audio-map 100% 覆盖
npm run check:html      # HTML 标签闭合 / 结构
npx playwright install chromium   # 首次跑 smoke 前安装浏览器
npm run test:smoke      # seed / starter / explorer：打开、切 tab、完成 1 个任务、家长中心、周报
```

`test:smoke` 只依赖开发依赖 `playwright`，用本地静态服务器加载真实页面，不进入应用运行依赖；除完整流程外，还会在 **390×844 / 768×1024 / 1024×768** 三种视口下逐个点击可见 tab，断言内容区真实可见（高度 > 50）且 0 JS 错误。`check:html` 用 parse5 校验容器标签闭合，防止 tab 面板被嵌进隐藏容器的事故再次发生。

### 补齐新增词句的离线音频

新增单词、句子、绘本页或场景跟读短句后，运行：

```bash
node scripts/generate-audio.mjs
```

脚本会从 `app.js` 与各内容扩充包（`data-words.js`、`books-l1.js`、`data-shadow.js`、`data-sentences.js`、`data-spelling.js`、`data-books-more.js`）汇总所有可发音文本，增量生成缺失音频（跳过已有的合法 MP3，拒绝 WAV 伪装文件），并同步更新 `audio-map.js`。

## 相关文档

- [Android APK 构建说明](./ANDROID_BUILD.md)
- [iPad 部署说明](./IPAD_DEPLOY.md)

## 分支约定

仓库采用功能分支开发并合入 `main`，合并/同步时**保留远程功能分支**：
- `main`：主分支（自动触发 GitHub Pages / Vercel / Android APK 构建）
- `feat/v2-kids-learning-plan-and-scenes`：v2.0 学习计划、绘本、跟读与小游戏
- `fix/audio-complete-and-wav`：补齐全部 474 个合法 MP3 并修复共享音频复用
- `feat/supabase-analytics-admin`：Supabase 匿名访问统计与 `admin.html` 后台
