# Sunny Kids 英语乐园（3–6 岁启蒙与互动学习）

面向 3–6 岁儿童的零依赖静态英语启蒙应用，支持 **Web / PWA / GitHub Pages / Vercel / Capacitor Android APK**。主打「有计划的每日微任务 + 娱乐闯关」，内置 **474 个离线 MP3 音频**，国内网络与离线环境也可即点即听。

## 在线访问

- **GitHub Pages**：`https://dapenggg.github.io/sunny-kids-english/`
- **Vercel**：`https://sunny-kids-english.vercel.app/`（微信/QQ 内置浏览器可能拦截 `*.vercel.app` 二级域名，建议使用系统浏览器打开）
- **访问统计后台**：`/admin.html`（基于 Supabase，密码校验后查看全端 UV/PV 与互动排行）

## 核心功能（v2.0）

| 模块 | 内容与亮点 |
| --- | --- |
| **📅 今日学习计划 & 贴纸屋** | 支持 **3–4 岁亲子 / 4–5 岁启蒙 / 5–6 岁进阶** 三档难度；每天按日期自动轮换 3 个微任务（学主题词 → 绘本/跟读 → 趣味小游戏）；7 天连续打卡日历 + 16 个星星兑换贴纸 |
| **🔤 字母学习与描红** | 26 个英文字母发音、代表词、连续朗读与描红练习弹窗 |
| **🧸 主题单词** | **14 个主题、114 个单词**（动物、水果、颜色、数字、校园、动作、美食、交通工具、身体、家庭、天气、衣服、居家、情绪） |
| **📚 绘本跟读** | **18 套绘本、164 页**，覆盖高频生活场景；支持 **一键自动翻页连读** 与进度星标 |
| **🎤 场景跟读** | **6 大日常对话场景、42 句短句**（打招呼、餐桌礼仪、情绪表达、玩具分享、天气穿搭、去公园）；支持语音识别判定，兼容无语音识别环境下的自评打卡 |
| **🗺️ 趣味闯关 & 小游戏** | 主题闯关地图（按关解锁 + 星级奖励）、**翻翻乐记忆配对**、**戳泡泡听音找图**、听音选图、首字母配对 |
| **✏️ 拼写 & 句型** | **37 个拼写单词**（简单 18 / 进阶 19）与 **20 个常用句子** 排词练习 |
| **🔊 离线音频** | `audio/` 内置 **474 个标准 MP3 音频**（由 `audio-map.js` 索引），本地优先播放，网络/TTS 自动兜底 |
| **📊 匿名访问统计** | 通过 `analytics.js` 上报匿名访问事件到 Supabase（自动区分 `vercel` / `pages` / `apk` / `web`），`admin.html` 提供趋势图、端/设备分布与热门模块排行 |

> 说明：孩子端的学习进度（星星、打卡日历、贴纸、绘本/跟读进度、闯关星级、难度档位）默认保存在各自设备的 `localStorage` 中，无需登录即可使用。

## 项目结构

```text
.
├── index.html                 # 主页面（学习乐园）
├── admin.html                 # 访问统计后台（密码保护）
├── styles.css                 # 样式与响应式布局
├── app.js                     # 核心数据与交互逻辑
├── analytics.js               # Supabase 匿名埋点上报
├── audio-map.js               # 离线音频索引（474 条）
├── audio/                     # 预生成的 MP3 音频资源
├── sw.js                      # Service Worker（应用壳 network-first，音频 cache-first）
├── manifest.json              # PWA 配置
├── scripts/
│   ├── copy-web.mjs           # 复制静态资源与 audio/ 到 www/
│   └── generate-audio.mjs     # 增量生成并校验 MP3 音频与 audio-map.js
├── android/                   # Capacitor Android 工程
└── .github/workflows/         # GitHub Pages 与 Android APK 自动构建部署
```

## 本地开发与构建

```bash
# 检查 JS 语法
node --check app.js
node --check analytics.js
node --check sw.js
node --check scripts/generate-audio.mjs

# 构建静态发布目录 www/
npm run prepare:web

# 同步到 Capacitor Android 工程
npm run cap:sync
```

### 补齐新增词句的离线音频

新增单词、句子、绘本页或场景跟读短句后，运行：

```bash
node scripts/generate-audio.mjs
```

脚本会增量生成缺失的音频（跳过已有的合法 MP3，拒绝 WAV 伪装文件），并同步更新 `audio-map.js`。

## 相关文档

- [Android APK 构建说明](./ANDROID_BUILD.md)
- [iPad 部署说明](./IPAD_DEPLOY.md)

## 分支约定

仓库采用功能分支开发并合入 `main`，合并/同步时**保留远程功能分支**：
- `main`：主分支（自动触发 GitHub Pages / Vercel / Android APK 构建）
- `feat/v2-kids-learning-plan-and-scenes`：v2.0 学习计划、绘本、跟读与小游戏
- `fix/audio-complete-and-wav`：补齐全部 474 个合法 MP3 并修复共享音频复用
- `feat/supabase-analytics-admin`：Supabase 匿名访问统计与 `admin.html` 后台
