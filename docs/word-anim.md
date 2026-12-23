# P1 词义动画化（Word meaning animations）

借鉴 Endless Alphabet 的思路：点词卡时让 emoji 直接"演"出词义，减少对中文翻译的依赖。

## 文件

| 文件 | 说明 |
| --- | --- |
| `word-anim.js` | 独立模块 `window.SunnyWordAnim`：`ANIM_MAP`、事件委托、`play()`、`init()` |
| `word-anim.css` | 全部 `.swa-*` 动画（纯 CSS，≤ 1.2s，无图片/网络资源） |
| `app.js` | 末尾 `/* P1-WORDANIM START */ … END */`：DOMContentLoaded 后调用 `SunnyWordAnim.init()` |
| `index.html` | `<!-- P1-WORDANIM START --> … END -->`：引入 css，并在 `app.js` 之后引入 js |

## 集成点（事件委托，不改渲染逻辑）

- 主题单词页：`document` 上委托点击 `.word-card`，从 `.word-en` 取单词，动画加在 `.word-visual` 或 `.color-blob` 上。
- 听音选图：委托点击 `.listen2-option`；`listen2.js` 的点击处理先给正确选项加 `.correct`，委托回调随后检查该类，在大图 emoji 上播放一次。
- 无映射单词 → `pop`（柔和弹跳）；`prefers-reduced-motion: reduce` → 只做 0.24s 淡入。

## 覆盖

`ANIM_MAP` 共 139 个词条：主题单词页全部 119 个词（含 seed 档全部 L1 词）均有映射，另加字母表、绘本、拼写中的常见词（Ice cream、Queen、Smile 等）。动画共 32 种（hop、run、eat、sleep、splash、count、hug、shine…），同一动画可按词复用。

## 手动测试

```bash
python3 -m http.server 8765   # 仓库根目录
# 打开 http://127.0.0.1:8765/index.html
```

1. 单词页点任意词卡：emoji 播放对应动画，可连点重复。
2. 切到 3–4 岁 seed 档 → 趣味闯关 → 听音选图：答对时大图卡播放动画。
3. 系统/DevTools 开启"减少动态效果"：只淡入。
4. 三档切换（3–4 / 4–5 / 5–6 岁）后重复上述步骤，控制台应无错误。

自动化：headless Chromium (CDP) 覆盖三档页面加载、词卡点击、未知词退化、reduced-motion、听音选图答对、139 个映射词逐一播放、颜色词作用于色块、动画结束后类名清理；19/19 通过。

## 遗留风险

- `sw.js` 未列入新文件（任务禁止修改）：在线首访后由 network-first 策略自然缓存；完全离线的旧缓存设备需要联网刷新一次。
- 同名词共享一个动画（例如水果与颜色里的 Orange）。
- 动画作用在 emoji 元素上，若未来词卡 DOM 结构大改（`.word-visual` / `.color-blob` / `.listen2-option-emoji` 改名）需同步调整选择器。
