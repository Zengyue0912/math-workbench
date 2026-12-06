# 精题研习 · 设计系统规范（DESIGN.md）

> 依据 `impeccable` + `Vercel Web Interface Guidelines` 沉淀，适用于 `D:\解题网页` 全站所有视图（首页、学科体系、拍照解题、精调对照、完整 SOP 档案）。

## 1. 品牌与表面模式
- **品牌定位**：考研数学 AI 精讲工作台（高数 / 线性代数 / 概率论垂直精调）。
- **页面模式分工**：
  - **首页（`#view-home`）**：`Persuade`（猿辅导活力教育风 —— 饱满、有学习氛围、首屏可原位试跑 SOP）。
  - **解题工作台（`#view-solver`）**：`Operate`（克制、零干扰、公式锐利、键盘友好）。
  - **学科页 / 精调对照 / SOP 档案**：`Read`（清晰层级、数据同源、长公式防裁切与防竖向滚动条）。

## 2. 核心设计令牌（Tokens）
- **品牌活力橙**：`--yuan-orange: #FF6B00`（仅用于首页主 CTA、黑板高亮、试跑按钮，不滥用）
- **智学蓝**：`#0071E3`（操作主色、链接、焦点环、SOP 强调）
- **深海智学蓝**：`#0F1E3D` → `#162B54`（黑板、内页沉浸顶栏，替代死黑 `#000000`）
- **中性底色**：纯白 `#FFFFFF` / 暖银灰 `#F5F5F7` / 清透蓝灰 `#F5F7FB`
- **文字层级**：主文 `#1D1D1F` / 次文 `#515154` / 辅助 `#6E6E73`（确保正文对比度 ≥ 4.5:1）
- **学科专属色**：高数 `#0071E3` · 线代 `#00A383` · 概率论 `#E68600`

## 3. 排版与数学公式红线
- **KaTeX 铁律**：禁止在 `.katex` 根元素上使用 `background-clip: text`（会破坏 `.vlist` 上下标与分式线基线）；所有公式容器必须设置 `overflow-x: auto; overflow-y: hidden !important;`；裸 `\begin{...}...\end{...}` 必须整块解析，绝不出现 `.katex-error` 红字。
- **数字排版**：所有 KPI、置信度、计时器启用 `font-variant-numeric: tabular-nums`。
- **中文微文案**：短、准、暖，主语是学生而非系统，禁止出现内部开发术语（`≥0.85`、`不调 AI`、`省成本`、`未配置大模型`）。

## 4. 交互、无障碍与浏览器表面
- **浏览器表面**：统一 `::selection`、`caret-color`、`text-underline-offset: 3px`、`touch-action: manipulation`。
- **焦点与键盘**：所有交互控件必须具备 `:focus-visible` 焦点环（禁止无替代的 `outline: none`）；所有弹窗支持 `Esc` 关闭与 `overscroll-behavior: contain`；异步反馈区域具备 `aria-live="polite"`。
- **动效纪律**：尊重 `@media (prefers-reduced-motion: reduce)`；禁止 `transition: all`，显式声明过渡属性。
- **卡片纪律**：不在圆角卡片上使用单侧粗色条（`border-left: 3px`）；卡片圆角保持 `16–24px`，弹窗层级清晰不遮挡主操作。
