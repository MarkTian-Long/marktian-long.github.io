# Visual Prompt Packet — multi-agent-work-organization

更新：2026-11-29。唯一生图生产记录；不进入 public-dist，不作为完整生成请求。

## Article identity

- Article title: 多 Agent 不是人海战术：任务、反馈与责任应该怎样组织？
- Article slug: `multi-agent-work-organization`
- Repository: `MarkTian-Long/marktian-long.github.io`
- Branch: `main`
- Unique draft path: `drafts/blog/multi-agent-work-organization.md`
- This Prompt Packet: `tools/blog/visual-prompts/multi-agent-work-organization.md`
- Intended preview URL (not deployed): `https://marktian-long.github.io/tools/blog/previews/multi-agent-work-organization.html`
- Packet status: In progress
- Session mode: one clean new visual-production session; sequential one image at a time.
- Existing assets to retain: `numpy-scaling.svg`（第一章），`account-motion.svg`（第二章），`work-organization-map.svg`（第五章），均在同一文章资产目录。
- Shared visual anchor: 暖米白、深海军蓝、陶土橙，蓝色辅助；平静克制的编辑插画，柔和自然光；不仿制图表卡片或真实产品界面。

## Session queue (orchestration only)

| Order | Image block ID | Current source asset | Intended final asset | Status |
|---|---|---|---|---|
| 1 | Image 01 | assets/images/blog/multi-agent-work-organization/opening-work-organization.svg | assets/images/blog/multi-agent-work-organization/opening-work-organization.webp | Ready; temporary SVG is not the selected final model-generated asset |

## Image 01 — opening-work-organization

- Status: Ready
- Current source asset: `assets/images/blog/multi-agent-work-organization/opening-work-organization.svg`（临时确定性概念图，仅维护正文可读及首图位置，不冒充生图）
- Intended final asset: `assets/images/blog/multi-agent-work-organization/opening-work-organization.webp`
- Insertion position: 摘要后分隔线、无编号导语之前
- Reading task: 让读者进入多个执行单元与人的协作场景，而非理解技术性能指标。
- Single visual proposition: 多路执行可以继续推进，人只对需要判断的工作介入，工作结果回归明确对象。
- Local context: 多个执行者同时交付工作，人不必逐个监督每个执行者。
- Required subjects / relationships: 多组不同工作产物、一名人类、选择性审查、独立的成果文件夹；不把每个执行单元强行画成机器人，不暗示全部工作必须经人工审批。
- Exact labels or numbers: 无。
- Evidence boundary: 概念隐喻，不是实际客户现场、真实工作流截图或效果证明。
- Composition and aspect ratio: 16:9，单一连续俯视/轻微斜视工作台场景，主体清楚，手机缩小可辨，禁止分栏海报和文字。
- Reference image role: 已有 SVG 仅用于理解必要对象与局部关系及配色；非必须输入，不能复制当前卡片布局或将全文作为参考。
- Final Prompt:

~~~text
Create one standalone 16:9 editorial illustration, not an infographic: an overhead worktable where several independent streams of AI-produced work arrive as small groups of paper objects, a human reviews and corrects one relevant group while other work continues, and finished work is organized into distinct output folders. Use sophisticated matte paper-cut relief, a warm off-white background, deep navy and muted terracotta with subtle supporting blue, calm natural light and ample breathing room. No text, numbers, robots, logos, UI, panels, webpage or article summary.
~~~

- Actual Prompt echo: 未提交。当前长篇写作会话无法确保生成上下文隔离；先保存本块，进入专门干净视觉会话后仅回显并提交这一条 Final Prompt。
- Attempt log: 0 次模型调用；无已生成或已拒绝候选。临时 SVG 已做 324/720px 独立渲染检查，不能据此宣称模型生成或实际网页验收。
- Candidate review: pending; 模型调用上限为一次初始生成、必要时一次单问题修订。尺寸与实际可读性按当前 v2.3 workflow / v1.5 image review 判定，不机械追求像素。
- Final decision: pending; 图像合格且字节真正写入、校验后再原位替换 Markdown 首图为 WebP，移除被替代的临时 SVG，保持一份有效资产。
- Alt: 人类在多个 AI 工作产物间作出选择性判断，工作继续推进并形成明确成果。
- Caption: 概念示意：执行可以并行，人按需要判断，成果回到可核验的业务对象。
- Page gate: pending；无公开预览授权，不部署。
