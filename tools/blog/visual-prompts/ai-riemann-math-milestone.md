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

## 全文输入重制（2026-11-29）

- 仅替换独立认知回顾图。来源：`docs/blog/ai-riemann-math-milestone.md`；commit `7a1bba47a4cc8b45c699b2acb3697019cb8c6b4a`，blob `e59223f972485755c357248482df3ed92223c275`；原样附标题到参考资料，不含 frontmatter。
- 只传本篇唯一图任务，前一图和其他文章不作为参考。
- 首轮实际指令（随后附固定版本的全文）：

~~~text
基于下附同篇已发布全文，画一张独立的 4:3 中文认知回顾图。为读过文章的人做快速复习：用一个连贯的编辑插画场景或机制对照串起核心判断与下次要看的条件；主体、动作、物件和关系先于文字，少量大字，手机适屏先读懂。暖米白、海军蓝、陶土橙，克制纸质或铅印质感。请只用该文材料；不画目录、网页、卡片宫格、通用机器人图标或旁支案例。
画成一张有数学研究氛围的编辑插画：一份证明手稿穿过独立核验来到下一批研究者手中，画中不复制具体人物、公式或真实论文界面。核心是「重要问题」「独立核验」「后续研究」共同支持里程碑；设一条清晰边界「通过核验 ≠ 正式认定」，不声称模型独立完成或下题也能解决。不要把故事写成三张标题卡。
~~~

- 生成与语义复检：首轮全文。从人机合作手稿到独立核验和后续研究，核对核心结论、GRH 描述和正式认定边界；画面为概念示意。候选 exec-6bf2fe48-50fd-4674-8348-cb4efd2fa511。 转 WebP 前轻度去除印刷纹理噪声，保留文字与边缘；同版规范化。
- 选定资产：`assets/images/blog/ai-riemann-math-milestone/knowledge-review.webp`，1280×960，242634 B，SHA256 `d0ab2cd0d205b779c21c8b5962ca90303aaff20208c38e9217bf2021c9542de8`。AI 生成编辑插画，本篇专用。
- Alt：数学家与 AI 合作的证明手稿经过多方独立核验，再由研究者继续解释、简化和推广。重要问题、强验证与后续研究共同支撑里程碑判断。
- Caption：AI 生成的概念插画。独立核验支持证明的可靠性，正式认定仍取决于发表要求及数学界的接受；后续观察能否简化、提炼方法并在其他问题上复现。
- 候选页检查：桌面 1280×920、手机 390×844，深浅主题。主线适屏，补充细节可放大；页头入口在分享左侧、点击才加载、原图与关闭后焦点恢复通过。正文及原有图保持原样。
- 线上验收：提交 `4abd446657811940c917126abb920c6cc747ab44`，[Pages 46274881098](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46274881098) 全量检查和部署成功。原正式地址与新回顾图字节回读一致，桌面 1280×920／手机 390×844 深浅主题、点击才加载、放大、原图和关闭焦点恢复通过。
