# Visual Prompt Packet — multi-agent-work-organization

## 认知回顾 · 2026-12-20

[页头「认知回顾」](https://marktian-long.github.io/tools/blog/posts/multi-agent-work-organization.html) · [完整发布稿](https://github.com/MarkTian-Long/marktian-long.github.io/blob/bb1c332b20c9ab583b90d0a1df1709e7cc71b120/docs/blog/multi-agent-work-organization.md) · [当前成图](../../../assets/images/blog/multi-agent-work-organization/knowledge-review.webp) · [原制作记录](https://github.com/MarkTian-Long/marktian-long.github.io/blob/bb1c332b20c9ab583b90d0a1df1709e7cc71b120/tools/blog/visual-prompts/multi-agent-work-organization.md)

本次只更新已发布文章的独立回顾图。正文和文内配图沿用。下列输入记录对应更换图注前的原稿。

### 全文输入与图面校订

- 独立页头「认知回顾」。源稿 `docs/blog/multi-agent-work-organization.md`，commit `bb1c332b20c9ab583b90d0a1df1709e7cc71b120`，blob `16a2bed1c376cbb8ea8670afe4fabec2fda43be6`。一次传送第 11–132 行完整文本，含标题、摘要、全部表格、图注、链接及参考资料，未传 frontmatter，未附提纲或结论。唯一参考图 `assets/images/blog/gpt-6-3-astra/knowledge-review.webp`，已检查图面及 SHA-256 `f65ef8d6a9acdaad8a8773ecd4084bcb0f942d52f34df806b72e7de6fa29d4a5`。图像工具单次调用明确提供了这一张参考图，未请求带入历史图，工具内部隐含上下文不可见。
- 首轮实际指令（其后空一行，直接拼接上述源稿第 11–132 行）：

> 为以下文章制作一张独立的中文认知回顾图。横版 4:3，最大可用分辨率。全文是唯一内容源。通读后自主选择构图、推理路径、重点和局部图解，让读者只看图就能恢复关键判断、如何得出判断以及判断成立的条件。尽量用动作、局部对照、前后变化等可看的细节表现差异。用清晰、准确、简短的简体中文，适屏能读出主干和判断，放大能核查具体依据及限制；减少重复、避免细小密字和无意义的屏幕文字。唯一所附图片只参考科技杂志实景质感、暖白纸面、深蓝与铜色、光影材质、图文层次和信息密度，较参考图适当减密。不要复制其中的文案、人物、对象、版式或论证。以下是完整原文。

- 首轮 image_gen 1448×1086，SHA-256 `b3ce910ac5508f02471e1197fe106175cd6696daf65140ca6f63ab5805c4fea9`。未二次生成。按首轮原图用 Node Sharp 合成原位 SVG 字层，保留办公室和电脑、四人委托表、两任务共用能力、按账户与按动作的前后对照、人物交接及状态分支、底部设计表和两组对照。源图 04、05 区错误地将两项决定串行画出，就地将中间箭头改为加号，明确同一方案中两项决定可并行，均满足才可按权限对外承诺。根据独立盲读反馈，04 区“再沟通”原位改为“再作承诺”，避免让读者误以为普通沟通也须暂停。05 区仍标明“对客承诺”在缺少试点授权时“暂不发送”。03 区去掉无证据的具体动作 Agent 清单，保留客户背景与集中审查，并加入反馈适用条件。压缩重复文字，首屏放大主判断，清除边角残字。
- 逐区复核。01、02 对照正文第一、二节，区别可委托成果、正式决策权与共用能力。03 交代 Actively 只重划部分职责，集中审查可先试，需考虑反馈复用与协调成本。04、05 对照第三节，核准与资源安排独立，待补材料则暂不发送，正式业绩按合同或付款口径核验，已发错误要留痕补救。06、07 是设计判断与建议对照，未声称已有业务效果。已查标题、电脑内试点事项、表格、标签、底边文字和 334 像素缩略图，缩略图主要读标题和主结论，表内证据需放大。
- 目标 `assets/images/blog/multi-agent-work-organization/knowledge-review.webp`。按 4:3 规格以 Sharp 生成 WebP，1280×960，质量 84，effort 5，253022 字节，SHA-256 `982a2e2f53bfa9479fdb2acee9c9cdad7fa1c4ef1b23378e9cf83174a5e8bb1d`。

### 独立盲读与正文复核

适屏读出职责决定为谁工作，任务性质决定如何执行。放大后能看出同一版方案可并行安排资源和审批，补材料期间不得承诺。已将“再沟通”收窄为“再作承诺”并重新盲读。换成采购，即使预算获批，也要核对签约权限。

### 最终登记

- 替代文本为「同一份试点方案中，经理安排资源，审批者核准试点。两项决定可以并行，缺授权时暂不对客承诺。下方比较先改协作入口、再调整执行分工的两组方案。」
- 图注为「AI 生成的销售试点假设场景。Actively 披露了部分工作改按销售动作组织的做法。图中两组对照是设计建议，效果仍待验证。」
- 正式文件为 `assets/images/blog/multi-agent-work-organization/knowledge-review.webp`，WebP 1280×960，253022 字节。SHA-256 为 982a2e2f53bfa9479fdb2acee9c9cdad7fa1c4ef1b23378e9cf83174a5e8bb1d。
- 本地浏览器验收通过。以 1280×900 和 360×844 两个视口检查明暗主题，页头入口点击前不请求图像，打开后核对图片字节、替代文本、图注和原图地址。适屏无溢出，手机放大可滚动查看边角，复位、关闭、焦点返回和键盘退出均正常。

以下为 2026-11-29 图组制作记录。早期回顾图及交接信息仅供追溯，当前回顾图及验收以文首为准。旧五章和反馈主线的候选任务已撤销，不生成旧图。队列仅用于调度，整份文件不得作为生图提示词。

## Article identity

- Article title: 企业 Agent 产品，应该围绕谁来组织工作？
- Article slug: `multi-agent-work-organization`
- Repository: `MarkTian-Long/marktian-long.github.io`
- Branch: `main`
- Source: `docs/blog/multi-agent-work-organization.md`（由原唯一 draft 晋升）
- This Prompt Packet: `tools/blog/visual-prompts/multi-agent-work-organization.md`
- Formal URL: `https://marktian-long.github.io/tools/blog/posts/multi-agent-work-organization.html`
- Former review URL: `https://marktian-long.github.io/tools/blog/previews/multi-agent-work-organization.html`（保留 noindex 跳转）
- Packet status: 四张成品均已入库，并通过同一个 noindex 预览地址的线上浏览器验收。
- Session mode: 原长会话因连续两次范围/媒介错误停止；作者已明确选择下一次新会话接续四个图片任务。本 Packet 保留失败证据与首图已选候选，不自动重做已合格图；新会话只激活当前一图，不加载全文到生图上下文，Image 04 最后处理。
- Shared visual anchor: 暖米白背景、深海军蓝、陶土橙、辅助蓝；精细的哑光纸雕/编辑插画，温和自然光。图形尽量轻量，中文关系与标签保留精确排版。

## Session queue (orchestration only)

| Order | Image block ID | Current source asset | Intended final asset | Status |
|---|---|---|---|---|
| 1 | Image 01 | tools/blog/visual-prompts/multi-agent-work-organization/opening-work-organization.svg | assets/images/blog/multi-agent-work-organization/opening-work-organization.webp | Selected · new WebP |
| 2 | Image 02 | tools/blog/visual-prompts/multi-agent-work-organization/role-capability-map.svg | assets/images/blog/multi-agent-work-organization/role-capability-map.webp | Selected · model + exact typography |
| 3 | Image 03 | tools/blog/visual-prompts/multi-agent-work-organization/opportunity-handoff.svg | assets/images/blog/multi-agent-work-organization/opportunity-handoff.webp | Selected · model + exact typography |
| 4 | Image 04 (review) | 全文实验定向修订的生成候选，详见替换记录 | assets/images/blog/multi-agent-work-organization/knowledge-review.webp | Selected · trial scene |

## Image 01 — opening-work-organization

- Status: Selected — 现会话补生，见执行记录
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

- Actual Prompt echo: 调用前公开的局部请求为“三位不同职责的业务人员围绕同一业务记录协作，暖米白、深蓝与陶土橙纸雕式编辑插画，16:9 横幅，不加文字或整篇内容摘要”。内置图像入口自动读取上下文，未能逐字验证模型实际接收的 Prompt；不冒称与 Final Prompt 字节一致。 
- Attempt log: 2026-11-29，首次生成成功；模型 gen_id 943eaa78-8645-4be9-bb2c-cab22f562638；原始 PNG 1672×941，实际查看主体与构图，规范化 WebP 1280×720，114680 bytes，SHA256 dcebec6c64c7b27fe8a93b78d08fa5c512c7c60a5fd71008a0e08cb072e62084。
- Review: 候选为独立场景图，主体、风格、概念边界检查通过；1280×720 规范化后实际查看，未发现裁切损伤；尚未通过 GitHub 资产写入及实际页面检查，不能标记为最终入稿。
- Alt: 三位承担不同职责的业务人员围绕同一份业务记录分别处理工作资料
- Caption: AI 生成概念示意：企业里的不同角色可以围绕同一业务目标协作，而不必各自管理一套底层 Agent。

## Image 02 — role-capability-map

- Status: Selected — 本轮成品见执行记录；保留上轮失败证据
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

- Actual Prompt echo: 初始局部请求为两角色分别按授权使用三项共享能力，16:9、准确短标签、不得增加其他节点/指标/整篇标题。定向重试局部请求为“上半部仅两个并列角色与独立工作文件，下半部仅三个共享模块，各角色独立授权路径；暖米白、深蓝、陶土橙纸雕，无文字，后期准确叠加标签；禁止章节摘要、多栏海报和其他流程”。实际自动传给模型的 Prompt 无逐字可核验接口。
- Attempt log: 初始 gen_id 3212c756-9b38-4ad5-9c63-124f9b51b71e，Reject B：生成三段整篇总结海报、增加约 200 万元及下季度等未给出的内容，错误颜色与节点。重试 gen_id 1ab3f111-137b-4c5a-8246-ed68ada8e66e，Reject B：再次生成包含图1/2/3的多章节总结，额外角色、节点、串行流程，错误媒介。两次连续范围错误，触发停止剩余生图；废弃图均未入仓库、未裁切复用。
- Review: 硬门拒绝；不更改原正确图。后续干净会话仅提交当前单图 Final Prompt，采用精确标签层，逐项复核；不是继续在本长会话重试。
- Alt: 一线销售与销售经理分别委派商机推进和团队分析任务，按各自的授权范围复用客户查询等能力
- Caption: 本文设计示意：服务对象、任务与执行能力并非一一对应；共享能力不等于共享全部数据或权限。

## Image 03 — opportunity-handoff

- Status: Selected — 本轮成品见执行记录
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

- Actual Prompt echo: 未提交；0 次调用；前图连续两次范围错误触发暂停。
- Review: 原精确关系图保持；下一次独立会话按本块局部任务执行后再做语义及资产验收。
- Alt: 同一商机由销售发起待核验的试点方案，经理安排支持资源，专业审批者决定试点授权，获批后销售按授权范围推进
- Caption: 假设销售场景的状态与责任交接：资源安排不是对客承诺授权，审批决定与实际发送须分别留痕。

## Image 04 — knowledge-review (review)

下列为首个线上版记录，当前成品见「认知回顾图替换」。

- Usage: review (独立页头「认知回顾」入口，非正文图、OG 或分享图)
- Status: Selected — 可编辑 SVG 规范化 WebP，候选预览已验证
- Current source: `tools/blog/visual-prompts/multi-agent-work-organization/knowledge-review.svg`
- Target: `assets/images/blog/multi-agent-work-organization/knowledge-review.webp`；若采用精确 SVG 则按同源单资产原则确认实际扩展名；不写平行副本
- Source baseline: `drafts/blog/multi-agent-work-organization.md` blob `9d3ac34199d1bdde8e54713f9256521f289431fd`（本轮核对当前成稿第四章及上轮正文逻辑验收；新会话先核对 SHA，若仅格式变化不重做图意）
- Insertion / entry: 文章页头右侧，在「生成分享图」左侧；独立弹层/移动全屏，不插入正文第四张 figure。具体登记和组件按 Writing Guide 的试点目标契约实现后使用。
- Reading task: 已读文章的人再次面对企业 Agent 项目时，快速恢复从人的职责与可交付任务反推执行组织、跨岗协作及验证的判断路径。
- Single visual proposition: 企业的组织责任决定 Agent 为谁工作，任务本身的性质决定 Agent 怎样工作；人侧工作组织与后台执行组织应分别设计、分别验证。
- Local context: 正文以多人共同推进销售商机为例，区分岗位责任、可验收任务、能力复用及共同业务状态；后台可以服务多个角色，但共享能力不等于共享权限。
- Locked relationships / exact labels:
  - 图的唯一标题：「企业 Agent 工作组织」；副题或底部一句核心结论为上面已确认的 share_quote 原句（若长句放在图注则不再塞入图内）。
  - 中央推导主线：企业共同目标 → 角色责任与决策权 → 可验收的委托任务。任务依赖两个互补维度：一支「后台执行：能力复用 / 按约束分工」，另一支「多人协作：共同业务对象 / 交接与授权」；两支共同支持「正式成果验收」。箭头表示设计依赖与汇合，不是固定执行时间顺序。
  - 从「正式成果验收」引出验证设计：先「固定后台，验证人的工作组织」（人工协调、权限错误、交付质量）；若已解决主要问题，「保留执行架构」；如仍有执行依赖冲突、专业隔离需求或反馈复用问题，则「独立对比执行分工」（成本、冲突、反馈、有效成果）。两组比较是可分别开展的验证方法，不是已证实的经营因果或强制串行流程；不暗示只要两个条件满足就必然达标。
  - 必须可读的边界短句：「共享能力 ≠ 共享权限」「任务完成 ≠ 业务达标」「设计判据，尚无同口径经营效果对照」。其中第一、二句靠近相关节点，最后一句作为图内短注或可见 caption。
- Evidence boundary: 本文综合与条件性设计判断，非厂商实测架构、真实业务结果、行业标准或普遍最优；不新增数据、品牌、章标题、未经论证的箭头。已有正文图分别承担局部关系和案例，本图不重画销售审批细节。
- Composition: 独立 4:3（优先 1280×960 WebP 规范化，保持完整标签）或能保真显示的 16:9；一个连贯的主图，顶部共同目标与角色/任务，中部两支互补设计关系及共同成果，底部短判据；暖米白、深蓝、陶土橙与前图一致，图中文字短、精确、主次清楚，手机适屏先辨认主线，放大读判据。必要时采用可编辑确定性逻辑源与精确文字层。
- Reference: 仅本块冻结逻辑；Image 01 如已选定可作配色/材质锚点，不复制场景。不要引用失败的整篇海报。可优先使用编辑性关系图的视觉表达，不让模型自动补写章节或画网站弹窗。
- Final Prompt:

~~~text
制作一张独立的中文认知回顾关系图，标题“企业 Agent 工作组织”，4:3 暖米白、深蓝、陶土橙的克制编辑式信息图。仅按这一套关系绘制：企业共同目标 → 角色责任与决策权 → 可验收的委托任务；任务分别依赖“后台执行：能力复用、按约束分工”和“多人协作：共同业务对象、交接与授权”，共同支持正式成果验收。验收下方用简短判据表示“固定后台，验证人的工作组织”；已解决主要问题则保留执行架构，存在执行依赖、专业隔离或反馈复用问题时再独立对比执行分工。保留“共享能力 ≠ 共享权限”“任务完成 ≠ 业务达标”及“设计判据，尚无同口径经营效果对照”。用清楚的主次、短标签、足够留白与必要连线表达一个判断结构，不做章节摘要卡片，不画真实企业架构、网页、弹窗，不添加数字、案例、节点或因果；准确中文及连线必要时后期精确排版。
~~~

- Actual Prompt echo: 未提交；本轮仅准备。
- Attempt log: 0 次调用；暂无候选或最终资产。
- Review: 按冻结正文核验唯一主结论、所有关系与判断条件，不能误画为固定技术架构或实证闭环；执行单图语义/资产门及页头回顾交互门，未实现不标记已入稿。
- Alt: 从企业目标与角色责任定义委托任务，区分共享能力和跨岗位协作，并分别验证工作组织及 Agent 执行分工。
- Caption: 本文认知回顾：先按人的责任与任务组织工作，再按实际依赖决定执行分工；设计判据尚缺同口径经营效果对照。

## Historical review assets — 2026-11-29

作者要求完整预览，按本项目默认解释为本篇公开未发布预览授权，不含正式发布。由于当前长会话无法隔离单图上下文，模型调用仍为 0；先采用三个精确 SVG，使用仓库 `scripts/prepare-blog-image.js` 规范化为 1280×720 WebP（分别 12016、43122、55500 字节），解决移动端 SVG 被共享运行时强制 800px 宽度的问题；源 SVG 保留在本 Packet 同名非公共子目录。模型重绘仍待独立视觉会话，后续沿用同一预览 URL 与资产路径，不冒称已生成。实际构建及四视口证据：[Actions 46218386533](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46218386533)。1280×920／390×844，浅／深主题，图片完整加载，宽 698／352px，目录、参考资料折叠和共享 CSS 正常，无页面/表格横向溢出、资源或 JS 错误；已查看四主题首屏、移动三图、表格截图。HTML blob eb898aabdeebabe421c7f9f820a91a6931ddca07，SHA256 1dade2312c0249c7f19e907187f03969f231477dbeac7f73f19607d349bc1535。候选验收时共享 runtime 为 c05debc；main 后续更新至 0f5bc30，仅正式文章导航/推荐/标签 DOM 安全收紧，未改预览所用主题、参考资料、图像布局；不得覆盖此并发安全修复，部署后核对实际页面。

**部署回读：** main 2f227cc；Actions 46218776849 部署成功，public-dist artifact 15293167156 与候选 HTML SHA256 一致。公开产物仅三张当前 WebP，未发布稿、精确源及生产记录不在 public-dist；正式索引未登记。外部 web 打开失败、Opera 未连接，在线可达性与线上视觉独立验收保留待验。模型调用次数仍为 0。

## 本次重绘执行结果 — 2026-11-29 18:03（作者本地时间）

作者明确要求三图用生图模型替换，本轮在长会话作有界实际调用，未假称已隔离。共获得三个模型输出：首图一张合格候选，第二图两个全篇海报均拒绝；第三图未调用。首图规范化成功但本地 GitHub DNS 解析失败，连接器只能接收 UTF-8/base64 内容而不能直接接收本地文件；尝试合法的文件交接仍未取得可写入 GitHub 的原始字节通道。临时私有交接页已移至 Trash，不产生第二份工作稿。本轮不改正文、现有三张 WebP、预览 HTML、公共白名单或正式索引。仍沿用已获得的预览授权；下一次从独立视觉会话继续第二/三图并完成已选首图资产交接，无须重开正文大纲。不以生成次数或规范化冒充网站已经替换。

**同稿正文调整（2026-11-29）：** 作者确认回归原工作委托问题的导语、第一章及第四章决策表局部调整。已同步 Image 02 alt，将“通过同一授权约束”修正为“按各自的授权范围”；三图阅读任务、资产字节、模型尝试状态不变，本轮不调用生图。实际新版候选的 HTML blob 为 `ad1d34f5bcad50df362c63469e45b1f515879918`，四视口检查 [46253048632](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46253048632) 成功；main 562555f，标准 Pages [46253324630](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46253324630) 部署成功，独立线上访问尚未核验。

**文字逻辑回归（2026-11-29）：** 本次仅修订文字和论证，三图任务、WebP、alt/caption 不变，模型重绘仍暂停。候选 [46257906513](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46257906513) 四视口通过，HTML blob bd6907a36457db70df35421f201ba4886381f97c；main a87dca0 回读通过。标准部署 46258271769 两次失败（初次未找到 Pages 产物，重试同名产物重复），新版线上未核验。

**新会话交接（2026-11-29）：** 作者确认回顾图作为顶部独立功能，本轮 SOP v76、图表 v15、Visual Guide 2.8、生图工作流 2.4 和相关验收/交付规范更新；首个试点选本篇。Image 01/02/03 的原局部 Brief 和 Final Prompt、精确源与失败记录均保留；首图候选先核实能否取得原始/规范化字节，能取得则优先复用，不能则如实记录并在作者新会话授权范围内单图生成；不得把本轮零模型调用记为换图。Image 04 最后单独激活；本轮不修改正文和现有图片，不写未支持的 review_map 字段。新会话在选定资产后按 Writing Guide 实现可选回顾登记、共享查看器及测试，沿用本篇已有 noindex 预览授权，在实际构建与部署验收后交付同一 URL；旧 Pages 部署异常状态也需复核，不误报正式发布。


## 顺序制作与候选验收（2026-11-29，上海时间）

初始调用逐次仅传本图 Final Prompt；修订仅传该图的上一候选和下列局部 Prompt。首图原候选字节未随会话交接，本轮补生一次。三张 AI 辅助图是本文自制的概念或设计示意，无第三方素材。六项评分按主体、层级、构图、表现、一致性、阅读尺度排序。四张均通过本地单图和页面候选检查。

| 图 | 制作、语义检查与失败归因 | WebP 规格 | 六项评分 |
|---|---|---|---|
| 01 | 1 次。三人各自处理资料，围绕同一业务记录。无可读文字和标识。 | 1280×720／138194 B | 3/3/3/3/3/3 |
| 02 | 2 次。首轮 C：用占位标签。修订保留各自授权的两条路径，用确定性排版补「复用能力」。对照原逻辑 SVG 核验。 | 1280×720／85252 B | 3/3/3/3/3/2 |
| 03 | 2 次。首轮 C：缺待授权、资源状态和留痕。修订后精确加三项状态、资源安排边界和补充后复核。4:3 保全画面；手机辨认主路径和分支，状态细节与正文互补。 | 1280×960／124200 B | 3/2/2/3/3/2 |
| 04 | 2 次。首轮 C：缺两组验证观察项；修订 C：重复两条边界。采用可编辑 SVG 重排，逐字核对关系和观察项。手机适屏辨认主线，放大查看判据。图注包含原 share_quote 与经营效果证据边界。 | 1280×960／73548 B | 3/3/2/2/3/2 |

**Image 02 定向修订**

~~~text
Keep this single 16:9 paper-relief diagram and its two separate arrows leading to the same set of three capabilities. Replace all placeholder text with these exact labels only: top left “一线销售” and “推进具体商机”, top right “销售经理” and “比较商机与投入”; above the two separate paths place “按各自任务范围和授权调用”; below use “复用能力”, then “客户查询”, “产品检索”, “资格校验”, and the boundary “不合并个人任务与权限”. No additional text, nodes or arrows.
~~~

**Image 03 定向修订**

~~~text
Retain this single paper-relief opportunity handoff diagram, with three equal contributors connected separately to one shared record and two branches from the approval state. Replace the labels with exactly these groups: “销售 / 提出试点方案 / 待授权”, “经理 / 安排售前资源 / 资源已安排”, “专业审批 / 核验试点资格 / 作出授权决定”, “共同商机记录 / 方案版本 · 资源状态 · 审批状态”, “未获批/需补充 / 不作承诺、补充或停止”, “已获有效授权 / 按权限推进并留痕”. Preserve the meaning that resource allocation is not trial approval and that the shared record is read and updated by each role. Use large clean Chinese lettering and no other labels or new objects.
~~~

**Image 04 定向修订**

~~~text
Keep the existing single 4:3 “企业 Agent 工作组织” relationship diagram, with the same nodes, arrow endpoints, branch conditions and evidence note. Keep every current Chinese label verbatim. Add “人工协调 · 权限错误 · 交付质量” directly under “固定后台，验证人的工作组织”, and “成本 · 冲突 · 反馈 · 有效成果” directly under “再独立对比执行分工”. Place “共享能力 ≠ 共享权限” beside 后台执行 and “任务完成 ≠ 业务达标” beside 正式成果验收 without connecting either note with an arrow. Rebalance spacing to keep the text legible. Do not insert any other label, connection or numeric information.
~~~

候选页在 1280×920 和 390×844、浅色和深色下检查实际截图与交互；回顾图首次不加载，打开、放大、平移、适屏、Esc、显式关闭、焦点与滚动恢复、失败回退、无脚本原图链接及无图文章均已检查。

**线上验收。** 本篇预览提交 `97675cdec710e1467ad6fd2cce2f649a064eb436`，[Pages Actions 46269722183](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46269722183) 全量检查和部署成功。稳定预览 URL 返回 200，HTML SHA256 `b0d03c36226310c0c6cefea8834e0182ac7f714406a4662f60669fd782c86b55`。四个公开 WebP 和共享运行时字节均与候选一致。Chromium 实测 1280×920、390×844 两个视口的深浅主题，四图实际显示、页头入口、延迟加载、缩放与原图、关闭及失败回退通过。公开页面保持 noindex；正式文章索引、RSS 和 sitemap 无本稿条目。四张图的最终结论均为 Accept。

## 认知回顾图替换（2026-11-29）

作者要求用全文试一次，并在比较后选定试点商机场景版。本次仅对独立回顾图例外传入同一工作稿从标题到参考资料的完整内容（Markdown blob `23b53591e52995fce62f04c4336c377634a39bad`，不含 frontmatter），普通正文配图范围锁沿用。初次候选借试点场景恢复核心判断，但把资源安排与试点授权画成串行，且右栏密度较高（C，执行偏差）。定向修订仅传上一张图与局部指令，保留人物、构图和主结论；两项决定并列，符合条件后按授权范围对客。右栏保留四个设计项和两步验证；图注补足反馈复用判据。手机先读场景与核心判断，细字可用现有放大功能。候选为本篇生成式设计插画，未使用外部图片素材。

### 初次实验实际指令（随后附上述完整正文）

~~~text
根据下附全文，制作一张独立的 4:3 中文认知回顾图。面向读过文章的人，用一个具体场景帮助他们想起核心判断，以及下次做类似设计时该怎么判断。请自行从全文选取最有用的场景、关系和边界，组织成一个连贯画面。用暖米白、深海军蓝与陶土橙的编辑插画风格，手机适屏能辨认主线。中文使用准确短标签，不添加来源没有的数据、经营结果或真实产品界面。只输出图片。
~~~

### 实际定向修订指令

~~~text
编辑提供的 4:3 中文认知回顾图，保留标题、核心判断、人物插画、试点商机场景和暖米白／深蓝／陶土橙设计。只修正信息层：在「共同业务对象：试点商机」内，让「试点方案」分别连接并列的「资源安排（经理决定）」和「试点授权（审批决定）」，两条支路汇合后才接「对客推进（按授权范围）」，绝不能从资源安排画箭头指向试点授权。团队负责人委托 AI 的短标签写「比较商机、拟资源建议」。右栏保留「产品服务、任务交付、后台执行、多人协作」四个短项，压缩成每项一行，腾出空间写清「先固定后台，验证工作组织」和「仍有执行冲突或隔离需求，再对比执行分工」。用短注标出「设计判据，尚无同口径经营效果对照」。字尽量大，避免重复标签。只改这些内容，保留其余画面。
~~~

`knowledge-review.webp` 在同一公开资产路径更新，原始 PNG 1448×1086，成品 WebP 1280×960，197844 B，SHA256 `0afe92a74cc8ecf4793a25aed8f2c975c84d3d18746788749d4fd8207bc175bc`。旧版精确 SVG 仅为原图记录。本次更新工作稿 `review_map` 的 alt/caption，同源重建稳定预览，正文、三张正文图和正式索引沿用原版本。

**替换版验收。** [Pages Actions 46271502193](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46271502193) 全量检查、产物与部署成功（main `9678d7ee8d6c84c7db61e274c23a7a06efb3bde1`）。稳定预览 200，HTML SHA256 `ad91bfaa3403b4726e956707a3d2e188f42e3c51b6249bbcb9d055841c5bbdf2`；四张资产字节与候选一致。Chromium 线上用 1280×920 和 390×844 两个视口、深浅主题复检，三张正文图、两张表、七个目录锚点、参考资料展开与 11 条链接可见、回顾图按需加载、放大与适屏、原图、Esc 关闭及焦点恢复通过。正文逐字保持已验稿，正式索引、sitemap、RSS 未登记。手机适屏保留场景主线，图内细字通过放大阅读。深色主题正文图注使用现有共享样式，当前对比较弱。图的最终结论为 Accept。

**正式切换。** 作者确认的已部署预览基线为 `9678d7ee8d6c84c7db61e274c23a7a06efb3bde1`。晋升检查验证 Markdown 与四个公开图片字节一致；正文源迁入 `docs/blog/`，原预览成为 noindex 跳转。

**2026-11-29 线上验收。** [Pages 46272783886](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46272783886) 全量检查和部署通过，发布提交 `55e13a4f9c5fde5ba1890b353fea81121582a4ba`。正式地址与回顾资产均回读匹配候选字节。Chromium 1280×920 和 390×844 的深浅主题通过，验证页头分享入口左侧的「认知回顾」、按需加载、放大、原图和 Esc 后的焦点恢复。 同稿复核通过，原预览跳转正式地址；站点列表、RSS、sitemap 与 canonical 已核验。

## Handoff

每张图最多一次初始生成、必要时一次定向修订。依次激活，逐图核对 Final Prompt 与实际提交文本。合格候选才规范化为站点契约 WebP（或准确 SVG）、实际写入资产并原位更新 draft；保留必要可编辑逻辑源，清理不再采用的公开资产。不得把临时 SVG、Prompt、生成候选或单图检查冒称最终图文完成。候选网页、深浅主题、桌面/移动、公开部署仍待实际检查与授权。
