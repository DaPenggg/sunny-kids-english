# Sunny Kids 3–6 岁英语启蒙课程框架

> 文档版本：v1.0（2026-12-23）
> 适用产品：Sunny Kids 英语乐园（Web / PWA / Android APK）
> 文档性质：课程设计文档，只描述内容与模块策略，不含代码改动
> 数据基线：`app.js` / `index.html`（v3.0 Phase 1 + Phase 2；SRS 复习、家长中心、周报海报、护眼锁已在代码中）
> 读者：产品、教研、内容制作、前端开发、家长运营

---

## 0. 一页纸摘要

1. **3–6 岁应拆成三档，而不是两档**：3–4 岁「亲子听做」（单次 5–10 分钟）、4–5 岁「启蒙」（10–15 分钟）、5–6 岁「进阶」（15–20 分钟）。现有 App 只有 `starter`（4–5 岁）和 `explorer`（5–6 岁）两档，3–4 岁是新增档位（建议 key：`seed`）。
2. **4–6 岁主干已有可复用内容**：26 个字母、14 个主题 114 个单词、18 套 164 页绘本、6 个场景 42 句跟读、20 个句型、37 个拼写词、14 关闯关、16 个贴纸、474 条离线音频。3–4 岁真正缺的是：L1 词卡、TPR 指令、公版儿歌、亲子押韵绘本，以及「隐藏高难模块」的分档能力。
3. **课程结构采用「10 个主题 × 3 个难度级」的螺旋式课程**：同一主题在 3–4、4–5、5–6 各学一遍，词汇与句型逐级加深；一个学年覆盖 10 个主题（每主题约 3 周，每 5 周 1 个复习周）。
4. **3–4 岁明确不做发音评测、不做字母测验**（首字母配对、拼写、描红计时都隐藏），只保留听、指认、TPR、亲子跟读与贴纸。这是由低龄儿童的注意力、口腔发育与语音识别准确率共同决定的硬边界。
5. **每个单元固定「看听 → 做 → 说 → 玩 → 复习」五段式**，分别对应 App 的主题单词/绘本、TPR 动作卡（新增）、跟读/句型、闯关/拼写、SRS/贴纸/家长中心，确保课程可以落进现有页面而不需要重做导航。
6. **Phase B 优先级**：先做 3–4 岁分档与 L1 内容（P0），再做 2 选项听音、SRS 分龄、家长设置（P1），最后做 L3 对话扩展与发音提示（P2）。

---

## 1. 现有内容盘点：什么能直接复用

### 1.1 现有模块与内容清单

数据来自 `app.js` 顶部常量与 `index.html` 的 9 个 tab（行号为本文档基线的参考位置）：

| 内容 | 数量 | 数据源 | 对课程的用途 |
| --- | --- | --- | --- |
| 字母卡 | 26 个字母（发音、代表词、描红） | `ALPHABET`（app.js:3）、`#tab-alphabet` | 4–5 岁认读、5–6 岁自然拼读 |
| 主题单词 | 14 类 / 114 词 | `CATEGORIES`（app.js:32）、`#tab-words` | 各主题的词汇主干 |
| 绘本 | 18 套 / 164 页 | `BOOK_SETS`（app.js:315）、`#tab-book` | 看听输入与跟读输出 |
| 场景跟读 | 6 场景 / 42 句 | `SHADOW_SCENES`（app.js:609）、`#tab-shadow` | 4–5 岁情境句、5–6 岁对话 |
| 句型造句 | 20 句 | `SENTENCES`（app.js:291）、`#tab-sentence` | 5–6 岁语序与输出 |
| 拼写 | 37 词（简单 18 / 进阶 19） | `SPELLING_WORDS`（app.js:247）、`#tab-spelling` | 5–6 岁字母音与拼读 |
| 趣味闯关 | 14 关（每关 5 题）+ 听音选图、首字母、翻翻乐、戳泡泡 | `renderStageMap`（app.js:2520）、`#tab-quiz` | 玩与检测 |
| 贴纸勋章 | 16 个可兑换贴纸 | `STICKERS`（app.js:703）、`#tab-stickers` | 全年龄奖励 |
| 离线音频 | 474 条 MP3 | `audio/`、`audio-map.js`、`scripts/generate-audio.mjs` | 无网可用、发音统一 |
| SRS 复习 | 间隔 1/2/4/7/15 天，每日上限 8 个 | `SRS_INTERVALS`、`SRS_DAILY_CAP`（app.js:1117–1118） | 4–6 岁记忆闭环 |
| 家长中心 | 学习统计、时长上限、护眼设置、周报海报 | `#parentModal`、`#weeklyPosterCanvas` | 家长管理与共学 |
| 护眼锁 | 默认 15 分钟提醒 + 每日 20 分钟上限 | `#eyeRestModal`、`state.settings` | 全年龄屏幕保护 |

### 1.2 现有年龄段与课程分档的差距

当前年龄档只有两个：

| 现有档位 | UI 文案 | 实际影响的逻辑 |
| --- | --- | --- |
| `starter` | 🌱 4–5岁启蒙 | 今日计划 4 个词 / 2 页绘本；翻翻乐 4 对；泡泡 5 个 |
| `explorer` | 🚀 5–6岁进阶 | 今日计划 6 个词 / 3 页绘本；翻翻乐 6 对；泡泡 7 个 |

年龄档目前**只影响今日计划、翻翻乐对数、泡泡数量**，不影响导航可见性、语音评测、SRS 上限或护眼默认值。对 3–4 岁来说，这远远不够，因为 3–4 岁最需要隐藏的恰恰是字母、拼写、句型、场景跟读和麦克风评分。

另外，产品文案目前不一致：`index.html` 标题写「4–6岁」，`README.md` 写「4–6 岁」，`package.json` 描述写「4–9岁」。既然本课程框架覆盖 3–6 岁，Phase B 应统一为「3–6 岁」，并把各页面副标题、分享文案、商店描述一起改掉。

### 1.3 已有内容的复用结论

- **可以直接复用（无需改动内容）**：14 个主题的单词卡（4–6 岁）、18 套绘本的听读页、26 个字母卡、20 个句型、37 个拼写词、6 个场景跟读、14 关闯关、16 个贴纸、全部离线音频。
- **需要加标签复用**：同一批词/绘本需要按 L1/L2/L3 打标，3–4 岁只取 L1，4–5 岁以 L2 为主并复习 L1，5–6 岁以 L3 为主并复习 L2。
- **需要新做**：3–4 岁档位与导航显隐、TPR 动作卡、公版儿歌、L1 亲子绘本、2 选项听音游戏、家长中心年龄/语音开关、SRS 分龄策略、3–4 岁周报模板。

---

## 2. 教育理念与设计原则

### 2.1 七条原则：从理念到产品动作

| 原则 | 一句话解释 | 对产品的具体要求 | 现有模块的落地方式 |
| --- | --- | --- | --- |
| **可理解性输入** | 孩子听到的英语必须比「已经会的」只难一点点（i+1），并且有图、动作、表情帮助理解。 | 3–4 岁默认开启中文提示与慢速；每句英文配图或动作；一次只引入 1 个新句型。 | 「中文提示：开」「语速：慢速」按钮；单词卡 emoji；绘本逐页图文；`zh-hint` 注释。 |
| **TPR（全身反应法）** | 先让孩子用身体回应指令，不强迫开口；听懂即成功。 | 每个主题配 4 条动作指令；家长说英语，孩子做动作；不评分。 | 绘本身体主题已有 `Touch your nose.` 等句子；其余主题需新增 TPR 动作卡。 |
| **螺旋式课程** | 同一主题反复出现，但每次更深：词 → 短句 → 对话 → 表达。 | 同一主题在三个年龄档重复，L1 只求听懂，L2 求跟读，L3 求问答与拼读。 | 14 个主题分类与 18 套绘本本身有重复主题，可打 L1/L2/L3 标签复用。 |
| **间隔重复** | 在快要忘记时复习，记忆最省力。 | 4–5 岁只复习单词（每日 ≤5 个），5–6 岁复习单词+句子（每日 ≤8 个），3–4 岁不排 SRS 队列。 | 已有 SRS（1/2/4/7/15 天）；需按年龄调整上限与内容类型。 |
| **短时高频** | 每天 10 分钟 × 5 天，胜过周末 1 小时。 | 单次时长按年龄封顶；今日计划最多 3 个任务；护眼提醒按时段触发。 | 今日计划 3 个微任务；护眼锁；家长可设每日上限。 |
| **无挫败感** | 错误不惩罚、不扣星、不排名；孩子永远有「再试一次」的出口。 | 错误只提示再试；语音失败可「我读好啦」自评；不做红叉与倒计时。 | 现有 `quiz-feedback` 温和提示；绘本/场景支持自评；星星只增不减。 |
| **家长共学** | 3–6 岁的学习发生在亲子互动里，App 是工具，不是保姆。 | 每单元给家长 1 张共读卡；3–4 岁必须有家长在场；周报强调陪伴而非排名。 | 家长中心、周报海报、多宝宝档案；需补「共读卡」与 3–4 岁陪伴提示。 |

### 2.2 设计红线（评审一票否决）

以下规则用于内容评审与 UI 评审，任何一条不满足都不能上线：

1. **3–4 岁绝不出现**：麦克风评分、首字母配对、拼写、字母描红计时、倒计时失败、红叉、减星。
2. **单次新词上限**：3–4 岁 ≤6 个，4–5 岁 ≤8 个，5–6 岁 ≤10 个；超出必须拆成两次。
3. **单次屏幕时长上限**：3–4 岁 10 分钟，4–5 岁 15 分钟，5–6 岁 20 分钟；到点必须触发护眼提示。
4. **中文支持**：5 岁以下默认开启中文提示；3–4 岁不得出现纯英文的长指令。
5. **正确率只给家长看**：儿童端不显示百分比、不排名、不比较兄弟姐妹。
6. **录音只留本机**：跟读录音不得上传，家庭同步码只同步学习进度（与现有 `family-sync.js` 行为一致）。
7. **家长可关闭**：语音评测、录音、中文提示、音效都必须有家长开关（当前家长中心只有护眼与时长设置，需补）。

---

## 3. 三个年龄档

### 3.1 对照总表

| 维度 | 3–4 岁（Seed 亲子档） | 4–5 岁（Starter 启蒙档） | 5–6 岁（Explorer 进阶档） |
| --- | --- | --- | --- |
| 核心目标 | 听懂、指认、动作回应、喜欢英语 | 听懂 + 跟读 + 认字母 + 短句 | 主动说、拼读、问答、简单阅读 |
| 单次时长 | 5–10 分钟 | 10–15 分钟 | 15–20 分钟 |
| 每日上限 | 15 分钟 | 20 分钟 | 30 分钟 |
| 每周频率 | 3–5 次（家长陪同） | 5 次 | 5 次 + 1 次自由玩 |
| 新词量/次 | 3–6 个 | 6–8 个 | 8–10 个 |
| 主要输入 | 图 + 中文解释 + 慢速英文 + 动作 | 图 + 短句 + 跟读 | 短句 + 对话 + 拼读 |
| 主要输出 | 动作、指认、单字模仿 | 跟读 3–5 词短句 | 完整句、问答、拼写 |
| 汉字/字母要求 | 不认字母、不识字 | 认 26 个大写字母，小写部分 | 大小写 + 首音 + 拼写 |
| 语音评测 | **不做** | 默认关闭，家长可开 | 默认开启（可关） |
| 字母测验/拼写 | **不做** | 不做拼写；首字母延后 | 可做 |
| 评测方式 | 家长观察清单、指认、TPR 响应、贴纸 | 听音选图、图片配对、自评跟读 | 听音选图、首字母、拼写、句型、可选语音匹配度 |
| 家长角色 | 必须陪同，做动作示范 | 可选陪同，负责设置与复盘 | 负责复盘与时长管理 |

### 3.2 3–4 岁（Seed 亲子档）

**学习目标**

- 听懂 20–30 个生活高频词（名词为主，动词以指令形式出现）。
- 对 10–15 个 TPR 指令做出正确动作，如 `stand up`、`sit down`、`touch your nose`、`jump`。
- 能指认 5–10 张图片，愿意模仿 1–3 个词的发音。
- 喜欢听儿歌，能哼唱 3–5 首儿歌的片段。
- 建立「打开 App = 和爸爸妈妈玩」的愉快联结。

**能力里程碑（4 周观察口径）**

- 第 1 周：愿意坐下来看 5 分钟，能指认 3 张熟悉的图。
- 第 2 周：听到 `clap your hands` 能做动作，能跟说 `cat`、`dog` 等单字。
- 第 3 周：能主动翻页，听到熟悉的儿歌会晃身体。
- 第 4 周：能用动作回应 8–10 个指令，能说出 5–10 个单词。

**单次时长与交互原则**

- 5–10 分钟一次，最多两次，中间至少隔 2 小时；每日不超过 15 分钟。
- 一次只呈现一个任务、一个按钮、一个目标；按钮 ≥64px，文字 ≥18px。
- 自动语音 + 大图，不要求阅读；中文提示默认开启，语速默认慢速。
- 不设倒计时、不设失败音效；答错只轻提示并重复正确内容。
- 家长在旁做动作示范；App 提示「请家长一起做」。

**评测方式（明确边界）**

- ✅ 可用：家长观察清单（能做到 / 还不会）、图片指认、TPR 动作响应、贴纸奖励、亲子共读次数。
- ❌ **不做发音评测**：3–4 岁语音识别准确率低、口腔发育未成熟，评分只会带来挫败。
- ❌ **不做字母测验**：不考字母认读、不做首字母配对、不做描红打卡、不做拼写。
- ❌ 不显示正确率百分比；周报只呈现「接触了哪些词、共读几次、完成哪些动作」。

### 3.3 4–5 岁（Starter 启蒙档）

**学习目标**

- 听懂并说出 80–120 个主题词。
- 认读 26 个大写字母，能听出常见字母音。
- 能跟读 3–5 词短句：`I see a cat.`、`I like blue.`、`Touch your nose.`
- 能完成 2–4 页绘本跟读（自评即可）。
- 建立每日 10–15 分钟的稳定习惯。

**能力里程碑**

- 能独立完成今日计划的 3 个任务（家长仅在旁）。
- 看到图片能说出英文单词（80% 以上）。
- 能指认字母并说出代表词。
- 能在绘本页跟读整句，允许不标准。

**单次时长与交互原则**

- 10–15 分钟，每天 1 次；每日上限 20 分钟。
- 2–4 个选项的题；星星即时反馈；可「再听一遍」。
- 中文提示默认开启，可关；慢速默认，可选正常语速。
- 麦克风默认关闭，家长可在家长中心打开；始终保留「我读好啦」自评。

**评测方式**

- ✅ 听音选图、图片配对、绘本自评跟读、字母认读、贴纸与星星。
- ⚠️ 可选语音匹配度：只在家长开启后出现，儿童端只显示「棒 / 再试一次」，不显示百分比。
- ❌ 不做拼写、不做句型排序（5 岁后可逐步开放）。

### 3.4 5–6 岁（Explorer 进阶档）

**学习目标**

- 掌握 150–200 个词，能说 6–8 词句子。
- 26 个字母大小写 + 首音（自然拼读起步）。
- 能拼 3–5 字母单词，能排出 5–8 词句子。
- 能完成 6 个场景的简单对话问答。
- 能独立读一页绘本并理解大意。

**能力里程碑**

- 独立完成 20 分钟学习，SRS 到期复习完成率 ≥70%。
- 听音能选出正确图片与首字母。
- 能拼 `cat`、`milk`、`apple` 等词。
- 能用 `How are you?`、`What color is it?` 等问答。

**单次时长与交互原则**

- 15–20 分钟；每日上限 30 分钟。
- 可关闭中文提示，正常语速；开放拼写、句型、场景跟读、首字母配对。
- 语音评测默认开启，录音可回放对比；允许跳过。

**评测方式**

- ✅ 听音选图、首字母、拼写、句型排序、场景跟读、语音匹配度（可选）、SRS 掌握度。
- ⚠️ 正确率只出现在家长中心；儿童端只有星星与鼓励。

### 3.5 分档规则

- 年龄档由**家长在宝宝档案里手动选择**（现有 `newProfileAge` 下拉已有雏形），不自动推测。
- 同一设备允许多个宝宝档案使用不同档位；切换档案时同步切换年龄档。
- 默认值：新建档案默认 4–5 岁；家长可以改成 3–4 或 5–6。
- 年龄档可以随时调整，但已获得的星星、贴纸、绘本进度不因降档而丢失；只影响后续内容推荐与可见模块。

---

## 4. 主题单元表（10 个主题 × 3 个难度级）

### 4.1 单元总览

| # | 主题 | 现有可复用内容 | 3–4 岁新增重点 | 建议学年周次 |
| --- | --- | --- | --- | --- |
| 1 | 动物 Animals | `animals` 8 词；绘本 `zoo` 10 页；字母代表词 | L1 动物词 + 动作模仿 | 第 1–3 周 |
| 2 | 颜色 Colors | `colors` 8 词；绘本 `colors` 10 页 | L1 四色 + 指认游戏 | 第 4–6 周 |
| 3 | 数字 Numbers | `numbers` 10 词；绘本 `numbers` 10 页 | L1 1–5 + 拍手/跳跃计数 | 第 7–9 周 |
| 4 | 身体 Body | `body` 8 词；绘本 `body` 10 页（自带 TPR 句） | L1 五官 + 动作指令 | 第 10–12 周 |
| 5 | 家人 Family | `family` 8 词；绘本 `family` 10 页 | L1 三口之家 + 拥抱 | 第 13–15 周 |
| 6 | 食物 Food | `food` 8 词、`fruits` 8 词；绘本 `food`/`fruits` 20 页 | L1 水果 + 吃/喝动作 | 第 16–18 周 |
| 7 | 日常作息 Daily Routine | 绘本 `morning`/`bedtime` 16 页；`actions` 8 词 | L1 起床/刷牙/睡觉 | 第 19–21 周 |
| 8 | 天气 Weather | `weather` 8 词；绘本 `weather` 8 页、`nature` 10 页 | L1 晴/雨/云/风 | 第 22–24 周 |
| 9 | 交通 Vehicles | `vehicles` 8 词；绘本 `vehicles` 10 页 | L1 车/公交/自行车/船 | 第 25–27 周 |
| 10 | 情绪 Feelings | `feelings` 8 词；绘本 `feelings` 8 页；场景 `feelings_talk` | L1 开心/难过/生气 | 第 28–30 周 |

> 第 31–36 周为综合复习与节日主题（可自由选用），每 5 周插入 1 个复习周。
> 一个学年覆盖 L1（3–4 岁）或 L2（4–5 岁）或 L3（5–6 岁）中的一个级别；孩子升级后再用同一主题的下一级，构成螺旋。

标记说明：`✅` 表示现有词库/绘本/字母数据中已有，可直接复用；`➕` 表示需要新增素材。

### 4.2 单元 1 · 动物 Animals

**现有可复用**：`CATEGORIES.animals`（Cat, Dog, Rabbit, Panda, Lion, Duck, Frog, Bird）；绘本 `zoo`；字母代表词 Bear、Fish、Monkey、Tiger、Zebra。

**L1 · 3–4 岁（听 + 做）**
- 目标词汇（6）：`cat` 猫 ✅ · `dog` 狗 ✅ · `duck` 鸭子 ✅ · `bird` 鸟 ✅ · `fish` 鱼 ✅ · `rabbit` 兔子 ✅
- 目标句型：`I see a cat.` · `It is a dog.`
- TPR：`jump like a rabbit` · `fly like a bird` · `swim like a fish` · `wag your tail`
- 儿歌/绘本：《Old MacDonald Had a Farm》（公版）；自创《I See a Cat》8 页，每页 1 句

**L2 · 4–5 岁（听 + 跟读）**
- 目标词汇（8）：`panda` 熊猫 ✅ · `lion` 狮子 ✅ · `frog` 青蛙 ✅ · `bear` 熊 ✅ · `monkey` 猴子 ✅ · `tiger` 老虎 ✅ · `elephant` 大象 ✅ · `zebra` 斑马 ✅
- 目标句型：`I like the panda.` · `The rabbit is white.` · `Look at the bird.`
- TPR：`roar like a lion` · `hop like a frog` · `climb like a monkey`
- 儿歌/绘本：《Five Little Ducks》（公版）；现有绘本 `zoo`

**L3 · 5–6 岁（说 + 问答）**
- 目标词汇（8）：`giraffe` 长颈鹿 ➕ · `snake` 蛇 ➕ · `sheep` 绵羊 ➕ · `horse` 马 ➕ · `goat` 山羊 ➕ · `wolf` 狼 ➕ · `fox` 狐狸 ➕ · `kangaroo` 袋鼠 ➕
- 目标句型：`The elephant is very big.` · `Can the frog jump? Yes, it can.` · `The duck can swim, but the rabbit can't.`
- TPR：`walk like an elephant` · `slither like a snake` · `stand like a flamingo`
- 儿歌/绘本：《The Animals Went in Two by Two》（公版）；自创《Can You...?》8 页（每页 `Can you hop? I can hop.`）

### 4.3 单元 2 · 颜色 Colors

**现有可复用**：`CATEGORIES.colors`（8 色）；绘本 `colors`；字母代表词 Grape、Orange。

**L1 · 3–4 岁**
- 目标词汇（4）：`red` 红色 ✅ · `blue` 蓝色 ✅ · `yellow` 黄色 ✅ · `green` 绿色 ✅
- 目标句型：`It is red.` · `I like blue.`
- TPR：`touch something red` · `find a blue toy` · `show me green`
- 儿歌/绘本：自创《Red, Yellow, Blue》8 页；自编颜色手指谣

**L2 · 4–5 岁**
- 目标词汇（6）：`pink` 粉色 ✅ · `purple` 紫色 ✅ · `orange` 橙色 ✅ · `white` 白色 ✅ · `black` 黑色 ✅ · `brown` 棕色 ✅
- 目标句型：`The sun is yellow.` · `I like pink.`
- TPR：`point to purple` · `stand on the red mat` · `put the black hat on`
- 儿歌/绘本：自编《Color Song》；现有绘本 `colors`

**L3 · 5–6 岁**
- 目标词汇（复习）：全部 10 色 + `gold` 金色 ➕ · `silver` 银色 ➕
- 目标句型：`What color is it? It is orange.` · `My shirt is blue.` · `The leaves are green and yellow.`
- TPR：`give me the brown bear` · `put on your blue hat`
- 儿歌/绘本：自创《What Color Is It?》8 页（问答式）

### 4.4 单元 3 · 数字 Numbers

**现有可复用**：`CATEGORIES.numbers`（1–10）；绘本 `numbers`；拼写词 `star`、`moon`。

**L1 · 3–4 岁**
- 目标词汇（5）：`one` 一 ✅ · `two` 二 ✅ · `three` 三 ✅ · `four` 四 ✅ · `five` 五 ✅
- 目标句型：`I see two cats.` · `One, two, three!`
- TPR：`clap three times` · `jump two times` · `show me five fingers`
- 儿歌/绘本：《Five Little Monkeys》（公版）；自创《I See One Sun》8 页

**L2 · 4–5 岁**
- 目标词汇（5）：`six` 六 ✅ · `seven` 七 ✅ · `eight` 八 ✅ · `nine` 九 ✅ · `ten` 十 ✅
- 目标句型：`I have four apples.` · `There are three birds.`
- TPR：`count ten stars` · `stamp six times` · `give me eight blocks`
- 儿歌/绘本：《Ten in the Bed》（公版）；现有绘本 `numbers`

**L3 · 5–6 岁**
- 目标词汇（复习）：1–10 + `first` 第一 ➕ · `second` 第二 ➕ · `last` 最后 ➕
- 目标句型：`How many apples? I see five apples.` · `I am six years old.`
- TPR：`line up one by one` · `put the first block here`
- 儿歌/绘本：自创《Count with Me》8 页；《Ten in the Bed》

### 4.5 单元 4 · 身体 Body

**现有可复用**：`CATEGORIES.body`（Eye, Ear, Nose, Mouth, Hand, Foot, Arm, Head）；绘本 `body`（本就是 TPR 句：`Touch your eyes.`、`Clap your hands.`、`Stamp your feet.`）；字母代表词 Nose。

**L1 · 3–4 岁**
- 目标词汇（6）：`eye` 眼睛 ✅ · `ear` 耳朵 ✅ · `nose` 鼻子 ✅ · `mouth` 嘴巴 ✅ · `hand` 手 ✅ · `foot` 脚 ✅
- 目标句型：`Touch your nose.` · `Clap your hands.`
- TPR：`touch your nose` · `touch your eyes` · `clap your hands` · `stamp your feet`
- 儿歌/绘本：《Head, Shoulders, Knees and Toes》（公版）；现有绘本 `body` 前 6 页

**L2 · 4–5 岁**
- 目标词汇（4）：`arm` 手臂 ✅ · `leg` 腿 ✅ · `head` 头 ✅ · `hair` 头发 ✅
- 目标句型：`Wave your arms.` · `Nod your head.`
- TPR：`wave your arms` · `move your legs` · `brush your hair`
- 儿歌/绘本：同首儿歌加速版；现有绘本 `body`

**L3 · 5–6 岁**
- 目标词汇（3）：`face` 脸 ✅ · `teeth` 牙齿 ✅ · `tummy` 肚子 ➕
- 目标句型：`Wash your face.` · `Brush your teeth.` · `My tummy is hungry.`
- TPR：`wash your face` · `brush your teeth` · `touch your tummy`
- 儿歌/绘本：《This Is the Way》（公版）；自创《My Body》8 页

### 4.6 单元 5 · 家人 Family

**现有可复用**：`CATEGORIES.family`（Mom, Dad, Baby, Sister, Brother, Grandma, Grandpa, Friend）；绘本 `family`。

**L1 · 3–4 岁**
- 目标词汇（3）：`mom` 妈妈 ✅ · `dad` 爸爸 ✅ · `baby` 宝宝 ✅
- 目标句型：`I love my mom.` · `This is my dad.`
- TPR：`hug mom` · `kiss the baby` · `wave to dad`
- 儿歌/绘本：《Where Is Thumbkin?》（公版，改编为 `Where is mommy?`）；自创《My Family》8 页

**L2 · 4–5 岁**
- 目标词汇（5）：`sister` 姐妹 ✅ · `brother` 兄弟 ✅ · `grandma` 奶奶/外婆 ✅ · `grandpa` 爷爷/外公 ✅ · `friend` 朋友 ✅
- 目标句型：`She is my sister.` · `I hug grandma.`
- TPR：`shake hands with a friend` · `hug grandpa` · `say hello to grandma`
- 儿歌/绘本：《The More We Get Together》（公版）；现有绘本 `family`

**L3 · 5–6 岁**
- 目标词汇（2）：`boy` 男孩 ✅ · `girl` 女孩 ✅
- 目标句型：`Who is she? She is my sister.` · `This is my family. I love my family.`
- TPR：角色扮演 `You are mom. I am baby.`
- 儿歌/绘本：自创《Who Is She?》8 页（每页问答）

### 4.7 单元 6 · 食物 Food

**现有可复用**：`CATEGORIES.food` 8 词、`fruits` 8 词；绘本 `food`、`fruits`；拼写词 `cake`、`milk`。

**L1 · 3–4 岁**
- 目标词汇（6）：`apple` 苹果 ✅ · `banana` 香蕉 ✅ · `milk` 牛奶 ✅ · `egg` 鸡蛋 ✅ · `cake` 蛋糕 ✅ · `cookie` 饼干 ✅
- 目标句型：`I like cake.` · `I eat an apple.`
- TPR：`pretend to eat` · `drink milk` · `peel a banana` · `make a yummy face`
- 儿歌/绘本：《Pat-a-Cake》（公版）；自创《Yummy!》8 页

**L2 · 4–5 岁**
- 目标词汇（8）：`bread` 面包 ✅ · `rice` 米饭 ✅ · `soup` 汤 ✅ · `juice` 果汁 ✅ · `water` 水 ✅ · `orange` 橙子 ✅ · `grape` 葡萄 ✅ · `watermelon` 西瓜 ✅
- 目标句型：`I want some milk.` · `This is very yummy!`
- TPR：`pour water` · `stir the soup` · `wash your hands first`
- 儿歌/绘本：《Apples and Bananas》（传统公版）；现有绘本 `food`、`fruits`

**L3 · 5–6 岁**
- 目标词汇（4）：`strawberry` 草莓 ✅ · `peach` 桃子 ✅ · `cherry` 樱桃 ✅ · `tea` 茶 ✅
- 目标句型：`I am hungry.` · `Yes, please.` · `No, thank you.` · `I am full.`
- TPR：`set the table` · `pass the bread` · `clean your plate`
- 儿歌/绘本：《The Muffin Man》（公版）；自创《At the Table》8 页（餐桌礼仪）

### 4.8 单元 7 · 日常作息 Daily Routine

**现有可复用**：绘本 `morning` 8 页、`bedtime` 8 页；`CATEGORIES.actions`（Run, Jump, Read, Write, Sing, Dance, Swim, Sleep）；`CATEGORIES.home`（Bed, Bath, Lamp 等）；拼写词 `sleep`。

**L1 · 3–4 岁**
- 目标词汇（5 个动作短语）：`wake up` 起床 ➕ · `wash` 洗脸/洗手 ➕ · `brush` 刷牙 ➕ · `eat` 吃 ➕ · `sleep` 睡觉 ✅
- 目标句型：`Good morning.` · `Time to sleep.`
- TPR：`wake up` · `wash your face` · `brush your teeth` · `say good night`
- 儿歌/绘本：《Are You Sleeping?》（公版）；自创《Good Morning, Good Night》8 页

**L2 · 4–5 岁**
- 目标词汇（6 个动作短语）：`get dressed` 穿衣 ➕ · `comb hair` 梳头 ➕ · `drink milk` 喝牛奶 ✅ · `go out` 出门 ➕ · `take a bath` 洗澡 ✅ · `read a book` 读书 ✅
- 目标句型：`I put on my shirt.` · `I read a bedtime book.`
- TPR：`put on your hat` · `comb your hair` · `turn off the lamp`
- 儿歌/绘本：《This Is the Way》（公版）；现有绘本 `morning`、`bedtime`

**L3 · 5–6 岁**
- 目标词汇（6）：`morning` 早上 ➕ · `afternoon` 下午 ➕ · `evening` 傍晚 ➕ · `night` 夜晚 ✅ · `first` 先 ➕ · `then` 然后 ➕
- 目标句型：`In the morning, I brush my teeth.` · `First, wash your hands. Then, eat.`
- TPR：按顺序做动作：`first wash, then eat, then sleep`
- 儿歌/绘本：《Here We Go Round the Mulberry Bush》（公版）；自创《My Day》8 页

### 4.9 单元 8 · 天气 Weather

**现有可复用**：`CATEGORIES.weather`（Sun, Rain, Snow, Wind, Cloud, Rainbow, Moon, Star）；绘本 `weather`、`nature`；字母代表词 Umbrella。

**L1 · 3–4 岁**
- 目标词汇（4）：`sun` 太阳 ✅ · `rain` 雨 ✅ · `cloud` 云 ✅ · `wind` 风 ✅
- 目标句型：`It is sunny.` · `It is rainy.`
- TPR：`make a sun with your hands` · `wiggle your fingers like rain` · `blow like the wind`
- 儿歌/绘本：《Rain, Rain, Go Away》（公版）；自创《Look at the Sky》8 页

**L2 · 4–5 岁**
- 目标词汇（6）：`snow` 雪 ✅ · `rainbow` 彩虹 ✅ · `moon` 月亮 ✅ · `star` 星星 ✅ · `hot` 热 ✅ · `cold` 冷 ✅
- 目标句型：`It is cold.` · `I see a rainbow.`
- TPR：`shiver like it is cold` · `fan yourself, it is hot` · `catch a snowflake`
- 儿歌/绘本：《Twinkle, Twinkle, Little Star》（公版）；现有绘本 `weather`

**L3 · 5–6 岁**
- 目标词汇（5）：`sunny` 晴天 ✅ · `cloudy` 多云 ✅ · `rainy` 雨天 ✅ · `windy` 刮风 ✅ · `snowy` 下雪 ✅
- 目标句型：`How is the weather? It is windy.` · `Put on your coat. It is cold.`
- TPR：按天气穿衣：`it is cold, put on your coat`
- 儿歌/绘本：自编《Weather Song》；自创《What a Day!》8 页

### 4.10 单元 9 · 交通 Vehicles

**现有可复用**：`CATEGORIES.vehicles`（Car, Bus, Bike, Train, Plane, Boat, Truck, Taxi）；绘本 `vehicles`；字母代表词 Van。

**L1 · 3–4 岁**
- 目标词汇（4）：`car` 小汽车 ✅ · `bus` 公交车 ✅ · `bike` 自行车 ✅ · `boat` 小船 ✅
- 目标句型：`I see a car.` · `Go, go, go!`
- TPR：`drive a car` · `ride a bike` · `row a boat`
- 儿歌/绘本：《Row, Row, Row Your Boat》（公版）；自创《Go, Go, Go》8 页

**L2 · 4–5 岁**
- 目标词汇（4）：`train` 火车 ✅ · `plane` 飞机 ✅ · `truck` 卡车 ✅ · `taxi` 出租车 ✅
- 目标句型：`The train goes fast.` · `The plane can fly.`
- TPR：`fly like a plane` · `chug like a train` · `honk like a truck`
- 儿歌/绘本：《The Wheels on the Bus》（公版）；现有绘本 `vehicles`

**L3 · 5–6 岁**
- 目标词汇（2）：`ship` 轮船 ✅ · `van` 面包车 ✅
- 目标句型：`Let's go by bus.` · `Stop! Red light. Go! Green light.`
- TPR：红绿灯游戏 `red light, stop; green light, go`
- 儿歌/绘本：自编《Red Light, Green Light》；自创绘本《Red Light, Green Light》8 页

### 4.11 单元 10 · 情绪 Feelings

**现有可复用**：`CATEGORIES.feelings`（Happy, Sad, Angry, Scared, Tired, Hungry, Shy, Brave）；绘本 `feelings`；场景跟读 `feelings_talk`。

**L1 · 3–4 岁**
- 目标词汇（5）：`happy` 开心 ✅ · `sad` 难过 ✅ · `angry` 生气 ✅ · `scared` 害怕 ✅ · `tired` 累了 ✅
- 目标句型：`I am happy.` · `Are you okay?`
- TPR：`show me a happy face` · `make a sad face` · `take a deep breath`
- 儿歌/绘本：《If You're Happy and You Know It》（公版）；自创《How Do I Feel?》8 页

**L2 · 4–5 岁**
- 目标词汇（3）：`hungry` 饿了 ✅ · `shy` 害羞 ✅ · `brave` 勇敢 ✅
- 目标句型：`I feel happy today.` · `I am hungry.` · `Can I have a hug?`
- TPR：`hug yourself` · `stand brave like a superhero` · `rub your tummy, you are hungry`
- 儿歌/绘本：同首儿歌；现有绘本 `feelings`

**L3 · 5–6 岁**
- 目标词汇（复习）：8 个情绪词 + `proud` 自豪 ➕ · `worried` 担心 ➕
- 目标句型：`Why are you sad?` · `I am angry. I need a deep breath.` · `I can try again!`
- TPR：情绪哑剧（家长做表情，孩子猜）
- 儿歌/绘本：自创《I Can Try Again》8 页；场景跟读 `feelings_talk`

---

## 5. 每个单元的标准活动结构

### 5.1 五段式：看听 → 做 → 说 → 玩 → 复习

| 环节 | 教学目标 | App 模块 | 具体操作 | 完成信号 |
| --- | --- | --- | --- | --- |
| **看听** | 可理解性输入 | 主题单词、绘本跟读、ABC 字母（4–5+） | 点开 3–6 张词卡听音看图；读 1–2 页绘本并听；不要求跟读 | 听完、看完全部卡片 |
| **做** | TPR 身体记忆 | TPR 动作卡（Phase B 新增） | 家长说英文指令并示范，孩子做动作；每条重复 3 次 | 孩子能对 3–4 条指令做动作 |
| **说** | 口腔与句子输出 | 绘本跟读、场景跟读、句型造句 | 3–4 岁只模仿单字/动作；4–5 岁跟读整句；5–6 岁问答 | 跟读 1–3 句或完成 1 轮问答 |
| **玩** | 在游戏里再认 | 趣味闯关、拼写工坊 | 3–4 岁听音选图（2 选 1）；4–5 岁翻翻乐/泡泡/听音；5–6 岁地图/首字母/拼写 | 完成 1 个小游戏 |
| **复习** | 间隔重复 + 情绪收尾 | SRS 复习卡、贴纸、家长中心 | 4–6 岁复习到期词；3–4 岁亲子回顾今天 3 个词；发贴纸 | 复习完成并得贴纸 |

### 5.2 分龄时间表

| 年龄 | 总时长 | 看听 | 做 | 说 | 玩 | 复习 |
| --- | --- | --- | --- | --- | --- | --- |
| 3–4 岁 | 约 8 分钟 | 3 分钟 | 2 分钟 | 1 分钟 | 1.5 分钟 | 0.5 分钟 |
| 4–5 岁 | 约 15 分钟 | 4 分钟 | 3 分钟 | 3 分钟 | 3 分钟 | 2 分钟 |
| 5–6 岁 | 约 20 分钟 | 4 分钟 | 2 分钟 | 5 分钟 | 5 分钟 | 4 分钟 |

> 3–4 岁「说」只要求孩子发出声音或做动作，不评分；家长说 `Good job!` 即可。

### 5.3 示范课：4–5 岁，动物 L2，15 分钟

1. **看听（4 分钟）**：打开「主题单词」→ 动物 → 依次点 `panda`、`lion`、`frog`、`bear`，每张听 2 遍；再打开「绘本跟读」→ `zoo`，听 `I see a cat.` 和 `It is a dog.` 两页。
2. **做（3 分钟）**：家长说 `jump like a rabbit`（孩子跳）、`roar like a lion`（孩子吼）、`hop like a frog`（孩子跳），每条 3 次。
3. **说（3 分钟）**：回到绘本 `zoo`，跟读 `I see a cat.`；用「我读好啦 ⭐」打卡 2 页；麦克风默认关闭。
4. **玩（3 分钟）**：今日计划的游戏任务（例如「找出 4 对英文与图片卡片」的翻翻乐）。
5. **复习（2 分钟）**：打开「艾宾浩斯复习」，复习到期单词；领取星星与贴纸；家长在家长中心看一眼今日时长。

### 5.4 一周节奏

- **3–4 岁**：周一、三、五各 8 分钟（主题学习）；周二、四亲子绘本或儿歌 5 分钟（可不看屏幕）；周末自由重复。
- **4–5 岁**：周一到周五每天 15 分钟（今日计划 3 任务）；周六复习 10 分钟；周日亲子绘本或自由玩。
- **5–6 岁**：周一到周五每天 20 分钟；周六 SRS 复习 + 薄弱主题；周日「项目日」：画一幅画并用 1–2 句英语介绍。
- **单元节奏**：一个主题在一个年龄档内学 2–3 周（每周 5 次），第 3 周做一次「展示」：给家人唱儿歌或读绘本 1 页。

---

## 6. 与现有 App 模块的映射

### 6.1 三个年龄段的模块使用总表

| 模块（现状） | 3–4 岁 | 4–5 岁 | 5–6 岁 | Phase B 落地动作 |
| --- | --- | --- | --- | --- |
| **今日计划**（3 个微任务 + 打卡） | 简化为 2 个任务（1 组词 + 1 页绘本），8 分钟；隐藏游戏任务或改为可选 | 保持 3 个任务（4 词 / 2 页 / 1 游戏） | 3 个任务（6 词 / 3 页 / 更高游戏目标） | 新增 `seed` 计划模板；按档位过滤 L1/L2/L3 内容 |
| **ABC 字母**（26 字母 + 描红） | **隐藏 tab**；最多在儿歌里听 A–Z | 显示；认大写字母、听字母音、描红由家长陪 | 显示；大小写、首音、描红独立完成 | 导航按档位显隐；增加「字母儿歌」模式 |
| **主题单词**（14 类 114 词） | 每主题只显示 4–6 个 L1 词，大卡片、自动播放 | 每主题 6–8 个 L1+L2 词 | 全部词 + 例句条 | 给词条加 `level` 字段并过滤 |
| **绘本跟读**（18 套 164 页） | 亲子模式：只「听它讲 / 自动连读」，无麦克风；自评按钮改为「家长确认读好啦」 | 「听它讲」+「我读好啦」；麦克风默认关 | 全功能：跟读、录音回放、原声对比 | 绘本加 `level`；3–4 岁隐藏 `bookMicBtn`，保留家长确认入口 |
| **场景跟读**（6 场景 42 句） | **隐藏** | 显示；只听 + 自评，不评分 | 全功能；可评分 | 导航显隐；4–5 岁隐藏评分文案 |
| **趣味闯关**（地图/听音/首字母/翻翻乐/泡泡） | 只保留「听音选图」2 选 1；隐藏地图、首字母 | 地图、听音选图、翻翻乐（4 对）、泡泡（5 个） | 全部模式；地图星级、6 对、7 个泡泡 | 新增 2 选项模式；按档位过滤游戏模式 |
| **拼写工坊**（37 词） | **隐藏** | **隐藏**（5 岁后可家长手动开） | 显示；简单 + 进阶 | 导航显隐；增加「家长可开」开关 |
| **句型造句**（20 句） | **隐藏** | **隐藏**；只在绘本里听整句 | 显示；从 3–5 词句子开始 | 句子加 `level`；5 岁后开放 |
| **贴纸收集屋**（16 个贴纸） | 显示；每 1–2 个任务就给贴纸，强化成就感 | 显示；按星星兑换 | 显示；增加「单元徽章」 | 新增 10 个主题徽章（可选） |
| **SRS 复习**（1/2/4/7/15 天，上限 8） | **儿童端隐藏**；不排队列，只在家长端显示「本周接触过的词」 | 词级复习，每日上限 5 个；不含句子 | 词 + 句复习，每日上限 8 个（现状） | 按档位调整 `SRS_DAILY_CAP` 与可入队类型 |
| **家长中心**（PIN、统计、设置、海报） | 显示；增加年龄档、陪伴提示、接触词列表 | 显示；可开/关麦克风 | 显示；完整统计 | 新增年龄档设置、语音评测开关、分龄默认时长 |
| **周报海报**（Canvas） | 模板 A：打卡天数、共读次数、TPR 动作数、新词数、家长寄语；不显示正确率 | 模板 B：+ 单词、贴纸、正确率（仅家长） | 模板 C：+ 掌握词汇、薄弱主题、SRS 到期 | 新增 3–4 岁海报模板与字段 |
| **护眼锁**（默认 15 分钟 / 每日 20） | 默认 10 分钟提醒，每日上限 15 分钟 | 默认 15 分钟提醒，每日上限 20 分钟 | 默认 20 分钟提醒，每日上限 30 分钟 | 按年龄档设置默认值，家长可改 |
| **语音评测 / 录音** | **关闭且不显示麦克风按钮** | 默认关闭，家长可开；始终有自评 | 默认开启，可关；录音仅本机 | 家长中心增加开关；按钮按开关显隐 |
| **中文提示 / 语速** | 中文开、慢速 | 中文开、慢速（可调） | 可关中文、正常语速 | 保持现有两个按钮，按档位设默认 |
| **多宝宝档案 / 同步** | 支持；每个档案有独立年龄档 | 支持 | 支持 | 档案增加 `seed` 选项；同步字段兼容旧数据 |

### 6.2 导航显隐规则（9 个 tab）

| Tab | 3–4 岁 | 4–5 岁 | 5–6 岁 |
| --- | --- | --- | --- |
| 📅 今日计划 | ✅ | ✅ | ✅ |
| 🔤 ABC 字母 | ❌ | ✅ | ✅ |
| 🎨 主题单词 | ✅ | ✅ | ✅ |
| 📖 绘本跟读 | ✅ | ✅ | ✅ |
| 🎤 场景跟读 | ❌ | ✅ | ✅ |
| 🎮 趣味闯关 | ✅（仅听音选图） | ✅ | ✅ |
| 🧩 拼写工坊 | ❌ | ❌ | ✅ |
| 💬 句型造句 | ❌ | ❌ | ✅ |
| 🎁 贴纸收集屋 | ✅ | ✅ | ✅ |

> 3–4 岁实际只看到 5 个 tab；4–5 岁 7 个；5–6 岁 9 个。若产品希望保留「趣味闯关」整页，也应在页内隐藏地图/首字母，只显示听音选图。

### 6.3 需要新增或改造的模块点

| 编号 | 改动点 | 类型 | 说明 |
| --- | --- | --- | --- |
| M1 | 新增 `seed` 年龄档 | 前端逻辑 | `state.ageLevel` 增加 `seed`；档案下拉增加「3–4岁亲子」 |
| M2 | 导航按档位显隐 | 前端逻辑 | 依据 6.2 表格 |
| M3 | 内容分级字段 | 数据结构 | 词、绘本、场景、句子、拼写词增加 `level: 1/2/3` |
| M4 | 2 选项听音模式 | 游戏 | 3–4 岁专用，大图大按钮 |
| M5 | TPR 动作卡模块 | 新模块 | 新增 `TPR_COMMANDS` 数据与简单卡片页 |
| M6 | 儿歌模块 | 新模块 | 新增 `SONGS` 数据：歌词、音频、动作说明 |
| M7 | 家长中心设置扩展 | 设置 | 年龄档、语音评测开关、分龄时长默认值 |
| M8 | SRS 分龄策略 | 逻辑 | 3–4 不排队；4–5 词级上限 5；5–6 现状 |
| M9 | 周报分龄模板 | 海报 | 3–4 模板不显示正确率 |
| M10 | 护眼分龄默认值 | 设置 | 10/15/20 分钟提醒；15/20/30 每日上限 |
| M11 | 单元徽章 | 内容 | 10 个主题徽章，复用贴纸屋 |
| M12 | 3–4 岁亲子模式提示 | UI | 页面顶部「请家长一起做」提示与共读卡入口 |

### 6.4 数据结构建议（Phase B 实现参考）

```js
// 1) 年龄档配置
const AGE_PROFILES = {
  seed:     { label: '3–4岁亲子', minutes: 8,  dailyCap: 15, srsCap: 0, mic: false, newWords: 6 },
  starter:  { label: '4–5岁启蒙', minutes: 15, dailyCap: 20, srsCap: 5, mic: false, newWords: 8 },
  explorer: { label: '5–6岁进阶', minutes: 20, dailyCap: 30, srsCap: 8, mic: true,  newWords: 10 }
};

// 2) 内容分级：在现有条目上加 level
// CATEGORIES[].items[]: { word, zh, emoji, level: 1 | 2 | 3 }
// BOOK_SETS[]:          { id, name, icon, level, pages: [...] }
// SHADOW_SCENES[]:      { id, name, icon, level, items: [...] }
// SENTENCES[]:          { tag, emoji, zh, text, level }
// SPELLING_WORDS.easy/hard: { word, zh, emoji, level }

// 3) TPR 指令
const TPR_COMMANDS = [
  { id: 'touch-nose', theme: 'body', level: 1, en: 'Touch your nose.', zh: '摸摸鼻子。', emoji: '👃', audioKey: 'touch your nose' }
];

// 4) 儿歌
const SONGS = [
  { id: 'head-shoulders', title: 'Head, Shoulders, Knees and Toes', level: 1,
    lyrics: ['Head, shoulders, knees and toes, knees and toes.'],
    actions: ['摸头', '摸肩', '摸膝盖', '摸脚趾'], audioKey: '...' }
];
```

> 以上为文档建议，Phase B 实现时以现有代码风格为准；本文档不修改任何代码。

---

## 7. 内容生产清单（Phase B）

### 7.1 P0：3–4 岁上线前必须完成

| 优先级 | 素材 | 数量 | 格式 / 字段 | 依赖 | 验收标准 |
| --- | --- | --- | --- | --- | --- |
| P0 | `seed` 分档与导航显隐 | 1 项开发 | 按 6.2 表格 | M1、M2 | 3–4 岁只看到 5 个 tab，无麦克风按钮 |
| P0 | TPR 动作卡 | 40 条（10 主题 × 4） | `TPR_COMMANDS`：英文、中文、emoji、音频 | M5 | 家长照卡能做，孩子 3 次内响应 |
| P0 | L1 词卡 | 50 张（10 主题 × 4–6） | 复用现有词结构；优先用已有 114 词 | M3 | 每张有图、英文、中文、音频 |
| P0 | L1 亲子绘本 | 10 本 × 8 页 = 80 页 | 复用 `BOOK_SETS` 页结构 `{ word, scene, bg, text, zh }` | M3 | 每页 ≤6 个英文词，句式重复 |
| P0 | 公版儿歌 | 10 首 | 歌词 + 音频 + 动作说明；每首 ≤60 秒 | M6 | 旋律公版，发音清晰，有 3–4 个动作 |
| P0 | 家长共读卡 | 10 张（每主题 1 张） | 一页图文：学什么 / 怎么陪 / 不要做什么 | 内容 | 家长 1 分钟能读完 |
| P0 | 3–4 岁今日计划模板 | 1 套 | 2 任务（词 + 绘本），8 分钟 | M1 | 不出现游戏强制任务 |
| P0 | 2 选项听音模式 | 1 个模式 | 大图 + 2 个选项 + 自动发音 | M4 | 3 岁孩子能独立点中 |

### 7.2 P1：4–5 岁打磨与家长工具

| 优先级 | 素材 | 数量 | 格式 / 字段 | 依赖 | 验收标准 |
| --- | --- | --- | --- | --- | --- |
| P1 | 家长中心设置扩展 | 3 项 | 年龄档、语音开关、分龄时长 | M7、M10 | 家长能一键关闭麦克风与调整时长 |
| P1 | SRS 分龄策略 | 1 套规则 | 3–4 不排队；4–5 词级上限 5 | M8 | 4–5 岁复习卡不超过 5 个 |
| P1 | 3–4 岁周报模板 | 1 套 | 无正确率，显示共读/TPR/新词 | M9 | 家长能保存海报 |
| P1 | 单元徽章 | 10 个 | 复用贴纸结构 | M11 | 每完成一个主题得 1 枚 |
| P1 | 绘本逐句高亮 + 自动连读优化 | 1 项 | 3–4 岁模式默认自动连读 | 前端 | 每页高亮当前句 |
| P1 | L2 儿歌动作包 | 10 首 | 动作说明 + 示范视频可选 | 内容 | 家长可跟着做 |

### 7.3 P2：5–6 岁进阶与长期内容

| 优先级 | 素材 | 数量 | 格式 / 字段 | 依赖 | 验收标准 |
| --- | --- | --- | --- | --- | --- |
| P2 | L3 对话脚本 | 10 组 | 每组 4–6 轮问答，配音频 | 内容 | 孩子能完成 1 轮问答 |
| P2 | 发音评测提示语 | 1 套 | 儿童友好文案（不显示百分比） | M7 | 失败时只提示「再试一次」 |
| P2 | 可打印亲子包 | 10 套 | 词卡 + 涂色 + 贴纸 | 内容 | 一张 A4 可打印 |
| P2 | 单元测评（非语音） | 10 套 | 3–4 岁用指认；5–6 岁用听音/拼写 | 内容 | 不产生排名 |
| P2 | 多孩对比 / 教师端 | 1 项 | 家长中心扩展 | 产品 | 不显示孩子间排名 |

### 7.4 素材规范

- **音频**：沿用 `scripts/generate-audio.mjs` 的文本哈希命名；新增英文文本先写入数据，再生成 MP3，保证 `audio-map.js` 自动索引。发音统一使用同一套女声/男声，语速慢速优先。
- **绘本页**：沿用 `{ word, scene, bg, text, zh }`；`scene` 用 emoji，`bg` 用现有渐变风格；每页只出现 1 个新句型。
- **单词卡**：沿用 `{ word, zh, emoji }`；颜色类保留 `colorHex`。
- **TPR 卡**：指令必须是「动词 + 身体部位/动作」，如 `touch your nose`、`jump like a rabbit`，不用抽象词。
- **儿歌**：只选公版旋律；歌词每首 ≤8 行；每行配 1 个动作。
- **中文注释**：名词用「中文」，动词短语用「动作」，不写长解释。

---

## 8. 风险与注意事项

| 风险 | 具体表现 | 影响 | 对策 |
| --- | --- | --- | --- |
| **低龄注意力短** | 3 岁孩子 3–5 分钟就走神、乱点 | 完不成任务、家长放弃 | 单次 5–10 分钟；一次一个任务；大按钮；自动语音；允许中途退出 |
| **发音评测不适合 3–4 岁** | 语音识别听不清童声，出现低分 | 挫败、抗拒开口 | 3–4 岁关闭麦克风；用 TPR、指认、亲子跟读替代；4–5 岁默认也关闭 |
| **字母测验不适合 3–4 岁** | 孩子不认识抽象符号 | 打击自信、超前学习 | 3–4 岁隐藏 ABC、首字母、拼写、描红计时；只保留字母儿歌 |
| **双语比例失当** | 英文过多孩子听不懂，中文过多孩子不开口 | 输入无效或依赖翻译 | 3–4 岁中文解释 + 英文短句；4–5 岁中文渐减；5–6 岁可关中文 |
| **家长共读执行不到位** | 家长把 App 当保姆，3–4 岁独自使用 | 效果差、屏幕时间失控 | 3–4 岁必须有「请家长一起」提示；共读卡；家长中心陪伴提示 |
| **屏幕时间与护眼** | 长时间近距离用眼 | 视力风险 | 分龄护眼默认值；每日上限；20-20-20 提醒；家长可调 |
| **语音识别兼容性** | iOS Safari / 微信内置浏览器不支持或权限受限 | 功能不可用 | 始终保留「我读好啦」自评；提示换 Chrome/Edge；不把麦克风作为唯一路径 |
| **录音隐私** | 儿童声音敏感 | 合规与信任风险 | 录音只存本机内存，不上传；同步码只同步进度；家长可清空 |
| **内容难度跳跃** | 主题内 L1→L2 跨度过大 | 孩子跟不上 | 每级新词 ≤6/8/10；同一句型重复 3 次以上；先复习再升级 |
| **TTS 音质不一致** | 不同设备发音不同 | 输入质量不稳定 | 优先播放离线 MP3；TTS 只做兜底；新内容统一生成音频 |
| **奖励通胀** | 星星贴纸过多失去意义 | 动机下降 | 贴纸价格梯度（5–50 星）；单元徽章；不额外送星 |
| **多设备同步冲突** | 两台设备同时改进度 | 数据覆盖 | 沿用现有「上传/拉取」手动同步；冲突时提示家长选择 |
| **产品文案不一致** | 4–6 岁 / 4–9 岁 / 3–6 岁并存 | 用户困惑 | Phase B 统一为 3–6 岁 |

---

## 9. 效果验收与试点指标

### 9.1 各年龄档的成功标准（试点 4 周）

| 年龄档 | 指标 | 目标 |
| --- | --- | --- |
| 3–4 岁 | 每周亲子学习次数 | ≥3 次 |
| 3–4 岁 | 能对 5 个 TPR 指令做动作的孩子比例 | ≥80% |
| 3–4 岁 | 家长报告「孩子愿意再打开」 | ≥70% |
| 3–4 岁 | 因难度/评分哭闹的比例 | <5% |
| 4–5 岁 | 每周完成今日计划的天数 | ≥4 天 |
| 4–5 岁 | 4 周后能说出 30 个主题词 | ≥60% 孩子 |
| 5–6 岁 | SRS 到期复习完成率 | ≥70% |
| 5–6 岁 | 拼写正确率 | ≥60% |
| 全年龄 | 护眼提醒触发率 | 100% |
| 全年龄 | 家长中心周打开率 | ≥30% |

### 9.2 反向指标（不做的事）

- 不以「屏幕停留时长最大化」为目标；时长只作为上限管理。
- 不做儿童排行榜、不做兄弟姐妹对比、不做正确率红黑榜。
- 不用「连续打卡中断就清零」的惩罚式机制；打卡只做正向记录。
- 不把语音评分作为通过绘本页的必要条件。

---

## 10. 附录

### A. 公版儿歌清单（可安全使用）

| 儿歌 | 主要用途 | 动作 |
| --- | --- | --- |
| Old MacDonald Had a Farm | 动物 | 模仿动物叫声与动作 |
| Five Little Ducks | 动物、数字 | 手指比 5→1 |
| Twinkle, Twinkle, Little Star | 天气、睡前 | 手指眨眼、抱娃娃 |
| Head, Shoulders, Knees and Toes | 身体 | 摸头/肩/膝盖/脚趾 |
| If You're Happy and You Know It | 情绪 | 拍手、跺脚、抱自己 |
| Rain, Rain, Go Away | 天气 | 手指下雨、挥手再见 |
| Row, Row, Row Your Boat | 交通 | 划船动作 |
| The Wheels on the Bus | 交通 | 转轮子、开门、喇叭 |
| Pat-a-Cake | 食物 | 拍手、做蛋糕 |
| Ten in the Bed | 数字 | 手指一个个减少 |
| This Is the Way | 作息 | 洗脸、刷牙、穿衣 |
| Here We Go Round the Mulberry Bush | 作息 | 围圈走 |
| The More We Get Together | 家人 | 拉手、拥抱 |
| Where Is Thumbkin? | 家人 | 手指问候 |
| Apples and Bananas | 食物 | 夸张元音 |
| The Muffin Man | 食物 | 假装送糕点 |
| Are You Sleeping? | 作息 | 假装睡觉、起床 |
| It's Raining, It's Pouring | 天气 | 手指下雨 |
| Hot Cross Buns | 食物 | 拍手 |

> 以上旋律均为传统公版；演唱与录音需自行制作或使用可商用版本，不使用受版权保护的商业儿歌录音。

### B. 术语表

| 术语 | 含义 |
| --- | --- |
| **可理解性输入** | 听/读的材料大部分能懂，只有少量新内容，孩子在情境中能猜出意思。 |
| **TPR** | Total Physical Response，全身反应法：先让孩子用动作回应指令，不强迫开口。 |
| **螺旋式课程** | 同一主题在不同年龄/阶段反复出现，每次加深，而不是一次学完。 |
| **SRS** | Spaced Repetition System，间隔重复系统：按遗忘曲线安排复习。 |
| **自然拼读（Phonics）** | 字母与字母组合对应的发音规则，如 `c-a-t` → cat。 |
| **可理解输出** | 孩子能说出别人听得懂的话；对 3–6 岁来说，单字、动作、短句都算。 |
| **L1/L2/L3** | 本框架的三个难度级：L1 = 3–4 岁，L2 = 4–5 岁，L3 = 5–6 岁。 |

### C. 与代码数据源的对应关系

> 行号为当前基线参考，代码变动后以符号名为准。

| 课程/文档概念 | 代码位置 | 备注 |
| --- | --- | --- |
| 字母卡 | `ALPHABET`（app.js:3） | 26 个字母 |
| 主题词库 | `CATEGORIES`（app.js:32） | 14 类 / 114 词 |
| 拼写词 | `SPELLING_WORDS`（app.js:247） | 简单 18 / 进阶 19 |
| 句型 | `SENTENCES`（app.js:291） | 20 句 |
| 绘本 | `BOOK_SETS`（app.js:315） | 18 套 / 164 页 |
| 场景跟读 | `SHADOW_SCENES`（app.js:609） | 6 场景 / 42 句 |
| 贴纸 | `STICKERS`（app.js:703） | 16 个 |
| 年龄档状态 | `state.ageLevel`（app.js:745） | `starter` / `explorer` |
| SRS 间隔与上限 | `SRS_INTERVALS` / `SRS_DAILY_CAP`（app.js:1117） | 1/2/4/7/15 天；每日 8 个 |
| 今日计划配置 | `getDailyPlanConfig`（app.js:3970） | 按日期种子轮换主题/绘本/游戏 |
| 闯关地图 | `renderStageMap`（app.js:2520） | 14 关，每关 5 题 |
| 护眼与时长 | `state.settings`（app.js:1137 起） | 默认 15 分钟提醒 / 20 分钟上限 |
| 家长中心 | `#parentModal`（index.html:560） | PIN 保护 |
| 周报海报 | `#weeklyPosterCanvas`（index.html:602） | Canvas 480×680 |
| 离线音频 | `audio/` + `audio-map.js` | 474 条 MP3 |
| 音频生成 | `scripts/generate-audio.mjs` | 增量生成并校验 |

---

## 11. 结论

3–6 岁课程的核心不是再加内容，而是**给现有内容分级、给 3–4 岁做减法**：

- 4–6 岁：复用现有 114 词、18 套绘本、20 句型、37 拼写词与 SRS，加上 L2/L3 标签即可跑通。
- 3–4 岁：隐藏字母、拼写、句型、场景跟读与麦克风评分，只保留「听、做、指认、亲子跟读、贴纸」，并补齐 TPR、儿歌、L1 绘本。
- 先做 P0（分档 + L1 内容），再谈评测；否则再多的词库也只会让低龄孩子挫败。
