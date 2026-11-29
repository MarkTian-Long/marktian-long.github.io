# Visual Prompt Packet — ai-riemann-math-milestone

- Article title: 黎曼猜想之后，AI 数学真的迎来了里程碑吗？
- Article slug: `ai-riemann-math-milestone`
- Repository / branch: `MarkTian-Long/marktian-long.github.io` / `main`
- Unique current source: `docs/blog/ai-riemann-math-milestone.md`
- Formal page: [黎曼猜想之后，AI 数学真的迎来了里程碑吗？](https://marktian-long.github.io/tools/blog/posts/ai-riemann-math-milestone.html)
- Existing figures: `proof-verification-editorial.webp` 开篇示意、`three-judgments.svg` 局部三类判断。
- Shared visual anchor: 米白底、海军蓝字与陶土橙重点；用确定性中文编辑排版区分判据。

## Image 01 — knowledge-review

- Status: Accepted locally; deployment pending
- Current and final asset: `assets/images/blog/ai-riemann-math-milestone/knowledge-review.svg`
- Usage and entry: review，页头「认知回顾」
- Reading task: 下次看到 AI 数学突破时，能判断它怎么成为里程碑，以及相关证据各能说明什么。
- Source baseline: 正式 Markdown blob `85010f0601cb2bca619b2eb681ce1fa7129557ca`。核对正式发布页和源稿。新增登记后，正文和既有图声明逐字相同。
- Governing question / supported conclusion: 核心问题产生可独立核验、可被共同体理解和接续的新成果，足以讨论里程碑。首创验证机制不是必要条件。
- Locked relationships: 黎曼猜想是一个具体案例。分别问证明是否正确（匹配命题、审计公理、独立检查）、数学思想有什么价值（解释、简化和推广），以及正式制度何时认定（合格发表、同行接受与程序）。三个对象并列，没有用其中之一自动推到另一项的箭头。
- Evidence boundary: 独立验证的是当前证明；形式化通过不等于已经获得正式认定，也不保证 AI 在其他问题上可重复成功。图不新增数据或厂商成绩。
- Composition: 1280×1024，问题、主结论、案例起笔，三类判据用同列排版，两个边界置于底部。既有 `three-judgments.svg` 仅画一个局部，故保留原图并制作独立回顾。
- Final Prompt / Actual Prompt echo: 无。以本块锁定关系绘制可编辑 SVG；模型调用 0 次，未把全文传入生图模型。
- Attempt log: 确定性初稿合格，现场复查看到案例可更明确后，在同一图源标出数学家与 Claude 的合作，保持判据和证据边界。
- Asset gate: SVG 1280×1024，2163 B，SHA256 `13f49e26cd104a8b34ec1f3dff32d0a9149416eabb2ca2ff54a3d5a4a229c6a7`。静态、自包含，图片校验器完整解码通过。
- Hard gate / semantic gate: Pass。遮住正文能说明成就为何值得重视、如何核验，以及正式认定与下一题的不同约束。
- Visual score: 3/3/3/2/3/3（17/18）。适屏优先读主结论与三类标签，二级文字可按需放大。
- Page gate: 本地正式 HTML 按正式生成器加入回顾入口，页身字节不变。Chromium 1280×920、390×844 的深浅主题均实际查看；手机图面宽 364 px，首次请求在点击后，放大、适屏、原图链接、Esc 关闭和焦点恢复通过。部署后复测由发布批次执行。
- Final decision: Accept

**2026-11-29 线上验收。** [Pages 46272783886](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46272783886) 全量检查和部署通过，发布提交 `55e13a4f9c5fde5ba1890b353fea81121582a4ba`。正式地址与回顾资产均回读匹配候选字节。Chromium 1280×920 和 390×844 的深浅主题通过，验证页头分享入口左侧的「认知回顾」、按需加载、放大、原图和 Esc 后的焦点恢复。 仅补回顾登记和入口，正文、日期及 URL 沿用原版本。
