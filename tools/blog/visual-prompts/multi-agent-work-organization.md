# Visual Prompt Packet — multi-agent-work-organization

更新：2026-11-29。当前唯一图片生产记录。旧五章和反馈主线的候选任务已撤销，不生成旧图。队列仅用于调度，整份文件不得作为生图提示词。

## Article identity

- Article title: 企业 Agent 产品，应该围绕谁来组织工作？
- Article slug: `multi-agent-work-organization`
- Repository: `MarkTian-Long/marktian-long.github.io`
- Branch: `main`
- Unique draft path: `drafts/blog/multi-agent-work-organization.md`
- This Prompt Packet: `tools/blog/visual-prompts/multi-agent-work-organization.md`
- Stable review URL (Pages deploy success; independent live access pending): `https://marktian-long.github.io/tools/blog/previews/multi-agent-work-organization.html`
- Packet status: Complete responsive review assets selected; model illustration tasks deferred, zero model calls. 当前审阅版是精确 SVG 的规范化 WebP，不冒称生成式终图。
- Session mode: 一个干净视觉生产会话顺序执行；只传当前 Final Prompt 与必要参考。旧会话无法可靠隔离全文上下文，不在此直接调用 image_gen。
- Shared visual anchor: 暖米白背景、深海军蓝、陶土橙、辅助蓝；精细的哑光纸雕/编辑插画，温和自然光。图形尽量轻量，中文关系与标签保留精确排版。

## Session queue (orchestration only)

| Order | Image block ID | Current source asset | Intended final asset | Status |
|---|---|---|---|---|
| 1 | Image 01 | tools/blog/visual-prompts/multi-agent-work-organization/opening-work-organization.svg | assets/images/blog/multi-agent-work-organization/opening-work-organization.webp | Review asset selected; model pending |
| 2 | Image 02 | tools/blog/visual-prompts/multi-agent-work-organization/role-capability-map.svg | assets/images/blog/multi-agent-work-organization/role-capability-map.webp | Review asset selected; model pending |
| 3 | Image 03 | tools/blog/visual-prompts/multi-agent-work-organization/opportunity-handoff.svg | assets/images/blog/multi-agent-work-organization/opportunity-handoff.webp | Review asset selected; model pending |

## Image 01 — opening-work-organization

- Status: Review asset selected; model generation deferred
- Current source: `tools/blog/visual-prompts/multi-agent-work-organization/opening-work-organization.svg`（可编辑源，不是模型生成图）。
- Target: `assets/images/blog/multi-agent-work-organization/opening-work-organization.webp`
- Insertion: 摘要后分隔线、导语前。
- Reading task: 让读者看到不同职责的人如何围绕同一业务工作，而不是分别管理一套 AI。
- Single proposition: 共同业务对象连接不同的人与各自的工作。
- Local context: 同一销售商机需要销售推进、管理资源和专业审批，三者工作不同。
- Reference: 临时 SVG 只供主题与配色参考，不复制矩形排版。独立一图；不引用文章其他章节。
- Evidence boundary: 概念示意，不是微软产品或真实公司工作现场。
- Composition: 16:9，单一连续场景，三名从事不同工作的员工围绕一份共享的业务资料，保留空间层次与清楚主体；无需文字。
- Final Prompt:

~~~text
Create one standalone 16:9 editorial illustration for an article about AI-supported work in a company. Show three business professionals at different sides of a shared worktable: one prepares a client proposal, another compares and allocates resources, and a specialist examines an approval document; their distinct paper artifacts connect naturally to the same central business record. Refined tactile matte paper-cut relief, warm ivory, deep navy, muted terracotta and supporting blue, soft natural light, coherent spatial composition, no text, metrics, logos, robots, UI mockups, infographic panels or article summary.
~~~

- Actual Prompt echo: 未提交；0 次调用。
- Review: 待按单图任务、硬门、视觉评分和资产门验收。
- Alt: 三位承担不同职责的业务人员围绕同一份业务记录分别处理工作资料
- Caption: AI 生成概念示意：企业里的不同角色可以围绕同一业务目标协作，而不必各自管理一套底层 Agent。

## Image 02 — role-capability-map

- Status: Review asset selected; model generation deferred
- Current source: `tools/blog/visual-prompts/multi-agent-work-organization/role-capability-map.svg`（精确逻辑源）。
- Target: `assets/images/blog/multi-agent-work-organization/role-capability-map.webp` 或经确定性中文/关系叠加后准确收口的 SVG。
- Insertion: 第二章说明两个角色可复用能力后。
- Reading task: 区分服务角色、实际任务、授权及复用能力。
- Single proposition: 多个角色可调用同一组后台能力，不必分别复制完整能力集。
- Locked objects / relationships: 一线销售→推进具体商机，销售经理→比较商机与投入；两种任务分别经各自范围与权限约束进入可复用的客户查询、产品检索、资格校验能力；不暗示两个角色有同一数据范围或共享执行实例。下方三能力可由确定性工具/服务或 Agent 实现。
- Exact text: 一线销售、推进具体商机、销售经理、比较商机与投入、按各自任务范围和授权调用、客户查询、产品检索、资格校验、复用能力，不合并个人任务与权限。
- Reference: 当前 SVG 是关系依据；Image 01 仅复用材质、色彩与光线；使用中文短标签精确叠加。
- Evidence boundary: 假设设计图，非 Microsoft 产品截图或架构复刻。
- Composition: 16:9，对照上方两种服务任务，下方同一组能力；视觉区隔明确。不得画出虚假的 Agent 职级树或未经确认的强制调用路径。
- Final Prompt:

~~~text
Create one independent editorial relationship illustration based on the supplied single logic diagram: two different professional work objectives at the top access a common set of three reusable business capabilities below through their own authorized scopes. Keep the two users' work and data distinct; share the capability set rather than merge the people or suggest a mandatory management hierarchy. Use a refined warm ivory, navy, terracotta and supporting-blue paper-relief style, clear large shapes and generous areas for accurate Chinese label overlays, no invented nodes, figures, logos, dashboards or extra article topics.
~~~

- Actual Prompt echo: 未提交；0 次调用。
- Review: 待逐项对照锁定关系、中文、权限边界与缩小尺度；不能以模型错误关系替代精确源。
- Alt: 一线销售与销售经理分别委派自己的商机推进和团队分析任务，通过同一授权约束复用客户信息查询等能力
- Caption: 本文设计示意：服务对象、任务与执行能力并非一一对应；共享能力不等于共享全部数据或权限。

## Image 03 — opportunity-handoff

- Status: Review asset selected; model generation deferred
- Current source: `tools/blog/visual-prompts/multi-agent-work-organization/opportunity-handoff.svg`（精确逻辑源）。
- Target: `assets/images/blog/multi-agent-work-organization/opportunity-handoff.webp` 或经精确关系叠加的 SVG。
- Insertion: 第三章假设试点商机交接描述之后。
- Reading task: 分清资源安排、试点审批与对外推进的关系。
- Single proposition: 共同商机状态连接不同职责，只有有效授权后才能按权限推进。
- Locked objects / relationships: 销售提出试点方案（待授权）；经理安排售前资源（资源已安排）；专业审批核验资格并作出授权决定。三个角色写入/读取共同商机记录中的方案版本、资源状态和审批状态，不是严格三步上下级链。分支以试点授权为条件：未获批/需补充→不作承诺，补充或停止；已获有效授权→按实际发送权限推进并留痕。资源安排不是授权，实际发送不等于审批完成；补充事项需要重新核验。图上不假定发送已经成功。
- Exact text: 销售、提出试点方案、待授权、经理、安排售前资源、资源已安排、专业审批、核验试点资格、作出授权决定、共同商机记录、未获批/需补充、已获有效授权、不作承诺/补充或停止、按权限推进并留痕。
- Reference: 当前 SVG 是逻辑参考；Image 01 仅继承视觉风格。可先让模型探索主体、构图与层次，关键箭头和标签后期精确叠加。
- Evidence boundary: 本文假设的销售案例，并非任何厂商产品运行现场。
- Composition: 16:9；上部不同职责共享一个稳定记录；下部审批条件两个结果，不画成自动从销售经经理通向审批的固定流程。
- Final Prompt:

~~~text
Create a standalone, clean editorial relationship diagram for one client trial opportunity. Three distinct contributors — sales preparing a proposal, a manager assigning support resources, and an independent specialist deciding trial approval — refer to the same shared opportunity record. Below that record show two clearly distinct outcomes based only on the approval state: unapproved or needs information means no external commitment, whereas valid approval allows a separate authorized next action. Follow the supplied logic reference exactly; resource allocation never implies approval. Warm ivory, deep navy, muted terracotta, supporting blue, refined paper-relief shapes with space for precise Chinese labels. No extra nodes, invented metrics, fake UI, or claim of completed sales.
~~~

- Actual Prompt echo: 未提交；0 次调用。
- Review: 待检查审批条件、独立责任、实际动作权限及记录关系；必要时保留/重绘准确 SVG。
- Alt: 同一商机由销售发起待核验的试点方案，经理安排支持资源，专业审批者决定试点授权，获批后销售按授权范围推进
- Caption: 假设销售场景的状态与责任交接：资源安排不是对客承诺授权，审批决定与实际发送须分别留痕。

## Current review assets — 2026-11-29

作者要求完整预览，按本项目默认解释为本篇公开未发布预览授权，不含正式发布。由于当前长会话无法隔离单图上下文，模型调用仍为 0；先采用三个精确 SVG，使用仓库 `scripts/prepare-blog-image.js` 规范化为 1280×720 WebP（分别 12016、43122、55500 字节），解决移动端 SVG 被共享运行时强制 800px 宽度的问题；源 SVG 保留在本 Packet 同名非公共子目录。模型重绘仍待独立视觉会话，后续沿用同一预览 URL 与资产路径，不冒称已生成。实际构建及四视口证据：[Actions 46218386533](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46218386533)。1280×920／390×844，浅／深主题，图片完整加载，宽 698／352px，目录、参考资料折叠和共享 CSS 正常，无页面/表格横向溢出、资源或 JS 错误；已查看四主题首屏、移动三图、表格截图。HTML blob eb898aabdeebabe421c7f9f820a91a6931ddca07，SHA256 1dade2312c0249c7f19e907187f03969f231477dbeac7f73f19607d349bc1535。候选验收时共享 runtime 为 c05debc；main 后续更新至 0f5bc30，仅正式文章导航/推荐/标签 DOM 安全收紧，未改预览所用主题、参考资料、图像布局；不得覆盖此并发安全修复，部署后核对实际页面。

**部署回读：** main 2f227cc；Actions 46218776849 部署成功，public-dist artifact 15293167156 与候选 HTML SHA256 一致。公开产物仅三张当前 WebP，未发布稿、精确源及生产记录不在 public-dist；正式索引未登记。外部 web 打开失败、Opera 未连接，在线可达性与线上视觉独立验收保留待验。模型调用次数仍为 0。

## Handoff

每张图最多一次初始生成、必要时一次定向修订。依次激活，逐图核对 Final Prompt 与实际提交文本。合格候选才规范化为站点契约 WebP（或准确 SVG）、实际写入资产并原位更新 draft；保留必要可编辑逻辑源，清理不再采用的公开资产。不得把临时 SVG、Prompt、生成候选或单图检查冒称最终图文完成。候选网页、深浅主题、桌面/移动、公开部署仍待实际检查与授权。
