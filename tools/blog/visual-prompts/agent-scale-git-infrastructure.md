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
