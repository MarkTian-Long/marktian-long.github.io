# Visual Prompt Packet — agent-scale-git-infrastructure

- Article title: 当 AI Agent 开始大规模写代码，Git 还够用吗？
- Article slug: `agent-scale-git-infrastructure`
- Repository / branch: `MarkTian-Long/marktian-long.github.io` / `main`
- Unique current source: `docs/blog/agent-scale-git-infrastructure.md`
- Formal page: [当 AI Agent 开始大规模写代码，Git 还够用吗？](https://marktian-long.github.io/tools/blog/posts/agent-scale-git-infrastructure.html)
- Existing figures: `agent-parallel-development.webp` 并行开发示意、`dual-cost-reassessment.svg` 双侧成本机制。
- Shared visual anchor: 暖米白、深海军蓝和陶土橙；相同颜色与箭头始终表示现状与可选动作的对应。

## Image 01 — knowledge-review

- Status: Accepted locally; deployment pending
- Current and final asset: `assets/images/blog/agent-scale-git-infrastructure/knowledge-review.svg`
- Usage and entry: review，页头「认知回顾」
- Reading task: 遇到 Agent 加速后的基础设施压力时，能选择先自动化、局部改造还是评估整体重构，并说明验证标准。
- Source baseline: 正式 Markdown blob `2cfcc2ab54744082fe610d5ccf31de54d740cac3`。核对正式发布页和源稿。新增登记后，正文和既有图声明逐字相同。
- Governing question / supported conclusion: AI 改变可选方案。是否以及改到哪一层，由真实负载、兼容性、生命周期总成本与可靠交付决定。
- Locked relationships: 旧系统负载可能上升，部分新方案实现成本可能下降。核心机制仍适用，人工操作多时加自动化；核心仍可靠，跨系统协作卡住时改接口与协作；只有核心机制承压且持续修补更贵时才评估整体重构。
- Evidence boundary: 三种方向不代表普遍必经步骤；代码量、开发速度和合并速度不能单独证明可靠交付改善。全周期同时考虑运行、迁移、维护与风险。厂商数据留在正文，不引入不同口径的性能比较。
- Composition: 1280×1024。三条对齐的「瓶颈 → 改造范围」为可比条件，纵向无箭头；底部用统一验收视角收束。既有 `dual-cost-reassessment.svg` 仅画成本机制，故保留原图并制作独立回顾。
- Final Prompt / Actual Prompt echo: 无。以本块锁定关系绘制可编辑 SVG；模型调用 0 次，未把全文传入生图模型。
- Attempt log: 初稿截图可读；复核补上两条较轻改造方案的核心机制前提，复测通过。
- Asset gate: SVG 1280×1024，2576 B，SHA256 `ec31668cb4376118e02f7960799e1c96146283868e1e2cbda3bc28402b683b20`。静态、自包含，图片校验器完整解码通过。
- Hard gate / semantic gate: Pass。遮住正文，仍能根据不同瓶颈选择改造范围，说明取舍如何通过成本和可靠交付验证。
- Visual score: 3/3/3/2/3/3（17/18）。手机适屏先读场景及箭头，较小限定可按需放大。
- Page gate: 本地正式 HTML 按正式生成器加入回顾入口，页身字节不变。Chromium 1280×920、390×844 的深浅主题均实际查看；手机图面宽 364 px，首次请求在点击后，放大、适屏、原图链接、Esc 关闭和焦点恢复通过。部署后复测由发布批次执行。
- Final decision: Accept

**2026-11-29 线上验收。** [Pages 46272783886](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46272783886) 全量检查和部署通过，发布提交 `55e13a4f9c5fde5ba1890b353fea81121582a4ba`。正式地址与回顾资产均回读匹配候选字节。Chromium 1280×920 和 390×844 的深浅主题通过，验证页头分享入口左侧的「认知回顾」、按需加载、放大、原图和 Esc 后的焦点恢复。 仅补回顾登记和入口，正文、日期及 URL 沿用原版本。

## 全文输入重制（2026-11-29）

- 仅替换独立认知回顾图。来源：`docs/blog/agent-scale-git-infrastructure.md`；commit `7a1bba47a4cc8b45c699b2acb3697019cb8c6b4a`，blob `39b228de3f53211b88de0eb488fab5c96c59d70f`；原样附标题到参考资料，不含 frontmatter。
- 只传本篇唯一图任务，前一图和其他文章不作为参考。
- 首轮实际指令（随后附固定版本的全文）：

~~~text
基于下附同篇已发布全文，画一张独立的 4:3 中文认知回顾图。为读过文章的人做快速复习：用一个连贯的编辑插画场景或机制对照串起核心判断与下次要看的条件；主体、动作、物件和关系先于文字，少量大字，手机适屏先读懂。暖米白、海军蓝、陶土橙，克制纸质或铅印质感。请只用该文材料；不画目录、网页、卡片宫格、通用机器人图标或旁支案例。
画软件发布台前两条应对大量 Agent 代码工作的工程路线：一侧保留熟悉 Git 操作、改后台，另一侧重建内部核心。它们由瓶颈和迁移代价选择，不是先后步骤；不画公司商标、代码或虚构吞吐数据。短标签「保留接口，改后台」「必要时重建核心」，汇于「可靠交付是否变快」；画面同时暗示旧系统负载和重建成本都在变化。
~~~

- 生成与语义复检：首轮全文。共同工程压力、两条并列路线、迁移代价和可靠交付汇合均与正文一致。趋势箭头为条件性变化的概念示意，非吞吐量测。候选 exec-992caeab-569d-481c-a774-3bb02bdae939。
- 选定资产：`assets/images/blog/agent-scale-git-infrastructure/knowledge-review.webp`，1280×960，237976 B，SHA256 `57a6aba415b8358ff594e2893465631b3c54c8e76b0c48d874d803c67a051256`。AI 生成编辑插画，本篇专用。
- Alt：大量 Agent 并行写代码时，工程师在保留 Git 接口改后台和重建内部核心之间选择。两条路线都要用可靠交付的速度检验。
- Caption：AI 生成概念插画。AI 可能提高旧系统负载，也可能降低部分实现成本。以实际瓶颈、兼容性与迁移代价决定改造范围，最后比较验证后的可靠交付和全周期成本。
- 候选页检查：桌面 1280×920、手机 390×844，深浅主题。主线适屏，补充细节可放大；页头入口在分享左侧、点击才加载、原图与关闭后焦点恢复通过。正文及原有图保持原样。
- 线上验收：提交 `4abd446657811940c917126abb920c6cc747ab44`，[Pages 46274881098](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46274881098) 全量检查和部署成功。原正式地址与新回顾图字节回读一致，桌面 1280×920／手机 390×844 深浅主题、点击才加载、放大、原图和关闭焦点恢复通过。
