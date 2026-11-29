---
category: 产品
tags: ["决策框架"]
topics: ["Agent", "人机协作"]
concepts: ["企业角色与任务映射", "角色化协作入口", "执行能力复用", "共同业务状态", "跨角色任务交接", "专业反馈边界"]
share_quote: "企业的组织责任决定 Agent 为谁工作，任务本身的性质决定 Agent 怎样工作。"
relations: [{"slug":"ontology-business-semantic-layer","type":"builds_on"},{"slug":"agent-boundary","type":"builds_on"},{"slug":"ai-work-system-competition","type":"builds_on"}]
---

# 企业 Agent 产品，应该围绕谁来组织工作？

> 当 Agent 可以跨系统执行工作，企业需要的不只是为每个岗位增加一个助手。本文从微软销售 AI 的内部实践出发，讨论怎样根据人的业务职责组织任务和协作入口，同时让后台执行能力得到复用，并使跨岗位的工作回到共同的业务状态。

---

![三位承担不同职责的业务人员围绕同一份业务记录分别处理工作资料](../../assets/images/blog/multi-agent-work-organization/opening-work-organization.webp "概念示意：企业里的不同角色可以围绕同一业务目标协作，而不必各自管理一套底层 Agent。")

2026 年 9 月 24 日，微软发表了一篇关于内部销售 AI 的[实践报告](https://www.microsoft.com/insidetrack/blog/driving-seller-adoption-of-sales-agent-through-role-based-change-management-at-microsoft/)。早期的 Sales Agent 主要帮助销售人员查找信息，后来逐渐转向工作流和动作执行。按照报告的描述，一个入口已经可以连接最多 25 个正式记录系统，自动选择已有的 Agent 服务，帮助销售人员创建商机、提交申请或准备销售材料。

但同一个团队在推广这套产品时，仍为约 20 种一线业务角色编制并验证了使用场景。通用功能介绍并不能充分回答员工的问题：它到底怎样帮助我做好自己的工作？这些角色页面是内部采用与培训材料，不代表微软为每个岗位部署了一个独立 Agent。

后台能力越来越容易连接，为什么前台还要区分这么多人的工作？如果一个企业的不同部门都拥有自己的 AI，它们又应该怎样一起完成同一项业务？

## 一、同一项业务，为什么不同的人需要不同的 AI？

假设一家企业的软件销售团队正在推进一个重要客户的试点商机。客户有明确的需求，希望尽快看到演示，但拟试点的功能尚未正式开放。销售需要准备沟通和方案，团队负责人需要判断是否投入售前资源，具有试点审批权的专业人员则要核实客户资格、功能边界以及对外承诺。销售负责人还要关注这项商机是否值得继续投入，以及它与整体销售目标的关系。

这些人都在推进同一项业务，但不需要同一种 AI 工作体验。下面以这个假设场景比较各角色的工作范围和交付要求。实际企业的岗位设置及权限分配可能不同，这不是一张固定的组织架构表。

| 服务对象 | 此时需要完成的工作 | 可核验的结果 |
|---|---|---|
| 一线销售 | 了解客户需求，准备沟通和试点方案 | 方案、待办及客户跟进记录 |
| 团队负责人 | 判断投入优先级，协调售前资源 | 资源安排与责任人 |
| 销售负责人 | 评价商机组合及目标差距 | 经营分析与已批准的策略调整记录 |
| 专业审批者 | 核验试点资格及承诺范围 | 授权决定、条件与有效期 |

表中的差别不只是信息显示的粒度。销售可以提出试点申请，经理可以决定调配自己负责的资源，但这并不自动意味着他们有权批准尚未开放的功能。审批者也不因为拥有否决权，就有权决定公司的销售策略。职级、专业权限与业务责任不能简单用一棵上下级关系树表示。

[Microsoft Sales agent 的产品文档](https://learn.microsoft.com/en-us/microsoft-sales-copilot/introduction)已经区分了销售人员的邮件、销售材料及下一步建议，与经理的团队洞察及协作能力。面向销售负责人的 [Sales Research Agent](https://learn.microsoft.com/en-us/dynamics365/sales/use-sales-research-agent) 则可以根据不同业务分析任务，使用销售数据生成分析和可视化。这些是公开产品能力，不表示前述假设团队已经按这种方式部署，也不能据此推定每个角色使用不同模型。

其实，传统软件早就有个人工作看板和管理看板，[Dynamics 365 Sales 的仪表盘](https://learn.microsoft.com/en-us/dynamics365/sales/dashboards)就是一例。AI 的变化在于，角色的工作界面可以逐渐从展示指标和引导人操作，扩展到接受目标、准备决策所需信息、调用工具执行任务，并将成果送到后续工作环节。销售不必自己在 CRM、邮件和文档系统间搬运信息；经理也可以委托 AI 比较多个商机，再从异常处深入检查依据。

这并不要求每个人每天都与一个独立的聊天 Agent 交互。对有规律的状态监控，一张可以随时展开证据的工作列表可能更合适；对目标尚需澄清的任务，对话则可能更自然。一个主要协作入口有价值，是因为它减少了选择工具、传递信息和跟进任务的负担，而不只是因为它把很多功能放进同一个聊天框。

**角色决定产品要帮谁完成什么工作，却不能直接决定后台需要几个 Agent。** 从工作目标和验收要求出发，才能继续讨论执行能力怎样组合。

## 二、同一套 AI 能力，为什么不必按岗位复制？

仍以这项试点商机为例。销售和经理都需要了解客户背景及商机状态。销售希望知道下一次会议应该讨论什么，经理希望判断该商机与其他项目相比是否值得优先投入。两项工作可以复用读取客户资料、检索产品信息等能力，只是查询范围、分析目标和输出不同。有关产品试点资格的确定性校验也可以由同一个业务服务完成。

如果分别按照岗位建立完整的 Agent 系统，很容易把这些能力复制几遍。另一种设计是，为不同工作组织所需的上下文和工具，在实际执行时复用已有服务。共享的是经过验证的能力，而不是将不同用户的任务和数据混进同一段对话。

![一线销售与销售经理分别委派自己的商机推进和团队分析任务，通过同一授权约束复用客户信息查询等能力](../../assets/images/blog/multi-agent-work-organization/role-capability-map.webp "本文设计示意：服务对象、任务与执行能力并非一一对应；共享能力不等于共享全部数据或权限。")

这种区分已经出现在实际产品里。[Dynamics 365 的技能型 Agent 文档](https://learn.microsoft.com/en-us/dynamics365/sales/ai-agents-apps)显示，销售线索筛选、成交和商机推进 Agent 可以共用邮件校验 Agent；共享的技能型 Agent 在 Copilot Studio 中只需配置一次。这里的复用指能力的配置与供给，不代表所有运行任务共用同一个执行实例或同样的访问权限。

此前[《从同义词表到业务语义层：企业 AI 如何减少对业务含义的猜测》](https://marktian-long.github.io/tools/blog/posts/ontology-business-semantic-layer.html)讨论过，不同应用可以共同引用明确的业务对象、关系和规则。对销售团队来说，客户、商机、试点授权和产品状态应具有一致的业务含义。例如，同一个客户查询服务可以识别销售负责的客户，也可以按经理获准管理的团队范围返回商机；二者使用相同的对象定义，但获取的数据并不相同。至于能否改变商机状态，还需要独立检查动作授权。

执行边界还要遵循[《业务流程，如何变成 Agent 产品架构？》](https://marktian-long.github.io/tools/blog/posts/agent-boundary.html)所讨论的条件：是否需要独立的结果责任、上下文、行动权限或运行环境，拆分的收益是否能够覆盖协调成本。一个模型能够完成的工作，不必为了组织图好看而拆成几个 Agent；需要专业隔离或独立审批的工作，也不应该因为统一入口而失去边界。

### 人的使用方式也会改变分工

一个更有意思的例子是 Actively。2026 年 11 月 14 日，LangChain 和 Actively 团队在[《Goal Engineering: How to Design Goals》](https://www.langchain.com/blog/goal-engineering)中回顾了两种销售 Agent 设计。早期按客户分配 Agent，便于围绕每个账户的目标推进工作。但销售人员审查不同账户时需要反复切换，而诸如怎样开展外联、如何调整沟通策略等经验，经常需要跨客户使用。

他们在第二种方案中按销售动作（Motion）组织部分职责，例如跨账户的外联与早期商机推进，而账户事实仍由后台 Agent 分别收集。这使相似工作能够放在一起审查，销售人员更容易传递共通的专业判断。

这个案例说明，人怎样使用和改善 Agent，也是职责划分需要考虑的约束。假设销售专家建议首次外联应先讨论客户的业务问题，那么可以让这一建议作用于符合条件的外联任务，而不必逐个账户重新解释；已经进入技术评审阶段的客户则可能需要不同策略。相反，如果每个客户的谈判历史和保密条件都不相同，集中处理可能破坏重要上下文。

Actively 的[官网](https://www.actively.ai/)仍以 Per-Account Agents 介绍产品，原文也未提供审查时间和业务效果的充分前后对照。因此，这不是账户级 Agent 已被淘汰的证据，也不能证明早期设计仅仅源于技术不成熟。它揭示了另一项设计成本：**后台怎样划分工作，会影响人提供高质量反馈的成本和范围。**

当组织里不同人能够复用相同的执行能力时，接下来更重要的问题变成了：他们的 AI 怎样围绕共同成果继续工作，而不是各自形成一套互不相通的任务世界？

## 三、每个人都有自己的 AI，企业的工作怎样连成一体？

[Cursor Projects](https://cursor.com/docs/agent/projects) 给出了一个值得对照的设计：参与同一项目的成员可以各自使用协调 Agent 与执行 Agent，同时共享项目任务板及项目上下文。不同人的协调 Agent 可以交换消息，但接收方不能把来自另一 Agent 的消息直接视为自己服务对象的授权，个人上下文也不会因为加入项目就自动共享。

这并不意味着企业销售也要采用 Cursor 的技术架构，而是提供了一个实际机制：个人可以有自己的任务入口，团队仍然围绕同一组工作协作。共同任务与个人授权可以分别管理。

回到前面的试点商机。销售让 AI 整理客户需求并生成试点建议，经理通过自己的工作入口发现这项商机需要售前支持。假设经理有资源调配权，他可以指示 AI 安排相关人员；但对于尚未正式开放的功能，仍应依据业务规定创建审批事项，由具有相应权限的人或经过授权的审批机制核验。

这三项工作不需要共用一段对话。它们需要关联同一客户、商机、方案版本和待审批事项，并让后续工作能够取得可信的决定。销售获得资源安排后仍不能向客户承诺试点，只有在审批决定有效且符合发送权限时，才能按批准范围推进。

![同一商机由销售发起待核验的试点方案，经理安排支持资源，专业审批者决定试点授权，获批后销售按授权范围推进](../../assets/images/blog/multi-agent-work-organization/opportunity-handoff.webp "假设销售场景的状态与责任交接：资源安排不是对客承诺授权，审批决定与实际发送须分别留痕。")

这里存在两个特别容易混淆的状态：经理已经同意投入售前资源，与客户已经获得试点授权。即使 AI 可以将经理的意见直接传给销售的 Agent，它也不能把第一个状态当成第二个状态。若审批要求补充条件，系统需要保留待补充事项并重新核验，而不是让下游 Agent 猜测审批者的意图。

[Linear 的事项委派机制](https://linear.app/docs/assigning-issues)将负责事项的人（Assignee）与受委派的 Agent（Delegate）分开；人可以继续在自己的工作列表中追踪这些事项，也可以按照执行 Agent 筛选。同一个正式事项可以既服务于人的责任视角，又用于观察 AI 的执行状态。对这类跨岗位销售系统而言，类似的设计价值在于，工作及其责任不必随着执行 Agent 的会话改变而重新建立。

共同业务状态也不等于把所有信息集中到一个大上下文。企业可以统一商机的身份、正式状态及必要的交接记录，而个人草稿、客户机密材料和独立审批所需的证据仍按授权开放。不同角色看到的信息有时不一样，但应当能解释它们如何对应到同一个业务对象。

### 反馈应该沿责任和适用范围流转

如果审批者发现某类外联草案错误地将试点功能描述为正式上线，产品应将确认后的事实交给有权维护产品定义的系统或人员，并找出受到影响的草案。已经发送的内容需要保留原记录和补救事项，未发送的内容可以在授权范围内修改，拥有有效特殊授权的客户则需要区别处理。即使相同问题涉及多个 Agent，修改范围和行动授权也不应由 Agent 的身份决定。

需要保留的是共同事实、工作产物和实际状态之间的关联。缺少可信来源或完整依赖记录时，AI 可以协助寻找可能受影响的工作，但不能把候选结果直接当成完整的影响范围。

**企业里的 AI 可以分别服务不同的人，但不能让共同工作的正式状态分别存在于这些人的 Agent 会话中。** 这也是角色化协作与单纯为每个员工提供个人助手的区别。

## 四、从企业服务对象倒推 Agent 产品，应该怎样做？

如果需求只写着“做一个客户经理 Agent”，我们仍然不知道要交付什么，也很难判断它是否值得建设。此前[《半年之后，AI 办公从产品赛马走向体系竞争》](https://marktian-long.github.io/tools/blog/posts/ai-work-system-competition.html)提出，角色助手描述的是愿景，可交付任务才是产品建设和评测的基本单位。当多个任务逐渐成熟，才有条件将它们组合为服务角色的工作系统。

以试点销售场景为例，可以先明确谁对商机推进、资源安排、试点授权负责，并分别确定交付物；再追踪哪些任务依赖相同的客户信息、产品状态与业务规则，哪些需要独立权限或专业判断。此时才决定能否复用已有服务、需不需要独立执行 Agent，以及怎样将进度和必要决策呈现给用户。

有些工作适合由个人主要协作入口接住，例如销售每天准备会议、推进客户；有些需要多人同时观察一个共同项目或业务对象，例如试点方案的跨岗位协作；还有些工作应当作为组织级服务长期运行，例如产品发布状态监控和统一的权限校验。三种方式可以共存，不必争夺唯一入口，也不是所有服务都需要由自主 Agent 实现。

这种设计需要反事实检验。固定任务、模型能力、授权和质量要求，比较原有按 Agent 会话组织工作、按业务角色和共同任务组织工作两种方式，看员工是否少做跨系统和跨角色协调、是否更准确识别需要自己决定的事项、是否出现新的权限错误，以及任务能否更可靠地交付。若要进一步比较一个协调器与多个执行 Agent，则单独控制任务与资源条件，记录执行成本、冲突和验收质量。不能把入口访问量、调用次数或 Agent 数量当成业务收益。

一个值得对照的简单方案是：让一个通用 Agent 配合可靠的工具、权限与确定性流程，服务这些角色。如果它完成相同业务目标的总成本更低，就没有必要额外增加多个长期运行的 Agent。相反，存在显著并行收益、需要持续独立监控或专业隔离时，保留独立执行单元也可能更合适。现有产品案例支持这些机制的可行性，但尚缺少同一组工作、相同资源和授权下的端到端效果比较。比如把这套判断用于保险理赔：查保单、核对事故日期的能力可以由材料审核与赔付审批复用，但赔付批准不能仅凭材料齐全自动成立。如果两类任务需要独立否决或访问不同数据，就应保留相应边界；不必先给每一个岗位设计独立 Agent。

随着 AI 能力改善，用户有机会少操心任务如何分配、由哪个 Agent 完成。企业仍需要清楚谁承担什么责任、哪些工作共同推进、什么决定已经生效，以及何时可以改变业务状态。

**企业的组织责任决定 Agent 为谁工作，任务本身的性质决定 Agent 怎样工作。**

## 参考资料

### 企业实践与产品文档

- David Hirning，Microsoft Inside Track，[Driving seller adoption of Sales Agent through role-based change management at Microsoft](https://www.microsoft.com/insidetrack/blog/driving-seller-adoption-of-sales-agent-through-role-based-change-management-at-microsoft/)，2026-09-24。
- Microsoft Learn，[Welcome to Sales agent](https://learn.microsoft.com/en-us/microsoft-sales-copilot/introduction)。
- Microsoft Learn，[Analyze your sales performance using the Sales Research Agent](https://learn.microsoft.com/en-us/dynamics365/sales/use-sales-research-agent)。
- Microsoft Learn，[Gain insights with dashboards](https://learn.microsoft.com/en-us/dynamics365/sales/dashboards)。
- Microsoft Learn，[Copilot Studio agents and app registrations for sales agents](https://learn.microsoft.com/en-us/dynamics365/sales/ai-agents-apps)。
- Harrison Chase、Mihir Garimella、Anshul Gupta，[Goal Engineering: How to Design Goals](https://www.langchain.com/blog/goal-engineering)，2026-11-14。
- [Actively AI 官网](https://www.actively.ai/)。
- Cursor Docs，[Projects](https://cursor.com/docs/agent/projects)。
- Linear Docs，[Assign and delegate issues](https://linear.app/docs/assigning-issues)。

来源边界：上述材料以参与方实践披露与官方产品机制为主，能够说明设计变化及公开能力，不能替代独立的业务效果验证。全文销售试点商机为假设设计案例，不是对上述厂商联合部署或作者亲历的描述。

### 相关文章

- [从同义词表到业务语义层：企业 AI 如何减少对业务含义的猜测](https://marktian-long.github.io/tools/blog/posts/ontology-business-semantic-layer.html)
- [业务流程，如何变成 Agent 产品架构？](https://marktian-long.github.io/tools/blog/posts/agent-boundary.html)
- [半年之后，AI 办公从产品赛马走向体系竞争](https://marktian-long.github.io/tools/blog/posts/ai-work-system-competition.html)
