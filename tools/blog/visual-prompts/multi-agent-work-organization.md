# Visual Prompt Packet — multi-agent-work-organization

更新：2026-11-29。唯一生图生产记录；不进入 public-dist。每次只激活并提交一张图的 Final Prompt，整份 Packet 不得作为单次生成请求。

## Article identity

- Article title: 当多个 Agent 同时工作，人应该围绕什么组织工作？
- Article slug: `multi-agent-work-organization`
- Repository: `MarkTian-Long/marktian-long.github.io`
- Branch: `main`
- Unique draft path: `drafts/blog/multi-agent-work-organization.md`
- This Prompt Packet: `tools/blog/visual-prompts/multi-agent-work-organization.md`
- Intended preview URL (not deployed): `https://marktian-long.github.io/tools/blog/previews/multi-agent-work-organization.html`
- Packet status: Paused（上一版正文对应的任务保留为历史候选；2026-11-29 作者提出角色与服务对象的新主线，待新大纲和正文确认后原位更新；当前禁止执行旧 Prompt，零次模型调用）
- Session mode: 一个干净视觉生产会话，顺序一图一调用；当前写作会话仅准备任务与精确逻辑源
- Shared visual anchor: 暖米白背景、深海军蓝、陶土橙、支撑蓝；克制的纸雕/哑光编辑插画。后图只继承配色、材质、光线与视觉气质，不继承其他图的内容或构图。
- Deterministic figure retained: 第一章 `assets/images/blog/multi-agent-work-organization/numpy-scaling.svg`，真实数值图，3.66× 与 18.92× 同以原程序为基线的运行加速比中位数。保持精确比例及数值，不要求模型重绘数据。可在单独需要时探索装饰性风格，不能取代数据源。

## Session queue (orchestration only)

| Order | Image block ID | Current source asset | Intended final asset | Status |
|---|---|---|---|---|
| 1 | Image 01 | assets/images/blog/multi-agent-work-organization/opening-work-organization.svg | assets/images/blog/multi-agent-work-organization/opening-work-organization.webp | Paused |
| 2 | Image 02 | assets/images/blog/multi-agent-work-organization/account-motion.svg | assets/images/blog/multi-agent-work-organization/account-motion.webp | Paused |
| 3 | Image 03 | assets/images/blog/multi-agent-work-organization/work-organization-map.svg | assets/images/blog/multi-agent-work-organization/work-organization-map.webp | Paused |

## Image 01 — opening-work-organization

- Status: Paused — do not generate before new outline and image brief are confirmed
- Current source asset: `assets/images/blog/multi-agent-work-organization/opening-work-organization.svg`（临时概念图）
- Intended final asset: `assets/images/blog/multi-agent-work-organization/opening-work-organization.webp`
- Insertion position: 摘要后分隔线、无编号导语之前
- Reading task: 进入人怎样对多项并行工作作出有范围的判断的场景。
- Single visual proposition: 人不需要逐个管理 AI 执行者，而需要针对相关产物介入。
- Local context: 多项外联工作共享产品事实，却对应不同客户与处理状态。
- Required subjects / relationships: 一个人正在同一工作台上审查相关的工作产物；其他工作与独立成果文件夹保持可辨认。
- Exact labels or numbers: 无。
- Evidence boundary: 概念隐喻，不是实测、厂商 UI 或真实客户现场。
- Composition and aspect ratio: 16:9 单一场景，俯视或轻微斜视；清楚的重点，手机尺度可辨。
- Reference image role: 当前 SVG 仅作对象和配色参考，不复制模板框。
- Final Prompt:

~~~text
Create one standalone 16:9 editorial illustration: an overhead worktable where several streams of AI-produced documents arrive as small groups of paper objects, a person corrects a shared issue in two related documents while other work remains separate, and individual client folders keep the outputs distinct. Use sophisticated matte paper-cut relief, a warm off-white background, deep navy and muted terracotta with subtle supporting blue, natural light and generous breathing room. No text, numbers, robots, logos, UI, webpage or article-summary panels.
~~~

- Actual Prompt echo: 未提交。
- Attempt log: 0 次；未生成候选。
- Final decision / Review record: Pending；逐图核对硬门、视觉评分、资产门，页面门待实际网页。
- Alt: 人类集中检查多个 AI 工作产物中的共同问题，成果保持与不同客户的对应关系。
- Caption: AI 生成概念示意：人可以围绕相关工作作出判断，而不必逐个管理执行者。

## Image 02 — account-motion

- Status: Paused — do not generate before new outline and image brief are confirmed
- Current source asset: `assets/images/blog/multi-agent-work-organization/account-motion.svg`（已登记的可编辑精确逻辑源）
- Intended final asset: `assets/images/blog/multi-agent-work-organization/account-motion.webp`（若生图文字或关系无法满足，采用精确 SVG 或合成精确文字层）
- Insertion position: 第二章 Actively 账户职责改为销售动作后
- Reading task: 看懂同一批账户事实如何支持跨账户的同类外联工作。
- Single visual proposition: 账户事实的归属仍按客户，部分执行及反馈改按销售动作组织。
- Local context: Actively 从各账户 Agent 的分散执行调整为跨账户外联 Motion；后台账户事实仍分开维护。
- Required subjects / relationships: 原方案：A、B 各有自己的账户 Agent，每个内有其账户事实与外联草案，各自审查。调整后：A 账户事实、B 账户事实分开，经连接提供给一个外联 Motion 职责，其中 A、B 草案分别保留身份，相似草案可集中审查；不混合客户事实。
- Exact labels or numbers: 原方案、调整后、客户 A、客户 B、账户事实、外联草案、外联 Motion、分别审查、集中反馈。可用下面短标签，其余文字由确定性层承载；无数据值。
- Evidence boundary: 据 LangChain/Actively 公开实践归纳，不是产品截图；无收益数据或生产采用结论。
- Composition and aspect ratio: 横向 16:9 或受控 4:3，两个明确对照区域，避免密集小字，边界与箭头方向清楚。
- Reference image role: 当前 SVG 是语义源，不得增加或合并节点；Image 01 仅作视觉锚点。
- Final Prompt:

~~~text
Create one standalone before-and-after editorial relationship diagram, based strictly on the supplied logic reference. Before: two distinct account-agent groups A and B, each with its own account facts and outreach draft; they are reviewed separately. After: two separate account-fact groups feed a single cross-account outreach work group, containing the same A and B drafts for joint review; preserve each account's identity and do not imply that account facts are merged. Use warm off-white, navy, muted terracotta and supporting blue with refined paper-cut shapes, restrained depth, large clear areas for exact Chinese labels to be overlaid, and readable composition. No invented metrics, real product UI, logos, extra stages, extra nodes, or article summary.
~~~

- Actual Prompt echo: 未提交。
- Attempt log: 0 次；未生成候选。
- Final decision / Review record: Pending；与原 SVG 逐节点、分组及连线核对，必要时用准确排版层恢复中文与关系。
- Alt: Actively 从按客户配置 Agent，调整为分开维护账户事实、跨账户组织同类外联任务与反馈。
- Caption: 根据 Actively 与 LangChain 公开案例绘制的机制示意，非实际产品界面。

## Image 03 — work-organization-map

- Status: Paused — do not generate before new outline and image brief are confirmed
- Current source asset: `assets/images/blog/multi-agent-work-organization/work-organization-map.svg`（本轮随 A/B/C 示例同步修订的精确逻辑源）
- Intended final asset: `assets/images/blog/multi-agent-work-organization/work-organization-map.webp`（若精确标签或关系不合格，采用精确 SVG 或合成精确文字层）
- Insertion position: 第五章三个组织视角讨论
- Reading task: 同一组实际工作怎样因执行、反馈、验收目的不同而重新分组。
- Single visual proposition: A/B/C 三项工作在三个组织视角中保持身份，但分组方式不同。
- Local context: A 错误邮件已发；B 错误草案未发；C 试点草案拥有有效授权。共同反馈纠正 A、B，C 保留例外；每项处理需回到各自客户。
- Required subjects / relationships (locked): 执行分工：A 已发邮件、B 待发草案、C 试点草案，均在外联工作组。反馈组织：A、B 共同纠错组，C 单独授权例外组。成果与责任：A→客户 A 补救事项，B→客户 B 修正待验，C→客户 C 核验并保留。三个视角是同一批工作的分组比较，不画为必须依次执行的流程；不把草案等同于签约回款，不暗示 A 已完成补救。
- Exact labels or numbers: 执行分工、反馈组织、成果与责任；外联工作、共同纠错、授权例外；A 已发邮件、B 待发草案、C 试点草案；客户 A / 补救事项、客户 B / 修正待验、客户 C / 核验并保留。精确中文由确定性层承载或逐字验收；无虚构数值。
- Evidence boundary: 本文假设设计案例，不是实际产品界面、通用行业标准或效果证明。
- Composition and aspect ratio: 优先受控 4:3，三条横向对照带，A/B/C 的身份保持清晰，分组边界变化可见；不加跨带流程箭头。
- Reference image role: 当前 SVG 是唯一语义源；Image 01 仅作风格锚点。
- Final Prompt:

~~~text
Create one standalone editorial relationship diagram for three views of the exact same work items A, B and C; use the supplied logic reference. Show three aligned bands, not sequential process steps: execution has one group containing all A/B/C; feedback has one group containing A/B and a separate exception group containing C; result responsibility has three separate client groups A, B, C, each preserving its identity. Visually emphasize changing group boundaries and stable item identities with warm off-white, navy, muted terracotta and supporting blue, refined matte paper-cut editorial forms and ample room for exact label overlays. Do not introduce arrows between views, extra items, metrics, panels about other topics, or a claim that the work is completed.
~~~

- Actual Prompt echo: 未提交。
- Attempt log: 0 次；未生成候选。
- Final decision / Review record: Pending；按上述分组全集逐项验收，确认 C 不进入共同纠错、三视角不被误画成固定流程。
- Alt: 同一批 A、B、C 客户工作在执行、反馈及成果责任视角下分别采用一组、两组和三组的组织关系。
- Caption: 本文设计示意：不同组织视角共享工作对象，最终处理回到独立的客户记录。

## Handoff / bounded review

三张图每张默认一次初始生成，必要时最多一次定向修订；只有对应当前图块进入 Active 后才向模型提交其 Final Prompt 和必要参考。完成单图语义及视觉质量检查后才规范化写入最终资产、修改同一 Markdown 的图片行及 alt/caption，移除不再引用的被替代资产；必要的精确逻辑源不得误删，应保留于受控非公开源路径或在原有 SVG 中准确收口，不制造孤立公共资产。保留 Replit 数值 SVG。未取得实际模型输出、实际资产写入与整页渲染，不宣称生图或预览完成。公开预览尚未授权。
