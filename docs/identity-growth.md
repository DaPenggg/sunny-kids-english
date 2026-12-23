# 身份与成长（护照 / 等级 / 证书）交付报告

## 基本信息

- **分支**：`DaPenggg/identity-growth`
- **代码 commit**：`a899154`（feat(identity): add XP levels, passport stamps and learning certificates）
- **本报告 commit**：随后一个 docs commit（`git log --oneline -1 -- docs/identity-growth.md`）

## 改动文件

新增（独立文件，命名空间 `SunnyIdentity`）：

| 文件 | 内容 |
| --- | --- |
| `identity.js` | `window.SunnyIdentity`：等级计算、护照、证书、家长中心成长小节、PNG 导出 |
| `identity.css` | 全部 `identity-` 前缀样式（含小屏与打印证书样式） |
| `data-badges.js` | 等级表 `SUNNY_LEVELS`、XP 规则 `SUNNY_XP_RULES`、证书里程碑 `SUNNY_MILESTONES` |

最小化修改（全部包在 `IDENTITY START/END` 标记内）：

- `index.html`：4 处 —— `identity.css` 引用、顶栏 `#identityLevelPill`、贴纸屋上方 `#identityHomeMount`、`data-badges.js` + `identity.js` 脚本。
- `parent.js`：2 处 —— `renderPanelView()` 末尾注入成长小节；`RESET_KEYS` 增加 `sunny_identity_v1`（重置学习进度时一并清除）。
- `app.js`、`styles.css` 未修改（等级刷新通过 `MutationObserver` 监听 `#starCount` 完成）。

未改动：`sw.js`、`package.json`、`android/`、`www/`、`audio/`、`audio-map.js`、`manifest.json`、`books-l1.js`。

## 集成点

- **孩子端顶栏**：`#identityLevelPill`（等级 emoji + Lv + 名称 + 迷你进度条），点击打开护照。
- **贴纸收集屋 tab**：`#identityHomeMount` 渲染成长卡片（大徽章、等级、XP 进度条、「再得 N XP 就升级」、护照/证书按钮、升级提示）。
- **Overlay**：护照 `#identityPassportOverlay`、证书 `#identityCertOverlay`，由 `identity.js` 动态创建，不占 index.html 结构。
- **家长中心**：`SunnyParent.renderPanelView` → `SunnyIdentity.renderParent(dom.view)`，成长小节插在统计格下方。
- **自动刷新**：星星数变化（`#starCount` 文本变化）、切换贴纸 tab、跨标签页 `storage` 事件都会刷新。

## 等级表（10 级，`data-badges.js`）

| Lv | 中文 | English | Emoji | 最低 XP |
| --- | --- | --- | --- | --- |
| 1 | 小芽 | Sprout | 🌱 | 0 |
| 2 | 小树 | Sapling | 🌿 | 40 |
| 3 | 小花 | Flower | 🌸 | 100 |
| 4 | 小太阳 | Sun | ☀️ | 180 |
| 5 | 小星星 | Star | ⭐ | 280 |
| 6 | 小火箭 | Rocket | 🚀 | 400 |
| 7 | 小冠军 | Champion | 🏆 | 540 |
| 8 | 超级太阳 | Super Sun | 🌟 | 700 |
| 9 | 彩虹太阳 | Rainbow Sun | 🌈 | 900 |
| 10 | 传奇太阳 | Legend Sun | 👑 | 1200 |

## XP 计算（只读现有数据）

```
XP = 累计星星×1 + 闯关地图星级×5 + 绘本通过页×3 + 整套绘本通过×10
     + 学过的词×1 + 复习答对次数×1 + 已兑换贴纸×4
```

- 累计星星 = `sunny_kids_stars` 余额 + 已兑换贴纸的花费（按 `STICKERS` 价格还原），**兑换贴纸不会掉级**。
- 闯关星级：`sunny_kids_map_stars`；绘本页：`sunny_kids_book_passed`；
  学过的词 / 复习答对：`sunny_srs_v1`（兼容旧版 `sunny_kids_srs`）；贴纸：`sunny_kids_stickers`。
- 未写入任何新的学习进度；仅把展示状态写入 `sunny_identity_v1`（按宝宝档案分开：
  `{ version, profiles: { [id]: { stamps, certificates, seenLevel } } }`）。

## 护照

- 印章 = 已通关的单词主题（`mapStars[catId] > 0`）+ 已完成的整套绘本（每页都通过）。
- 每枚印章：主题 emoji + 主题名 + 首次记录日期；未完成主题为灰色虚位（灰度 emoji +「待收集」）。
- 显示「已收集 / 总数」，按当前年龄档过滤不可见内容（已获得的印章换档后仍保留）。
- 已有历史进度没有完成日期，首次打开护照时记为当天，以 `sunny_identity_v1` 保存。

## 证书

- 里程碑（`SUNNY_MILESTONES`）：达到 Lv.3 / Lv.5 / Lv.8、当前年龄档全部主题通关。
- 达到里程碑后成长卡片按钮变为「学习证书 · 领取」，打开 overlay 时生成并记录证书
  （孩子名字取当前宝宝档案昵称、日期、等级、印章数、XP）。
- 「保存图片」用 Canvas 绘制同风格证书并导出 PNG（`toBlob` → 下载，失败时提示截图保存）；
  证书卡片也有打印样式（`@media print` 只打印打开的证书）。

## 家长中心「成长」小节

当前等级、成长值 XP、掌握词数（SRS 中 `word:` 条目 stage ≥ 2 或答对 ≥ 2）、护照印章数、
最近 7 天活跃天数（打卡日历 / 今日计划 / 家长中心学习记录去重），下方 7 个圆点显示哪几天活跃。
不做排行榜、不做同龄比较。

## 测试方法

自动化（无头 Chrome + CDP，脚本在仓库外的 `/tmp/opencode/identity-e2e.mjs`，共 79 项断言全部通过）：

```bash
node /tmp/opencode/identity-e2e.mjs /root/orca/workspaces/kids-english/identity-growth
```

覆盖：三档年龄（seed / starter / explorer）0 JS 错误；干净 localStorage 显示 Lv.1；模拟数据下
XP=280、Lv.5、3 枚印章、1 个掌握词、近 7 天 3 天活跃；护照/证书打开与关闭；证书生成与 PNG 导出；
家长中心成长小节（5 个指标 + 7 个圆点）；全部 9 个旧 tab 正常切换；坏数据（坏 JSON、旧 SRS）不崩溃；
seed 档全主题通关触发里程碑；升级提示在打开护照后消失；两个宝宝档案的印章隔离；满级 Lv.10。

手动：

1. `npx vite`（或任意静态服务器）打开 `index.html`，顶栏应出现「🌱 Lv.1 · 小芽」。
2. 切到「贴纸收集屋」，看到成长卡片；点「📔 我的护照」「🏅 学习证书」打开 overlay。
3. 完成一次闯关 / 绘本，回来看等级与印章是否更新。
4. 家长中心（PIN）→ 成长小节；「重置学习进度」后 `sunny_identity_v1` 也应清空。

## 遗留风险

- `sw.js` 未更新（任务禁止改动）：离线旧缓存可能没有 `identity.*` / `data-badges.js`，需要联网或重新部署后才能离线使用。
- `sunny_identity_v1` 未纳入家庭同步码（`family-sync.js`），证书/印章日期不会跨设备同步；学习进度同步后新设备会按当天重新记录印章日期。
- 历史主题的完成日期不可考，首次打开护照时统一记为当天。
- XP 里「累计星星」依赖贴纸价格表还原花费；如果以后新增其他消耗星星的入口，需要同步调整。
- 等级/XP 只在本地计算，不同设备同一宝宝的 XP 可能因同步时机略有差异。
