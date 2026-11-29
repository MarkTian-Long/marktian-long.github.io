# 当 AI 开始替用户付款，谁真正拥有交易？ · 认知回顾图

- Slug：`agentic-commerce-transaction-control`
- 仓库与分支：`MarkTian-Long/marktian-long.github.io`，`main`
- 已发布源稿：`docs/blog/agentic-commerce-transaction-control.md`，认知依据 blob `3cfc4fc8c73479494789e0ab109b4bc2852b9b0d`
- 正式地址与本轮验收目标：https://marktian-long.github.io/tools/blog/posts/agentic-commerce-transaction-control.html
- 图块：Knowledge Review · `Usage: review` · 位置：页头认知回顾入口
- 源图与目标资产：`assets/images/blog/agentic-commerce-transaction-control/knowledge-review.svg`
- 旧配图复用评估：现有交易图定位运行环节和三个运行问题，既有协调图比较两条购物路径，都未独立包含第七节三种迁移和第五节增量检验。

## 冻结逻辑与制作

沿同一笔交易比较三种可能彼此独立的迁移：交互入口、交易协调权、商业价值。以谁串联、谁拍板、谁履约作为定位提示。净新增与渠道替代必须以没有 Agent 的情况为反事实对照，成本检验独立，不把这些变化画成递进阶段。

1280 × 720 静态 SVG。三列放在同一组观察中，不编号、不连箭头、不代表互斥分类。顶部沿交易追问做定位提示，底部强调净新增检验。中文标签、三列关系和反事实问题由确定性排版保真。

- 证据边界：本图提炼已发布文章的设计分析，未经行为实验验证的效果不作结论，不使用厂商图标、现场画面或业务数据。
- Final Prompt：不适用。仅使用此处冻结逻辑确定性绘制，没有调用生图模型。
- 尝试记录：首轮确定性矢量图。
- Alt：同一交易可分别考察入口迁移、交易协调权迁移和商业价值迁移，三者并不必然同时发生。检验净新增交易须比较没有 Agent 的情况并扣除新增成本。
- Caption：沿一笔真实交易追问谁接到需求、谁跨商家协调、谁获得持续收益，并区分新增成交与渠道替代，扣除新增的接入、风控和售后成本。
- 成品：1280 × 720，1752 B，SHA256 `46acb1df625ca8859bb97307d38afbef39f22df3edd01edb0bf9aee39f4b3861`。静态 SVG 安全、尺寸及完整解码检查通过。
- 验收：按现行正式模板与共享运行时生成本地候选，1280 与 390 CSS px 深浅主题、360 CSS px 浅色主题检查主线与布局。适屏后 360 视口内图片宽 334 CSS px，主要标签约 10–15 CSS px；无关键裁切。实际验证延迟加载、放大、适屏、原图链接、Esc 与焦点恢复、无 JS 直链和失败回退。源 Markdown 仅增 `review_map`，本地同步 metadata 仅增 `visuals.review`，生成的正式 HTML 与现有 HTML 仅差页头回顾入口。线上验收由实际部署证据补充。

**2026-11-29 线上验收。** [Pages 46272783886](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46272783886) 全量检查和部署通过，发布提交 `55e13a4f9c5fde5ba1890b353fea81121582a4ba`。正式地址与回顾资产均回读匹配候选字节。Chromium 1280×920 和 390×844 的深浅主题通过，验证页头分享入口左侧的「认知回顾」、按需加载、放大、原图和 Esc 后的焦点恢复。 仅补回顾登记和入口，正文、日期及 URL 沿用原版本。
