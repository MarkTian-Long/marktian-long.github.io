# Blog 研究待办与聚合候选

结构整理：2026-11-14；最后内容更新：2026-11-29。这里保存研究问题，不是已批准的文章排期；分类、标题、大纲和发布仍需走正式流程。研究决策与四种状态沿用 [Blog SOP](governance/blog-sop.md)，记录、责任与安全回写见 [待办维护规范](governance/blog-research-backlog-spec.md)，系列规划见 [series/](series/)。

**当前口径。** 仅使用“待补证 / 可进大纲 / 已转入 / 已归档”。待补证必须有会阻断当前核心论证的具体缺口；可进大纲表示限定范围内的事实、反证和历史增量已足够，不等于大纲已确认；已归档注明合并去向或关闭原因。2026-11-14 已取消“待研究”作为正常停留状态，原“待关键补证”改称“待补证”，原“已合并／已关闭”合为“已归档”；历史决策保留当时称谓与计数，改名不冒充新研究或刷新证据日期。

**选题启动排序（2026-11-08 维护说明）。** 以下总览按讨论与查找便利排列，**不是已经确认的写作排期**；下一篇按 [SOP 的动态编辑优先级](governance/blog-sop.md)比较认知增量、证据成熟度、作者用途、研究成本与时效窗口。创建时间仅触发积压复核，不加固定权重；近期新闻也不自动获得第一名。较早已经“可进大纲”的 BR-20261010-01（Agent 业务价值）、BR-20261009-01（多工作协同）与 BR-20261011-01（中美 AI 使用）需与新卡共同比较；BR-20260930-05（消费交易链）已于 2026-11-22 正式发布，不再作为待启动选题排序；净新增 GMV、真实交易成功率和单位经济仍是后续研究边界，不是文章发布阻塞。当前推荐仅作为本轮编辑判断，**不自动批准正文或大纲**。

**收到材料后的处理（SOP v53）。** 博客研究材料默认由 AI 在当前运行中核验、反向讨论、检查旧文并收敛到结果，不只收录后再等作者说“继续”。当前单题成熟后直接给大纲确认稿；批量推进只汇总成熟候选与明确阻塞，不擅自启动多篇正文。明确“只存档／先别研究”时例外；私人事实、必要授权、大纲与发布仍由作者掌握。已查且没有新信息的卡按具体条件重访，不无限重搜，也不产生无人触发时的后台巡检。详细规则只在 SOP 维护。

**覆盖与限制。** 2026-11-07 对全部 17 张既有研究卡进行状态复核。2026-11-14 的前几轮已完成九卡补证、四状态迁移，随后补金融 Agent 监管与订单边界、招聘论文可读全文、Unity 样例入口及 XDOF 反方研究摘要，将金融卡转为可进大纲。作者要求“GitHub 可以写入、全面更新推进”后，本轮以远端提交 `eda5ee262771736b45f1eb56cb197526d8cfbcdc` 为基线复核全部 22 个 ID，逐项检查 17 张活跃卡的当前结论和缺口：定向重验 OpenRouter 定价、DynaVis、Claude Meetings、Robinhood 协议与 FINRA、Arc 挑战、TypeSafe、Figma／Seedream、墨尔本大学调查方法、METR、Cursor、Shop／Businesses、Marketplace、Resend、Unity、XDOF 及招聘论文公开正文，并检索字节组织调整的原始依据。新增证据或有实质分析变化的内容写回原卡；未逐项重验全部历史来源，四张已发布卡及一张归档卡不重开。LabCompass 原始全文和一篇 Nature 页面本轮访问失败，已就近记录，不以检索摘要冒充实验方法审查。没有登录或部署产品、付费 API 调用、金融交易、用户实验、长期追踪或独立经营审计；未找到不等于不存在。

**2026-11-16 时效复核。** 按作者要求筛查全部 22 张卡及聚合／旧文后续材料，重点核对产品可用范围、价格、版本、未来日期与失效来源。实质修正集中在 Conductor 停运撤回、外部 ChatGPT 计划新增 Business、Deepnote 计量口径、Control Room 官方链接，并明确 FSD 验收段的历史时态；Factory 原公告现可读取。OpenRouter／Cloudflare／Vercel 费率、Wallet 与 Claude Meetings 开放条件、Claude Design 12/14 只读计划、GPT 退休日期、Unity 等候名单及论文版本未发现须推翻原卡的变化，未据此刷新所有卡的内容日期或升级状态。Arc 2026 结果未找到正式公告，赛事页仅返回加载页；字节手册正文为空，仅官方检索片段支持保留内测边界。LabCompass 等既有全文缺口仍未解决，未重新核验全部历史采访、财报、已发表页面及六款个人代理的所有套餐；无新账号、交易、性能或生产效果实测。

**保存事实与项目提醒。** 本轮仓库权限核验返回 `push=true`，并已成功使用 GitHub `update_file` 更新维护规范 v1.6。此前聊天中“连接没有写入操作、远端仍为 10／7”的说法与实际远端不符；远端在本轮开始时已是 11／6。以后先读取最新文件、发现写工具并核验实际提交，不能依据旧回复判断保存状态；细则在维护规范，不另建一份能力记忆文件。

**历史追溯。** 多轮内容合并为一份当前判断，稳定 ID、创建日期、主要来源、用户重点和反证继续保留。已发布主题的较长产品时间线、旧方案与历轮摘录可在[整理前的完整 Git 记录](https://github.com/MarkTian-Long/marktian-long.github.io/blob/ecf94b1d3ad4f0a892353759641430f2e189d887/tools/blog/research_backlog.md)追溯；它是不可变历史，不是另一份生效待办。

## 一、研究总览

24 个稳定 ID：**8 个可进大纲、6 个待补证、9 个已转入、1 个已归档（合并承接）**。尚未转入单篇工作流的研究事项为 14 个，已转入事项按各自实际阶段推进、审阅或收束（转入不等于已获正文授权）；这不等于已承诺写同等数量的文章。系列指针、聚合观察与旧文后续证据不重复计数。可进大纲的题目选定后直接交大纲，不再增加一轮研究启动许可；待补证只等待各卡写明的实质条件。

**可进大纲不等于停止核验。** 本轮不是给所有卡再设置一次研究关口：成熟题已形成可用论证和反例，必要的版本、条件与原文核对随大纲和写作执行。只有新证据推翻核心事实、必要机制或独立增量才回退；要把条件性分析升级为“已普遍提效／已获利／已形成终局”时，再补相应结果证据。六张待补证保留原问题，不靠删掉作者关心的商业结果来批量升状态。

| 研究问题 | 创建日期 | 状态／成文范围 | 本轮结果与下一触发 |
|---|---|---|---|
| [AI 正在加速，哪些未来判断值得重新审视？](#br-20261129-01) | 2026-11-29 | 已转入（正文审校后，隔离候选构建待完成） | 作者确认并授权正文；五章工作稿、两张 SVG 已入仓并复核；当前环境无法取得仓库 checkout，未完成正式候选构建及页面验收，未部署预览或发布 |
| [B2B 软件新产品的突破口与可持续优势从哪里来？](#br-20261128-01) | 2026-11-28 | 可进大纲（传统与 AI 软件共性、新产品相对胜算） | 11/29 补 Veeva 及法律产品对照，收敛四问；增补质检规则变更的公开对照，检验设计如何形成客户购买理由；范围与大纲待作者确认 |
| [Token 分发平台能否成为独立的价值捕获层？](#br-20261114-01) | 2026-11-14 | 可进大纲（独立价值成立条件，非已实现高利润） | Together AI 的已证数据泄露与 OpenAI Private Inference 少量客户测试构成信任机制正反对照；前者是事故，后者仍为 API Preview，硬件证明与责任合同待核 |
| [AI 时代，什么时候该用聊天，什么时候该保留其他界面？](#br-20261113-02) | 2026-11-13 | 已转入（图文预览审阅中） | 11/26 经作者同意将 Claude Artifacts「Install as app」纳入第六章，区分界面的生成与持续使用；保留联网、权限和长期效果边界；尚未正式发布 |
| [当 AI 成为会议参与者，Claude Meetings 会怎样改变会议产品？](#br-20261113-01) | 2026-11-13 | 可进大纲（会议成果与权限机制，效果待测） | 修正连接器权限：各成员自己的工具与授权，不是全员继承会议发起者权限；内外会议与成果可见性分别比较 |
| [金融 Agent 获得交易权后，谁来授权并承担错误责任？](#br-20261109-01) | 2026-11-09 | 可进大纲（美国案例的权限、订单与责任分层） | 新核 Citi 11 月第三方 AI Agent 条款 H 的用户风险分配与适用法律例外，并以 CFPB 的 EFTA／Regulation E 解释辨析合同免责边界；不预判具体损失责任 |
| [AI for Science 的生物学突破口，会是虚拟细胞驱动的实验闭环吗？](#br-20261108-01) | 2026-11-08 | 可进大纲（预测、实验设计与验收机制） | Google Mass Spec Skills 让轻量模型借专业质谱工具与库检索在已知分子识别任务接近前沿模型；只能作领域验证方法对照，不冒充虚拟细胞或未知分子已发现 |
| [软件调用智能时，模型与程序怎样分工？](#br-20261107-01) | 2026-11-07 | 可进大纲（接口、判断与代码决策边界） | 用“语义判断→确定规则→授权执行→实际结果”解释原命题；RegretBench／独立验收反证补充状态保护与结果核对，合法 JSON 不等于业务正确 |
| [Agent 工作负载如何改变 Git 与代码协作基础设施？](#br-20261103-03) | 2026-11-03 | 已转入（已发布，限定 Git／审查链路） | [正式文章](https://marktian-long.github.io/tools/blog/posts/agent-scale-git-infrastructure.html)；新增 Anthropic Rust 迁移生产行为对照、Aviator 审查规则提炼案例，仅作旧文后续证据，不启动同题正文 |
| [FSD 的训练经验能否迁移到 Optimus？](#br-20261103-01) | 2026-11-03 | 已转入（2026-11-09 发布） | [正式文章](posts/fsd-optimus.html)；机器人学习增益与竞争排名仍需新证据 |
| [字节 GenAI 调整后，营销价值流向哪里？](#br-20261103-02) | 2026-11-03 | 待补证（组织原因／经营结果） | 复核千川官方手册，生成、商家选择与自动投放不是同一机制；未取得团队调整原因的一手依据或同客户经营结果 |
| [界面与内容可以生成后，如何持续修改并保留控制？](#br-20261101-01) | 2026-11-01 | 可进大纲（持续编辑、专业工具与可执行表示） | Thariq `/human`、Ming 图层、SVG 可编辑对象与 Meshy 高低模区分持续控制和生产管线资产；Dock 为需求反证，多轮编辑／引擎交付效率未实测 |
| [AI 能造软件后，企业还应买什么 SaaS？](#br-20261016-01) | 2026-10-16 | 已转入（已发布） | AutoFix 的长期维护净收益待新实证；不另开重复文章 |
| [中美 AI 态度与实际使用，哪些比较成立？](#br-20261011-01) | 2026-10-11 | 可进大纲（同口径测量与解释边界） | 再核调查在 2024-11 至 2025-01 实施及一般 AI 定义；不能以本轮查阅日期改写为 2026 年全国渗透率 |
| [Agent 的业务价值，究竟应该怎么衡量？](#br-20261010-01) | 2026-10-10 | 已转入（已发布，2026-11-29） | [正式文章《Agent 上线后，怎样量出真实业务价值？》](posts/agent-business-value-measurement.html)，以完整交付、可比对照和扩围边际成本组织 |
| [机器人数据工厂是否形成可持续生意？](#br-20261010-02) | 2026-10-10 | 待补证（有效经验的经济性） | 新核 XDOF 持续评测服务及 YAM 本体限制；可解释运营服务如何收费，仍缺同交付成本—付款—增益与续约证据 |
| [AI 游戏创作后，平台与引擎价值往哪里走？](#br-20261010-03) | 2026-10-10 | 待补证（编辑、复玩与创作者回报） | 再核官网“样例可玩＋创作等候名单”；解除“无任何作品”的伪缺口，真实编辑、复玩和收益仍未取得 |
| [招聘怎样转化为持续的人才优势？](#br-20261009-02) | 2026-10-09 | 待补证（AI 企业机制—结果链） | 作者公开正文可读；实验均值与方差、零售到技术岗位的外推限制已核，仍缺原 AI 企业案例，不重复追查全文入口 |
| [多 Agent 同时工作，产品该围绕什么组织工作？](#br-20261009-01) | 2026-10-09 | 已转入（正文逻辑审校完成；视觉/回顾图试点待实施） | 3 张正文图 Prompt 已有，新增独立回顾图 Prompt；页头入口及资产契约待实现，预览新版部署/线上核验待完成，未正式发布 |
| [软件市场带来什么采购增量？](#br-20260930-01) | 2026-09-30 | 待补证（真实采购增量） | 再核正式条款和 FAQ；认定承诺额不等于新增需求。解除条件是同客户原预算、实际付款及续约，不是新增伙伴名单 |
| [第三方能力如何被 Agent 发现、持续复用并形成收益？](#br-20260930-02) | 2026-09-30 | 待补证（商业渠道归因） | 支付宝 SkillPay 已有官方买断明文交付、周期付费云端使用及用户确认后结算的具体机制；与 MCP 能力交付分开，缺独立成交、真实复用、续购与渠道净收益 |
| [Agent 操作后的泛产品设计价值](#br-20260930-03) | 2026-09-30 | 已归档（合并承接） | 去向：工作组织、持续编辑两卡及软件操作者文章；保留原 ID，不再独立排队 |
| [长期委托能否有用且可持续？](#br-20260930-04) | 2026-09-30 | 已转入（已发布） | 反方论证已归位；自然事务周期净收益、留存与收入待新证据，不重写正文 |
| [消费入口、交易与履约价值怎样分工？](#br-20260930-05) | 2026-09-30 | 已转入（已发布，2026-11-22） | [正式文章《当 AI 开始替用户付款，谁真正拥有交易？》](https://marktian-long.github.io/tools/blog/posts/agentic-commerce-transaction-control.html)；净新增交易、跨商家真实成功率与单位经济仍待证，不把发布等同于商业价值已兑现 |

**已发布文章与在途系列，不重复新建卡。** 产业史系列 02《[技术最领先的人，为什么不一定拿走最大的价值？](https://marktian-long.github.io/tools/blog/posts/ai-innovation-value-capture.html)》已于 2026-11-08 正式发布，正式 Markdown 在 [`docs/blog/ai-innovation-value-capture.md`](../../docs/blog/ai-innovation-value-capture.md)；不再把旧 Brief 的“优先启动候选”或已失效 draft 路径当成当前状态。系列 03／04／05 的本轮证据见[系列分支补证](#series-evidence-20261107)，规划归属仍在原 Brief。多模态—视频—世界模型系列已结项，不自动补第六篇。

已发布主题的后续证据：[记忆与 Harness 优化：Dreaming、Harness²、AGL-SKILL／Amazon、RegretBench](#blog-memory-dreaming-20261107)；[AI 编程采用与招聘结构：Raymond／Dillon 研究](#blog-ai-coding-labor-20261126)；[企业模型 API 数据安全：Together AI 已证泄露事件](#blog-api-data-security-together-20261122)；[企业 Agent 治理：Control Room、持久化 Agent、供应链与后台访问、AISI／DecepEval](#blog-control-room-20261110)；[Skills 治理：Databricks Genie One](#blog-skill-governance-20261116)；[硬件验证与生产设计后续：BTTF、OpenAI × AMD](#blog-hardware-eda-20261116)。教育效果的反证归[产业史系列 04](#series-evidence-20261107)，不另立卡。

**11/07 三篇来稿归位。** AI 写作与 AGI／研究选择两篇进入[系列 04 的材料](#series-evidence-20261107)；Persom 进入[既有 Memory／Harness 后续证据](#blog-memory-dreaming-20261107)，并由持续委托和成功任务指标两卡交叉引用。不增加独立 BR 卡，不把来源观点改成作者立场，不改变文章排期。正文依据为用户上传的完整 PDF；原文链接按用户提供的对应关系保留，本轮微信原站读取受限，不将 PDF 阅读说成在线全文核验。

## 二、当前研究卡

<a id="br-20261129-01"></a>

### BR-20261129-01｜AI 正在加速，哪些未来判断值得重新审视？

**创建：2026-11-29｜内容更新：2026-11-29｜状态：已转入（单篇《AI 正在加速，哪些未来判断值得重新审视？》；五章结构与写作前认知反馈获确认，作者授权正文并要求充分保留股东信论证；唯一工作稿、两张自制图已入仓，已执行正文审校及结构复核；隔离候选构建与页面验收受环境阻塞，未部署预览、未正式发布）。**

**原始触发与独立起点（2026-11-29）。** 作者提供腾讯科技晓静／徐青阳《爆仓的“AI股神”写了一封167页的长信：信仰不变，向天再借一年》（2026-11-29，上传 16 页报道 PDF，非 167 页原信），询问与历史文章关联、是否独立待办、2024 预测实现度及启动时点。早期 AI 提出的候选是企业难复制资产，后收敛为研发加速度向产业化传导；该大纲曾获作者回复“ok”，但在独立写作前反馈环节作者明确校正真实用途：“我想知道的是他过往的预测的可信度，依次来推断新预测的可信度，以及从中能学到哪些新东西”。因此重新打开主线，原产业传导研究保留为检验经济预测的机制和反证，不再充当统领问题，不把旧批准扩大为新范围授权。作者进一步明确：“不用每章节都是他，他是一个重要的引子但不是quanbu”（即不是全部）。保留历史预测可信度→新预测可信度→学习增量的真实用途，但纠正人物主导结构：其历史回测集中于首章，新预测作为待验证命题与结尾校准对象，中间章节由独立证据和机制组织。作者随后回复“我觉得可以，也不一定限定于未来2年”。按上下文记录为认可上一轮五章结构和独立研究定位、取消全文固定时间限定；各项预测仍保留原日期与验证期限，不扩大到未来社会全景，也不视为正文授权。作者未表达相信/否定某项预测的立场；下列可信度为本项目候选分析。

**核心问题与当前判断（本轮收敛，非作者确认结论）。** 先按原文日期、定义、预测性质（定点/条件情景/趋势外推）、到期与可观察结果核对 2024 年预测，再比较当时公开基线及事后独立复盘，辨认预测者在哪类问题上提供增量信号，而非用命中项、基金收益或身份给整个人打统一分数。候选结论：他对已形成的技术投入曲线、Agent 形态、研发正反馈和资本动员规模的判断有较强现实支持；对精确时间、从能力到收入的映射、竞争优势归属的推演尚不具同等可信度。2024 年预测多共享同一趋势假设，命中并非独立样本；算力增长是预测前已有研究，不等于证明他独有预见；关键 AGI、超智能、政府项目预测未到期限，其他未取得原始历史信件不可计入完整个人履历。对 2026 年的新预测按共享机制和新假设分项更新置信：继续研究加速可认真对待，3 倍具体速率/95% 完全自主须另证；HPMA 组织用量可讨论，万亿收入与资产消亡是额外需求、价格、替代与竞争假设。既不能因 2024 部分命中相信全部新预测，也不能因基金亏损否定技术预测。旧研究中的三类时滞（技术经济可行、组织采用/兑现、统计测量）及 AI 同时改变下游配套条件的竞争解释，用于检验商业外推，不再独立占多章。正文以技术进步速率、持续并行的数字产能、稀缺性及企业适应三项实质问题推进；每项由独立数据、真实案例和竞争解释承担，不按个人报告章节分配材料。最终综合有现实支持的方向、可行但未证的规模/时间及高影响情景，不限制在未来两年；2027、2028 等仍是相关具体预测的验证节点，不能变成无限延期的模糊预测。

<details>
<summary>关键证据、原始口径与反证（本轮核验 2026-11-29）</summary>

**触发材料及原始锚点。** 据用户上传腾讯科技报道（2026-11-29）第 3—6 页，Situational Awareness LP 投资者信（据报道 2026-11-24）区分算法层研发正反馈与未来可能的物理层加速（AI 芯片设计、机器人建设等）。第 5 页图用 2024 年能力进步作年度标尺，给出 2027 年情景的第 20／50／80 百分位约 1.8／3.0／6.2 年；并非实测、也不是 GDP 年数。第 6 页研发自动化图的 AL5（完全自动化）曲线明确是外推假设，非已有 AL5 任务数据拟合；预测 2027 年 11 月 95% 任务完全自动化不能当作当前事实。报道同时转述代码可能增 50 倍、实验仅约 2 倍的资源约束。第 8—9 页提出 HPMA（持续数日或数周的多 Agent 组织）及 5 万个高强度使用者每年各 2000 万美元的万亿美元年化收入情景；第 9 页支出图为基金自身过去 30 天的支出折年，截至 11/18 约 1800 万美元，不是某单个人年账单或实际年度收入。第 13—14 页关于旧企业知识、人才和 IP 优势消失、算力定价及物理资产稀缺的推断依赖超智能与供需假设。第 14—15 页基金第三季度亏损 65% 及风控重建提示投资路径与技术终局不能混为一谈，不能以亏损否定技术预测或以技术预测证明投资正确。[WSJ 11/25 报道](https://www.wsj.com/finance/investing/aschenbrenners-situational-awareness-tells-investors-it-lost-65-in-third-quarter-de8e9797)与[FourWeekMBA 11/28 逐项核查](https://fourweekmba.com/ai-aschenbrenners-q3-letter-every-major-claim-checked/)支持信件和主要预测的报道层事实；后者说明原件标为保密。本轮未取得公开可引用的完整信件，不把多篇同源报道当成独立验证，不将 2027／2028 情景当作既成事实。

**完整原件追查与 2024—2026 对照（作者 11/29 要求进一步寻找 167 页全文）。** 确认原件识别为 Situational Awareness LP, Letter 5: Q3 2026，2026-11-24；公开转贴的文件名 letter5salp.pdf。Google Drive 分享页返回 404、常规下载入口不可读取；索引指向 salp5.vercel.app 的第三方镜像亦未能访问。[ZeroHedge 11/28 报道](https://www.zerohedge.com/markets/after-losing-65-leopold-aschenbrenner-pens-167-page-letter-predicting-worthless-nvidia)明确称完整信件供 Pro 订阅者查看，链接到 [MarketDesk](https://marketdesk.ai/) 登录页面；未登录、未订阅、未取得原件。第三轮再按精确文件名、信件日期与标题、公开镜像索引及原始链接追查；Drive 分享页仍返回 404，Vercel 镜像未能访问，Adam Brock 链接索引提及文件但未取得可读取正文，Pro 入口仍需订阅登录（未获得付费或账号操作授权）。[Sulat 的阅信说明](https://news.sulat.com/2026/11/28/situational-awareness-letter/)称原件标记保密且转发受限。当前无可直接核验且有明确传播许可的完整原件；未绕过权限，未复制未授权文件。以作者公开授权版本、基金许可或作者提供有权使用的副本为重访条件，不重复无增量搜索。不能将此次检索写成亲自审阅 167 页；未把未授权副本写入公开仓库。可直接核对作者公开的 [2024-06《Situational Awareness》第二篇](https://situational-awareness.ai/from-agi-to-superintelligence/)：早在 2024 年便提出自动化 AI 研发可能压缩十年算法进步，同时明列实验算力、人与 AI 互补及剩余难自动化任务、算法上限和创新难度上升等限制。故 2026 年新增价值是实证信号、速度估计与商业化推演，而非首次提出 RSI 或发现这些瓶颈；两版能力标尺不同，不直接比较预测倍数。

**全文审阅者的页码级反证（2026-11-28；本项目未取得原信，页码均转引）。** [Refine 技术审阅](https://www.refine.ink/blog/situational-awareness-lp-q3-2026-letter)为 AI 审阅产品团队自述案例，报告 19 个选出的争议点，不等于独立学术同行评审。最相关：p.17 Fig.5 的 AL5 假设曲线在 AL4 外推基础上平移，不能作为未来完全自动化时间的实测证据；pp.28–30 Figs.15–16 的 1.8–6.2 年为第 20–80 百分位、仍有 40% 模型结果在区间外，核心不确定性为实验算力与额外 AI 劳动的替代关系，审阅者指出未见参数敏感性；pp.41–43 Figs.23–24 用无滞后与约半年采用滞后曲线分别将 3x 技术进步映射为约 6.3T 与 2T 美元收入（基金最终预测另有折减），说明滞后假设对经济预测有决定性影响，而非确定的技术—收入关系。p.45／48 将实验室内部按外部标价折算的用量类比客户预算，不能证明支付意愿；pp.112–118 的企业淘汰推断忽略在位企业也可以购买智能、重配资产并创造新业务的竞争解释，低估值也可能反映资产寿命缩短而非市场不看好 AI。以上是第三方报告的批评和定位，未逐页独立核验。另见 [Sulat 11/28 来源逐项复核](https://news.sulat.com/2026/11/28/situational-awareness-letter/) 与 [Whale Analyzer 11/28–29 分段摘要](https://whaleanalyzer.com/academy/situational-awareness-letter-5-q3-2026)。两篇阅信材料同源，不当作独立原始证据；后者本轮可读检索内容，原网页打开受限。对书中关于 2028 年物理加速、机器人经济性的预测继续保留真实部署、设备成本、可靠性与需求的限制，不将仿真结果当成工业交付。

**本轮直接核验原始数据并校准反证。** [Anthropic SEC S-1/A](https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/anthropicpbc-sx1ax1.htm) Operating Efficiency（印刷 p.138–139）及正文 p.188–189，明确披露 2026 Q3 人均日均贡献代码量较 2024 全年日均 >45x；因此不接受 Refine 将 45x 一概判为仅基金估计的说法（信内图表标签及计量单位仍待原件核对）。这里是代码量，非工程生产率或有效实验数。财务表及调整后经营利润对账（p.159）：2026 前九个月 GAAP 营业亏损 12.60 亿美元，调整后经营利润 40.81 亿美元（12%）；GAAP 净亏损 1040.39 亿美元，包含 943.24 亿美元可转债、衍生负债及 SAFE 的公允价值变化。不能直接由算力贡献利润推出公司整体利润。OpenAI 11/18 官方报告 Research experiments 明确截至 10/18 四周每活跃实验者记录的实验数为 2025 基线的 1.68x；Research ideas 段显示重要方向在部分任务仍主要由人提出，模型逐渐协作改进。METR 原页明示大量关键依据被 Anthropic 脱敏删节，证据无法充分公开复现；其约 2x 的判断与统计估计须保留不确定性。[2027 预测复核清单](https://fourweekmba.com/ai-aschenbrenners-2027-predictions-a-scorecard-well-track/)可作将来的外部预测回测参考，未创建后台追踪。前次 NBER w35275 原网页直接访问返回 403；本次通过 DOI 索引获得 9 月修订全文，见下文更新的研究方法与证据边界。

**研发加速的一手与独立对照。** [METR, Independent Assessment of AI R&D Acceleration at Anthropic in October 2026](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/)（11/05，基于受限访问内部数据的独立评估）：自 2025 年 10 月以来 AECI 基准增长速率约 1.9 倍（95% CI 1.5–2.8），对 2026 年 10 月加速度归因于 AI 的约 80% 是高不确定性的主观估计，不是严格识别的因果份额；主要仍是 AI 辅助而非完全自主。其未观察到未来十二个月明显资源瓶颈，并不证明瓶颈永远不存在。[Anthropic R&D Automation Index](https://www.anthropic.com/institute/measuring-pace-of-ai-development) 官方口径，截至 2026 年 8 月 AL4（AI 主导、人监督）约 26%，AL3+ 超 90%，已测任务无 AL5；固定任务篮子与模型评级有局限，不直接度量新任务或完整 RSI。[OpenAI, Research acceleration: The jagged frontier](https://openai.com/index/research-acceleration-jagged-frontier/)（11/18，内部测量）：3—10 月 2–4 小时研究任务无人干预成功率 23%→46%，4–8 小时 13%→35%；任务类型和选择变化使比较非固定基准，研究方向和质量仍需人，不能把 Agent 运行时间倍数当成研发进步倍数。与旧 RSI 文章的自治判断权区分相容，尚不构成已实现完整 RSI 的反证。

**从产出到结果的反证与互补创新（第三轮取得关键全文）。** [Demirer、Musolff、Yang, Writing Code vs. Shipping Code，2026-09 修订](https://doi.org/10.3386/w35275)（[作者主页](https://lmusolff.com/)列为 QJE revise and resubmit，非已正式发表；通过 DOI 索引获得 134 页文本，直连 PDF 仍 403）。§5.1–5.2、§6.2–6.3 / Fig.5、8–9：逾 50 万开发者，匹配观察性采用事件研究，使用提前一年同期控制和前 11 周历史匹配、趋势/安慰剂检查；非随机试验，工具采用与开发活动有内生性风险。三代工具累计估计 commits +240%、项目 +80%、releases +30%；四个软件市场新应用增而总使用量未增。不同结果和样本不能作为逐项目漏斗或转化率。0.23 为对早期代码生成冲击拟合的 CES 替代弹性校准，非通用 AI/人力实测参数。新一代同步/异步 Agent 对后段产出的增幅高于仅由代码冲击外推的模型预测，支持直接改善后段瓶颈这一竞争解释；亦有试验性/未完成活动，不能假定所有流程已重组。与 [Bonney 等 CES-26-25](https://www.census.gov/library/working-papers/2026/adrm/CES-WP-26-25.html)摘要（2025-11 至 2026-01，18% 企业使用 AI、就业加权 32%、57% 采用者不超过三类职能）及 [Anthropic 内部就业报告](https://www.anthropic.com/research/employment-at-anthropic)（10/16）合用，明确数字仅各自口径，内部观察非行业因果。

**经济史理论与最强竞争解释（本轮已由摘要升级为关键全文核验）。** [Cockburn、Henderson、Stern, The Impact of Artificial Intelligence on Innovation，2019 发表章节](https://www.nber.org/system/files/chapters/c14006/c14006.pdf) §4.1/4.2 提出 AI 可作通用发明方法，并讨论早期机器学习药物筛选，不把早期筛选当作商业药物成功；2018 年已有工作论文，概念并非 2026 年新创。[Brynjolfsson、Rock、Syverson, The Productivity J-Curve，2018-09 工作论文全文](https://bfi.uchicago.edu/wp-content/uploads/BFI-WP-2019-33.pdf) pp.2–6 说明未计入的无形资本投入使早期测得 TFP 偏低、后期资产服务或使测得增速偏高；[2021 正式发表版](https://doi.org/10.1257/mac.20180386)核摘要，正式 PDF 访问受限，不混用两个版本的精确估计。区分真实互补投资/采用滞后和统计测量滞后，不赋予 AI 固定 J 曲线长度。[Bloom 等，AER 2020 正式论文](https://jenni.uchicago.edu/econ341/readings/Bloom_Jones_VanReenen_etal_2020_AER_v110_n4.pdf) §III/Table 1，维持 Moore 定律的研究生产率 1971–2014 估计下降约 18 倍，保守替代口径约 8 倍；研究投入为以高技能工资平减的研发支出，不能当简单人数变化。EDA 形成正反馈并不保证研究效率永久提高。

**2024 预测回测与传导机制收敛（2026-11-29；核验作者公开 HTML 原文及下列来源；非 167 页信件全文）。** [2024 年导言](https://situational-awareness.ai/)、[I. Counting the OOMs](https://situational-awareness.ai/from-gpt-4-to-agi/)、[II. Intelligence Explosion](https://situational-awareness.ai/from-agi-to-superintelligence/)、[IIIa. Trillion-Dollar Cluster](https://situational-awareness.ai/racing-to-the-trillion-dollar-cluster/)。原文 2027 年 AGI 是高度可能的判断，操作性表述是能承担 AI 研究员／工程师工作；训练算力、算法效率分别假设约 0.5 OOM/年，并考虑长上下文入职、推理时计算、长期任务与 Agent 的能力释放；条件性设想是 AGI 大规模自动化研发后可把 5+ OOM（约十年算法进步）压至一年以内。集群粗估表（2026 年约 100 万 H100e、数百亿美元、1 GW；2028 年约千万 H100e；2030 年约亿 H100e、万亿美元、100 GW），不是已经承诺的工程合同。导言预测 2025/26 超过许多大学毕业生、十年结束前超智能，国家项目及电力扩张另有条件。

| 2024 预测／假设 | 截至 2026-11-29 的证据与评价 |
|---|---|
| 训练算力约 0.5 OOM/年 | [Epoch AI Trends（11/05 更新）](https://epoch.ai/trends) 前沿 LLM 自 2020 年长期训练计算量趋势约 5x/年（0.7 OOM/年，90% CI 0.6–0.8）；支持趋势而非 2024–26 独立预测期精确回测。其最大已知数据中心约 150 万 H100e，不能等同已证单一同步训练集群、实际电力或投入。 |
| 算法效率与 unhobbling | [Epoch 2024 预训练算法效率研究](https://epoch.ai/publications/algorithmic-progress-in-language-models) 是预测前证据，不算事后验证；[2026 软件进步分析](https://epoch.ai/gradient-updates/the-least-understood-driver-of-ai-progress) 强调估计高度不确定；[2026-04-16 能力趋势](https://epoch.ai/publications/have-ai-capabilities-accelerated) 四种指标中三种有较强加速证据，研究者关联到推理模型；结合实验室 Agent 真实使用，unhobbling 得较强支持，算法效率精确倍数仍未充分核验。 |
| 2025/26 知识工作超过许多大学毕业生／2027 AI 研究员 | [Epoch 11/17 真实任务评估](https://epoch.ai/publications/how-good-are-fable-5-2-and-gpt-6-2-astra-at-real-work) 六模型在所选内部工作均未达到员工完整发表标准；Fable 5.2 和 Opus 5.5 在数据中心分析达到外部承包者水平，通常仍须复核；GPT-6.2 Astra 平均 65%，同 ECI 前沿不等于开放工作能力。结合 OpenAI 11/18 研究任务 2–4 小时 46% 自主成功率和 METR 11/05 1.9x，说明部分知识工作及研发自加速有实证，非通用大学毕业生工作替代率；2027 完整研究员、AGI 及智能爆炸未到期限且未兑现。 |
| 开源更难与前沿竞争 | 原文 I 的 data wall 段只预测开源更难竞争、各实验室路线分化，不是明确断言开源消失。[Epoch 2026-05-29](https://epoch.ai/data-insights/open-closed-eci-gap) 从 2026 年 1 月至研究时点，最佳开放权重模型平均落后约 4 个月、8 ECI 点；挑战永久/巨大鸿沟解读，不足以宣判原措辞完全错误或证明开闭等价。 |
| 算力与电力资本动员 | [IEA 2026-04-16](https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions) 全球数据中心用电 2025 增 17%，五家大型科技公司全年 capex >4000 亿美元；2026 再增 75% 是当时预计，不是全年实际，也非全部 AI capex。支持方向；本轮已对 2026 数据中心规模、原始投资表和收入目标作量级及口径回测，见下表；单次同步训练、实际项目支出、全年全球投资和同口径收入仍需相应披露。 |
| 国家级 AI 计划 | [美国 DOE Genesis Mission 一周年（11/24）](https://www.energy.gov/undersecretaryforscience/genesis-mission/genesis-mission-one-year) 国家科研平台、多实验室、企业合作与计算资源共享已推进；不是国家接管或独占 AGI 开发的证明。十年末超级智能、美国发电量增长数十个百分点等仍待原预测期。 |

不设置无定义的准确率或百分比；分别判断方向、机制、量级/时间和结果。开放权重竞争、现实研究质量及物理投入是反向校准，而非只挑命中的预测。

**集群、投资与收入的同口径量级回测（11/29，第三轮）。** [2024 年原文 IIIa](https://situational-awareness.ai/racing-to-the-trillion-dollar-cluster/)区分单集群、产业年度投入和产品收入。单集群预测表：2026 年约 100 万 H100e、数百亿美元、1 GW；2028 年约 1000 万 H100e、数千亿美元、10 GW；2030 年约 1 亿 H100e、万亿美元、100 GW。全球年度投资另为 2024 年约 1500 亿美元（1000–2000 亿估计）、2026 年 5000 亿、2028 年 2 万亿、2030 年 8 万亿，2027 年或过万亿；二者不可混用。

| 原预测 | 回测与边界 |
|---|---|
| 2026 最大集群约百万 H100e、1 GW、数百亿美元 | [Epoch AI 数据中心数据库，11/27](https://epoch.ai/data/ai-data-centers?tab=power)：[Colossus 2](https://epoch.ai/data/ai-data-centers/directory/colossus-2) 约 147.5 万 H100e、1,246 MW IT、估算成本 472 亿美元；[Stargate Abilene](https://epoch.ai/data/ai-data-centers/directory/openai-stargate-abilene) 约 101.9 万 H100e、824 MW IT、估算 312 亿美元。数量级支持；设施汇总不证明同一同步训练集群；IT 功率不是全设施用电，模型估算成本非审计资本开支。数据库 98 站点、合计约 1610 万 H100e/15.4 GW IT，估计覆盖约 44%，不能当全球当年芯片出货或美国电力占比。 |
| OpenAI 2024 年末至 2025 年初约 100 亿美元年化收入 | [Reuters 2025-06-09](https://www.reuters.com/business/media-telecom/openais-annualized-revenue-hits-10-billion-up-55-billion-december-2024-2025-06-09/)：2024-12 约 55 亿，2025-06 达 100 亿；方向与量级支持，时间晚于原预测。 |
| 2026 年前后 Google 或 Microsoft AI 产品年化收入约 1000 亿美元 | [Alphabet 2026 Q3 电话会](https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/) Google Cloud 季度总收入 307 亿美元，年初至今 AI 收入数百亿美元；季度云收入不能简单年化成 AI 产品 ARR。CFO 同时披露季度 capex 514 亿、全年指引 1950–2050 亿；搜索 AI Mode 变现率仍较低，查询增加不等于收入同步。 [Microsoft 10-Q](https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/msft-20260930.htm)及[业绩会](https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1) Azure/Cloud 含广泛非 AI 业务，未取得独立且同范围 AI 产品 ARR。商业增长支持，1000 亿目标未验证；不能以云总收入宣称命中。 |
| 2026 全球年度 AI 投资约 5000 亿，2027 或过万亿 | [IEA Powering Artificial Intelligence 摘要](https://www.iea.org/reports/powering-artificial-intelligence/executive-summary)预计 2026 大型云与数据中心运营商 capex 超 7000 亿美元、主要为数据中心；覆盖非 AI 支出且为全年预测，不等于全球 AI 年度实际投资。资本动员数量级支持，原口径未闭合；2027 及以后预测尚未到期。 |

[Reuters 2026-10-08](https://www.reuters.com/business/openais-annualized-revenue-20-billion-less-than-previously-signaled-ft-reports-2026-10-08/)转述 OpenAI 年化收入约 500 亿而此前约 700 亿，与云伙伴销售计入方法相关；非审计数字，不将差额写成经营下降。2026 完整年度披露、AI 产品独立收入、实际集群运行和支出是量级复核的具体重访条件。

**历史对照（第三轮关键正文复核）。** [Computer History Museum, 1966 EDA milestone](https://www.computerhistory.org/siliconengine/computer-aided-design-tools-developed-for-ics/)记录集成电路支撑的计算机用于电路检查、仿真、布局与掩膜生成，证明技术生产工具反哺技术的先例，不能推出历史 RSI 倍数。[Fiszbein 等，NBER w28076，2024-04 修订全文](https://www.nber.org/system/files/working_papers/w28076/w28076.pdf)已读关键方法与结果：1890–1940 美国县—行业数据，以距水力发电设施约 70 km 和电气化前行业能耗强度的交互识别，含县/行业时间固定效应；至 1920 年，高相对低能耗强度行业（P75/P25）在近水电县相对远水电县的生产率增长差约 10%，非全行业平均增长率。结果支持低成本供电条件下较早的局部收益及资本/组织响应，与全国层面滞后并存，不等于每厂采用即获益或完全无组织滞后。未独立复现识别。 [Goldfarb 2005](https://doi.org/10.1093/icc/dth068)城市交通、印刷和造纸电动机摘要与[Damron 2025](https://doi.org/10.1016/j.eeh.2025.101654)北卡工厂摘要作补充，前者 OUP 全文仍受限，后者融资约束证据仅提示性，均不承重。历史结果支持按应用经济可行性及互补投入识别差异，而非套用固定宏观等待期。

**跨环节传导机制（第三轮）。** [Epoch AI, The Plunging Price of Thought, 2026-09-22](https://epoch.ai/publications/the-plunging-price-of-thought)重核正文：五个评测中同表现最低价格平均每季度降 47%（约每年 13 倍），刚达到前沿表现降价更快；仅为所选评测/价格，不等于业务总成本。Demirer 等 w35275 全文方法和直接多层干预证据见上。 [Babina 等 NBER w35684，2026-08 全文](https://www.nber.org/system/files/working_papers/w35684/w35684.pdf)核引言与工具变量方法：2018–24 美国上市公司，以 AI 技能就业占比变化代理企业 AI 投资，1 个标准差的增幅与六年人均销售增长 +6.2 个百分点、收入 TFP 增长 +7.5 个百分点相关；2010–18 未见该关联。工具变量用 2010 年前企业来自 AI 相关大学的 STEM 招聘结构，因果解释仍依赖排除限制，不能当 2026 生成式 AI 单独效果或宏观估计。组织资本是累积存量，AI 可提高知识记录/形成流量，仍需实际学习和经验。 [Bick 等 w32966](https://www.nber.org/papers/w32966)（2025-02 修订摘要：2024 年末美国 18–64 岁近四成使用 GenAI，发布以来总体采用快于 PC/互联网，工作采用约与 PC 同速）、[Bonney 等 w35141](https://www.nber.org/papers/w35141)和[Bick 等 w35677](https://www.nber.org/papers/w35677)只作背景/异质性，不拼分母时间与定义。六项核心已取得全文版本并核关键段落（Fiszbein、Demirer、Babina、Cockburn、Bloom、J-Curve 早期版本）；未逐页审计全部图表、复算或取得所有作者底层数据，部分 PDF 截图访问失败。最终 J-Curve 版、Goldfarb 等辅助论文全文未取得，不依赖它们独有的细节。

**作者用途纠偏后的预测可信度校准（本轮重新核验 2026-11-29）。** 直接重开 [2024 导言](https://situational-awareness.ai/)、[I. Counting the OOMs](https://situational-awareness.ai/from-gpt-4-to-agi/)、[II. Intelligence Explosion](https://situational-awareness.ai/from-agi-to-superintelligence/)、[IIIa. Trillion-Dollar Cluster](https://situational-awareness.ai/racing-to-the-trillion-dollar-cluster/)及[同年 Dwarkesh 访谈](https://www.dwarkesh.com/p/leopold-aschenbrenner)。原文导言预测 2025/26 超过许多大学毕业生，I 用“strikingly plausible”限定 2027 AI 研究员/工程师级能力，且承认数据墙、unhobbling 和 scaling 可能失败；II 已有 AGI 后一年以内压缩约十年算法进步的条件情景，故 2026 所述 2028 超智能并非全新或简单提前两年；真正新增是量化中间进度、商业化和竞争外推。IIIa 的 100 亿美元 ARR 为延续半年翻倍的条件预测、1000 亿为粗略外推，集群表是数量级计算，不给主观概率。预测前的[Sevilla 等 2022 算力研究](https://epoch.ai/publications/compute-trends)已报告深度学习训练计算量约 5–6 个月翻倍，故 2024 0.5 OOM/年不是首次发现 scaling；增量在将已有趋势与算法、unhobbling、资本和研究反馈联成有时间节点的论证。同代参考：[Grace 等 2024-01 研究者调查](https://arxiv.org/abs/2401.02843)2,778 名研究者；总体对无需帮助的机器在每项任务胜过人类给出 2027 年 10%、2047 年 50%（定义强于 AI 研究员，不能直接比较概率）；2024 Axios 报道将其 AGI 观点描述为行业少数立场。不能因事后共识提前就视为到期兑现。

**事后第三方交叉核查（本轮读公开页面）。** [Nathan Delisle, LessWrong 2025-06-23](https://www.lesswrong.com/posts/EGGruXRxGQx6RQt8x)一周年数量审计认为投入曲线整体接近，但部分 OpenAI/Anthropic 模型训练算力低于外推约 0.3–0.5 OOM、Grok 3 超出约 0.38 OOM、收入滞后数月；部分模型算力估计低精度，不算完全独立因果检验。[Jamie Harris 2026-03-29](https://forum.effectivealtruism.org/posts/RuwF8FCfpsLeZRgur/how-did-leopold-do-evaluating-situational-awareness-s)披露分析由 Claude 主做、Gemini 两轮反证，不将其视为独立原始数据或学术审计。[AGI Scorecard 2026-06-10 两年回测](https://www.agiscorecard.com/two-year-scorecard)以自身分组给 8 项中 3 在轨、1 错、2 开放、2 过早，且主动不把收入与定性飞跃计为命中；其开源措辞强于原文，严格说是对持久/巨大护城河解释的挑战。[另一 64 条拆分账本](https://github.com/aznikline/situational-awareness-tracker)本轮仅见 README 索引，未取得 ledger 全文，不采用其命中率。第三方分组不同、共享数据且不少未到期，不能相加或据此给个人准确率；本轮检索未取得 2024 之外历年可完整评分的历史预测集、基金前四封信。后续发现更早明确预测要纳入而非只挑赢项。

**关键交叉验证和新预测条件表（本轮判断，非预测概率）。** 重新核 [Epoch 11/27 数据中心及 11/23 Colossus 2](https://epoch.ai/data/ai-data-centers/directory/colossus-2) 1.475m H100e/1,246 MW IT/$47.2B 估算，支持 2024 量级但非单一同步集群；[Epoch 11/05 trends](https://epoch.ai/trends)长期训练趋势 0.7 OOM/年并非 2024–26 独立样本。[Reuters 2025-06-09](https://www.reuters.com/business/media-telecom/openais-annualized-revenue-hits-10-billion-up-55-billion-december-2024-2025-06-09/)确认 OpenAI 2024-12 55 亿、2025-06 100 亿美元年化收入，较原粗估晚；[Alphabet Q3 2026](https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/) 307 亿云收入混有 AI 和 core GCP 等，不能证明单公司 AI 产品年化 1000 亿。[Epoch 开放权重差距](https://epoch.ai/data-insights/open-closed-eci-gap)2026-01–05 平均四个月、严格判法六个月，公榜/非公开模型限制；不能断言开源已超过全部闭源。 [Epoch 真实工作 11/17](https://epoch.ai/publications/how-good-are-fable-5-2-and-gpt-6-2-astra-at-real-work)六模型无任务达到员工直接发表标准，两个 Claude 达数据中心分析承包者水平，小样本一次运行且需复核。防止用公榜成绩替代完整岗位。

| 2026 新信主张（媒体/阅信者转述，非本项目原件核验） | 相对可信度与待证条件 |
|---|---|
| 2027 年出现 3 个 2024 等效年技术进步（中位，P20–P80 1.8–6.2） | 加速方向较强、具体倍数中等/高不确定。 [METR 11/05](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/) AECI 1.9x（95% CI 1.5–2.8、稳健分析 1.1–2.9），并称 AI 辅助可能是重要贡献；基准与 2024 等效年不同、部分关键证据删节，不能将 1.9x 直接变成 2027 3x。 [Refine](https://www.refine.ink/blog/situational-awareness-lp-q3-2026-letter)称实验算力/AI 劳动替代参数未明确，核心模型仍待原件。 |
| 2027 年 11 月 95% 研发任务完全自主、2028 超智能 | 激进情景，具体时间低置信。 [Anthropic R&D index](https://www.anthropic.com/institute/measuring-pace-of-ai-development) 8 月 AL4 26%、AL5 已测任务为零，冻结任务篮子不等于新任务全集；[OpenAI 11/18](https://openai.com/index/research-acceleration-jagged-frontier/) 2–4h 任务自主成功率 46%、4–8h 35%，关键研究想法多由人产生或协作。需固定口径真实自主研究任务/关键判断和可测能力率，不能把 AL4 外推平移 AL5 或把 R&D 局部贡献当完整研究员。 |
| HPMA 成为数字组织，高强度客户耗用大幅增长 | 方向有初步实证，普及/单位经济未证。 OpenAI 11/18 全研究组织平均 5.7 agent-days/人/日（8h runtime=1 day），预/后训练组约 8，不等于 5.7/8 个同质量人力；10 月每日 API 标价折算中位 2400 美元、P90 23000 美元，非真实外部客单价或净收入。高强度需求可能从席位扩至持续产能，仍需同任务全成本、有效吞吐、客户实际付款与留存。 |
| 2027 年底前沿实验室 >1T 美元年化收入 | 高度激进/低于技术方向的置信。 [FourWeekMBA 11/28](https://fourweekmba.com/ai-aschenbrenners-q3-letter-every-major-claim-checked/)阅信转述 p.40，并指 Anthropic 招股书约 810 亿美元年化；[Reuters 2026-10-08](https://www.reuters.com/business/openais-annualized-revenue-20-billion-less-than-previously-signaled-ft-reports-2026-10-08/)OpenAI 9 月约 500 亿口径差异。不能未经调整拼合精确倍数。 [Refine](https://www.refine.ink/blog/situational-awareness-lp-q3-2026-letter)转述 3x 情景，无采用滞后约 6.3T、半年滞后约 2T，说明模型敏感，不是同口径真实数据；市场较低营收预期不必等于相信技术放缓。 |
| 大量旧企业价值大幅缩水、NVIDIA 当前形态难存/算力高额收益 | 值得压力测试、具体赢家/资产结论低置信。 [FourWeekMBA 11/29 回测清单](https://fourweekmba.com/ai-aschenbrenners-2027-predictions-a-scorecard-well-track/)区分芯片创造收入与租金，原转述部分无明确期限；在位企业也能购买智能、利用客户/渠道/制造/责任资产；成本降本及需求扩张可同向或反向，供给弹性与替代技术改变租金。基金持仓激励与亏损独立于技术真假，不能作为预测正确/错误依据。 |

**学习增量（不把原作者观点全盘接受）。** ① 预测者可信度不具跨领域可迁移性：按相同机制更新，不用部分命中给其他结论统一加分；以原始预测日期、定义、基准、数值、条件和失败标准构造前瞻可回测记录。② 研究速度是更值得监测的二阶变量，但个体提效水平不等于进步速率的增长；AI 对重要研究判断、有效实验及实验算力替代程度决定新预测能否成立。METR 1.9x 为旧 RSI 文新数量级证据，不重新讲其四状态。③ HPMA 的经济命题是一个人的可调度数字工作负载及购买单位可能变化；用内部 runtime/API 等效支出与真实外部成果/付款分开，不重写组织架构文。④ 技术供给与资本动员可以接近激进预测，但商业扩散、企业适应与资产回报未必按同样比例；用三类时滞、互补资产、真实需求和供给弹性检验其收入与资产预测。对自己的职业/产品规划采用可逆投入和下一次实测信号，不从持仓推投资建议。

</details>

**历史独立性及待办分工（本轮主线重构复核）。** 最新 posts-meta SHA 15eb7d15504f6f67819f2d3de3c1fef0908b8d00；复读 GitHub 发布 HTML 的[产业史母篇](posts/ai-industry-history-mechanisms.html)、[RSI](posts/ai-rd-self-acceleration-rsi.html)、[价值捕获](posts/ai-innovation-value-capture.html)及[Agent 业务价值](posts/agent-business-value-measurement.html)相关段落。母篇研究历史类比与瓶颈迁移，本篇以一组有时间戳的预测作校准入口，独立研究技术加速、数字产能与价值约束的可能变化，不复述历史阶段；RSI 已解决研发正反馈和自治判断权，METR/OpenAI 新证用于量级/可证伪预测；价值捕获与 Agent 业务价值用于检验从技术、内部用量到外部收入/利润/估值的外推，不复写互补资产/ROI 全套框架。[多 Agent 工作组织](#br-20261009-01)及产业史组织篇提供 HPMA 的组织约束；[Git 基础设施](#br-20261103-03)、[AI for Science](#br-20261108-01)、[机器人数据工厂](#br-20261010-02)提供可加速/难加速的必要条件，[B2B 产品竞争力](#br-20261128-01)承接在位企业适应与产品取舍，不合并、不改其他卡。原产业传导主线仅保留为经济预测反证，旧完整大纲/写作前反馈作为 Git 历史保留，不与修订大纲并列有效。删除旧文链接，原始预测、历史回测、可观察反证和新预测依赖关系仍独立成立；新增量是按预测对象/机制传递而非按个人名望转移信任，将研发进步速率、单位用户可调度的数字产能与商业兑现/竞争优势的持续期限放入同一组可检验的条件性未来判断；不重新完整论证旧文已解决的 RSI、组织设计、商业价值捕获。母篇为视角承接，RSI 为关键前提候选；关系最终按成稿，不提前写 metadata。

**成文边界与下一步。** 已转入单篇写作前认知反馈阶段：只评价 2024 公共文本中与当下新信相关的可核验预测，非完整职业生涯预测准确率，2026 信按报道与公开阅信核查的可追溯主张讨论，未取得 167 页原件或前四封信，不宣称逐页回测、可复现全部模型/概率，不用媒体转述承担其独有公式。若要写完整历史履历、证明 2027/28 兑现或精确经济/股票预测，需完整历史原件、到期同口径数据、模型假设及真实付款/产出。已有证据可写分项条件性可信度与学习所得；未重验全部旧经济论文/页面，不新增后台监控。作者已明确校正用途并认可去人物中心化五章结构、要求去除全文固定两年限定。本轮据此局部调整标题、统领问题和第五章，不重新扩大研究对象。写作前认知反馈已在对话中交付；本轮作者确认并授权正文，唯一工作稿为 `drafts/blog/ai-acceleration-outlook.md`。

**已确认结构与修订范围（行业；预测驱动的趋势与机制分析；暂定标题《AI 正在加速，哪些未来判断值得重新审视？》；非冻结 metadata）。** 统领问题：AI 进步速率及其对数字工作和产业价值的影响，哪些未来判断已有现实依据、哪些仍依赖未验证条件，值得我们怎样更新认知和行动。全文不固定时间跨度；每项预测仍保留原始日期、期限与可检验指标；不扩成 AI 社会终局全景。标题中的“加速”指已出现的特定研发/能力速率信号，不宣称全产业或整体经济已同步加速。读者入口：2024 百万 H100e/1 GW 量级预测接近现实但收入时点、AGI 与开源竞争证据不同，2026 信件提供一组值得独立检验的未来命题；基金亏损只作背景。① 两年前的预测，为什么值得重新审视？集中完成历史预测原文、当时基线、第三方回测与成功/偏差/未到期的分项评价；不以命中个数或人物身份给予所有新预测同等可信度，为后续独立研究建立信号入口。② AI 的进步速度本身正在发生什么变化？METR、Anthropic、OpenAI、Epoch 等证据检验研发加速、算法/推理效率、实验约束、自主研究判断权；EDA/Bloom 只作必要反例，不复写 RSI 全框架；得出可测进步与完全自主之间的条件，作为后续讨论智能供给的前提。③ 当智能可以持续、并行地工作，会产生什么新需求？以 OpenAI 内部 agent-days、等效价格折算、持久化工作负载与 Epoch 同表现成本下降为依据，区分运行时长、等效人力、真实合格成果及外部客户付款；HPMA 仅为候选形态，结合多 Agent 工作组织、Git 与业务价值研究，说明智能用量可能从用户席位扩展为可调度数字产能，但需求和单位经济待证。④ 当智能越来越丰富，什么会变得更加稀缺？用算力/能源供给与建设成本、Demirer 软件交付、Babina 组织资本、技术可行/产业兑现/统计时滞及互补资产，检验技术加速何时转化为收入和产业价值、在位企业也可能利用智能适应；不同时间尺度不是固定阶段，不重写企业竞争优势框架、不作公司消亡或投资推荐。⑤ 面对加速变化，我们应该如何判断和准备？综合前文独立证据，回扣原引子对继续研发加速、2027 约 3 个 2024 等效年、完全自主及 2028 超智能、HPMA、万亿美元收入、企业资产重估的命题；用方向/量级/时间/结果及各新增必要条件给定性置信与观察信号，区分当前基线、高影响情景和待证终局；形成面向 Builder 的学习与可逆准备，而非人物评分或通用预测方法论。候选主结论：有现实证据的研发加速与智能降本使更快变化值得认真纳入规划，数字产能的增长可能改变需求和稀缺性；但技术速度、实际交付、商业收入和资产回报不可直接等比例外推，应按机制与新增条件独立更新判断。视觉：独立开篇首图；首章紧凑的历史预测回测表，正文核心图表达“研发速度—数字产能—有效交付/价值”之间的条件关系及反馈，不画成已证因果线；结尾预测可信度/关键验证指标对照表；认知回顾图待最终正文验收决定。作者认可上述结构并取消固定两年边界，行业定位保留；此前证据和回测均保留，本轮仅做局部时间边界/标题调整及写作前认知综合，不声称重新联网检索或取得原信、全部历史预测集/宏观结果；原信仍未获全文。上述范围随后获作者确认并授权正文；工作稿及图源已创建，预览和正式发布尚未获授权。

**写作前认知反馈（2026-11-29；按本轮已确认结构和修订范围实际交付；候选判断待确认）。** 真实起点是用户从股东信联想到产业史旧文，随后明确希望由历史预测可信度校准新预测并学习新认识，又明确人物仅为引子、全文不限未来两年。不得把前期 AI 拟定的产业传导主线当成作者原有立场。本篇新增四个判断：①预测可信度不能整体迁移；2024 基础设施量级得到支持、收入时间偏差与未到期 AGI 同时存在，按已验证机制和新增假设分项校准，不给个人统一准确率；②研发速度是新的观测变量，METR 1.9x 为特定能力基准进步速率的独立估计，结合实验室研发数据观察反馈是否持续，不等于完整 RSI 或明年三倍进步；③单位用户可调度的数字产能可能成为需求增长变量，OpenAI agent-days/标价折算是内部运行量而非等效人力、合格交付或客户实际付款；Epoch 同表现降本不是业务全成本；④竞争优势的有效期可能随智能供给变化而改变，需检验既有企业吸收 AI 的反向适应、互补资产、需求及供给弹性。三项机制连接（研发进步→供给/成本、持续并行工作→需求、供需及生产条件→稀缺性和价值分配）为需检验的条件关系，而非已证完整因果链。最强反方：研发正反馈未必持续，实际工作可受实验、验证、客户需求与组织资本存量约束；新 Agent 可能同时缓解下游约束，但须以同口径有效交付、研究判断、真实付款、组织采用及资源供给验证。历史独立增量：产业史母篇的瓶颈迁移、RSI 的自治边界、价值捕获篇的互补资产与多 Agent 工作组织作为前提或证据角色，本篇重在连接技术速率、数字产能与价值约束，按预测条件形成可更新的判断，不重写旧框架。可迁移用途：规划 AI 产品或长期投入时，既审视技术加速，又评估客户采用条件与能力折旧/强化风险。证据沿用前轮已记录的外部核验，未重新全量联网；完整 167 页原信、完整历史预测集、部分论文最终版/底层数据及未到期结果仍未取得，不宣称个人预测命中率、确定 AGI 日期或商业终局。此反馈交付时尚未取得写作授权；随后作者明确确认并授权（见下方正文状态）。

**正文实际推进与验收记录（2026-11-29）。** 作者明确回复“他这篇的内容不要过度简化哈，其余的没问题，推进吧”，确认反馈及范围并授权完整正文写作；不扩大为公开预览或正式发布授权。实际完成 [唯一工作稿](../../drafts/blog/ai-acceleration-outlook.md)（blob `2ef3de3c12ccbafa5c8236e1dca07a4a6918b0cb`，五章，27 个唯一参考资料链接），[开篇预测量级图](../../assets/images/blog/ai-acceleration-outlook/opening-forecast.svg)、[能力—数字产能—经济结果条件图](../../assets/images/blog/ai-acceleration-outlook/acceleration-conditions.svg)，[同篇视觉记录](visual-prompts/ai-acceleration-outlook.md)。正文保留 2024 数量级推演、历史回测、2026 信件所转述的算法与物理两阶段反馈及实验瓶颈、HPMA 的工作形态和两条收入增长路径、估值/定价/竞争优势回收期及基金风控反例；对 2027/28 等具体预测分项给出条件和后续可观察证据。原信全文仍未取得，不以转述冒充独立全文审阅。实际读取当前 human-writing Skill / prose-review、Checklist v61，完成全文语言、引用、章节依赖、历史增量、metadata 及图表语义复核，原位修复收入与利润口径、来源分组、原信量化假设、术语和概念数量等。静态核验唯一摘要、正文与参考资料链接一一对应、图源及 alt/caption 与制作记录一致、7 concepts、3 展示标签、share_quote 原句、无图表占位，正式 metadata 未接入。两张自制精确 SVG 已渲染 720/340px；非生成式资产，0 次生图，实际图源 blob 与本地渲染源一致。回顾图评估：第二张条件图可作为复习候选，暂不登记入口或宣称已完成交互验收。

**正文认知增量验收要点。** 第 1 章恢复时间基线并区分命中/偏差/未到期，建立可信度仅沿相关机制更新的前提；第 2 章将研发正反馈的存在推进到可测进步速率，并通过实验、判断权和物理约束限制外推；第 3 章把能力与成本变化连接到可调度数字产能，区分时长、合格成果、真实付款及收入，保留原信的万亿收入推算与新增假设；第 4 章通过真实交付瓶颈、供给弹性、组织资本及在位企业适应，检验稀缺性、利润归属与优势有效期；第 5 章综合成方向、量级、时间及验证信号的定性判断和 Builder 可逆准备，不把未来情景当确定事实。真实起点为从旧预测可信度获得新认识，增量为可验证地把速率、可调度产能和价值条件连接起来；相对母篇不重复历史阶段，相对 RSI 不重复自治框架，相对业务价值和价值捕获旧文推进到需求变化与优势期限的跨层条件，逐章删除会失去对应前提或可迁移判断。未完成原信全量查阅、底层实证复现或未到期预测。页面依赖项目仍待验：当前执行环境 GitHub checkout DNS 解析失败，归档 URL 也无法取得，不能运行仓库正式候选构建与桌面/移动、深浅主题交互检查。未把草稿链接、局部图渲染当作完整网页预览；本次不请求正式发布。等真实候选构建及验收通过后才向作者请求首次公开预览部署授权。

<a id="br-20261128-01"></a>

### BR-20261128-01｜B2B 软件新产品的突破口与可持续优势从哪里来？

**创建：2026-11-28｜内容更新：2026-11-29｜状态：可进大纲（新产品机会选择与相对优势的成立条件；不宣称已形成持久利润）。** 作者在独立对话重启该问题；本轮补公开理论、厂商路线、竞争对照与历史碰撞检查。尚未确认大纲或授权正文。

**作者原始触发与重点（2026-11-28，当日对话；工作沟通背景，不作为公开行业事实）。** 用户近期与领导讨论后续新产品打法，被问到 B 端软件公司的积累和优势来源时，发现自己还难以系统表达：技术积累、数据积累、业务案例积累之外，还有哪些重要方向？新产品突破口可以从哪里产生？用户提出自己的初步想法：AI 产品应先梳理完整业务流程，识别 AI 能为端到端流程带来什么变化（例如减少流程节点），再设计具体节点上的模块功能；要能讲清变化前后的流程，并以合适的产品／技术方案完成任务。用户进一步提出疑问：这种能力是否体现了产品、技术、业务和 AI 的综合理解，并可能成为一种大的竞争优势？以上是本卡的真实起点和待检验假设，不推断为用户已经形成的确定方法论，也不披露具体公司、领导或未提供的内部信息。

**当前问题与候选判断（AI 综合，待作者确认）。** 11/29 作者进一步提出：此问题不必限于 AI 软件，传统软件可能同样适用，应研究两者异同，并询问是否可归实践。研究范围修正为 B2B 软件产品战略，以传统软件的共性规律为基准，再研究 AI 对机会与优势形成条件的影响。暂定核心问题：软件厂商如何发现新产品机会，利用、补足和重组既有资源形成相对优势？技术变化只是机会来源之一，其他来源包括客户未满足需求、市场／监管变化、商业模式和渠道变化。候选机制：客户结果与市场变化 → 流程及替代方案分析（As-Is→To-Be→人／软件／AI 职责） → 比较自身资产与能力、竞争者、客户自建、合作和平台内置方案 → 选择价值可验证、可进入市场且具优势潜力的切口 → 检验交付能否积累下一轮优势。流程重构不是 AI 独有，也不是唯一机会来源；AI 尤其改变非结构化信息处理、部分判断及多步执行的可行边界，同时引入概率性错误、持续评测、推理和复核成本，亦改变对手及客户自建能力。以任务性质区分确定规则与模型参与，不作传统软件只能固化流程、AI 必然重构流程的二元判断。

**作者明确的实际用途（2026-11-29）。** 作者希望控制标题承诺与单篇文章范围；成文后，领导再问 B 端软件公司的积累、竞争优势与新产品突破口时，作者能够运用可迁移的方法论或分析视角独立回答，而不只是知道更多概念。保留传统软件与 AI 软件共性及差异。此为本篇真实验收目标，不代表作者已确认候选结论、标题或大纲。

**区分资产、能力、结构与商业结果。** 资产：技术/IP、合法可用的数据、领域知识、客户关系和案例、品牌、集成、生态；组织能力：发现需求、建模、AI 适配、产品定义、交付、变更管理、评测运营；结构位置：渠道、系统记录位置、执行权限、信任责任、客户切换成本、规模／网络效应；结果：相对质量、总成本、获客／交付效率、续约与利润。四类不是同层穷尽清单。数据须有使用权且确实改善任务，案例可能只是销售证明，渠道及集成可被竞争者补齐，定制成本可能随规模扩大；模型技巧会折旧，客户可自建或合作获得替代资产。流程节点减少不等于价值，需检验周期、等待、交接、返工、质量、吞吐及风险；必要人工审批与追溯可增加价值。跨职能理解若仅依赖专家临场诊断，未必可扩展为产品优势。

**关键证据与反证（2026-11-29；核对公开网页正文／可见原始段落，未实测）。**
- 本轮新增传统软件跨产品证据（11/29 实际核验 SEC 原文）：[Veeva 2013 S-1/A](https://www.sec.gov/Archives/edgar/data/1393052/000119312513397141/d541293ds1a.htm) 披露先做生命科学 CRM，2011 推 Vault 营销材料管理，2012 扩至药品审批、临床试验文档、制造质量与医学沟通；历史订阅收入超过 95% 来自 CRM，研发部门和新兴生物科技公司是此前未覆盖的客户群，需要扩大销售团队，不能把同行业直接等同于同采购关系。[FY2015 10-K](https://www.sec.gov/Archives/edgar/data/1393052/000156459015002300/veev-10k_20150131.htm) 披露截至 2015-01-31 全部客户 276、CRM 191、Vault 135（允许产品线重复计数）；说明相邻产品有实际客户采用，不证明全部来自交叉销售或单位经济优势。[FY2026 10-K](https://www.sec.gov/Archives/edgar/data/1393052/000139305226000014/veev-20260131.htm) 确认 Vault CRM／PromoMats 等内嵌 Agent、调用 Anthropic 和 Amazon 模型、既有数据文档与业务流提供上下文；同一报告披露 CRM 迁移成本风险。[2026-07-31 10-Q](https://www.sec.gov/Archives/edgar/data/1393052/000139305226000036/veev-20260731.htm) 更明确披露部分客户已选择竞品及客户表达转向 Salesforce 意图，合作协议退出期限制新客及存量扩张；证明旧资源有迁移价值也有约束，不能将公司历史增长或 AI 推出直接归因于某项积累。
- 本轮新增框架基准：[Roger Martin 的 Strategy Choice Cascade](https://rogerlmartin.com/thought-pillars/strategy)（介绍 2013 年与 A.G. Lafley 的 Playing to Win）将战略视为相互依赖的目标、竞争场域、获胜方式、必要能力、管理系统选择。本文四个提问是针对 B2B 新产品立项的综合与改写，不称原创战略理论、不可当固定顺序或打分公式；明确排除什么、替代方案及必要条件。重新核对 [Teece 等 1997 摘要](https://ideas.repec.org/a/bla/stratm/v18y1997i7p509-533.html)、[CoCounsel 2026-08-20 公告](https://www.thomsonreuters.com/en/press-releases/2026/august/thomson-reuters-launches-next-generation-of-cocounsel-legal-the-ai-ecosystem-built-for-legal-professionals)、[LexisNexis/Harvey 2025-06-18 公告](https://www.lexisnexis.com/news/en-us/lexisnexis-and-harvey-announce-strategic-alliance-to-integrate-trusted-high-quality-ai-technology-and-legal-content-and-develop-advanced-workflows)、[Ask LexisNexis 2025-08-12 上线](https://www.harvey.ai/blog/introducing-ask-lexisnexis) 正文；供应商自述产品路径，不证明实际效果或胜负。[Microsoft Dynamics 365 Invoice capture workspace](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/invoice-capture-workspace) 文档直接核 AI 识别、字段映射、规则验证、异常人工复核与 ERP 写入；用于流程设计不是经营实证。[HBS 2023-09-21 实验研究简介](https://aiinstitute.hbs.edu/navigating-the-jagged-technological-frontier/) 的 758 名咨询人员实验支持任务内外能力差异，不外推行业总体或当前模型。
- 传统软件共性与 AI 增量（本轮范围校准新核）：[Hammer, Reengineering Work: Don't Automate, Obliterate (HBR, 1990)](https://store.hbr.org/product/reengineering-work-dont-automate-obliterate/90406) 官方摘要主张借计算机重组旧工作方式；[Davenport、Short, The New Industrial Engineering (MIT Sloan, 1990)](https://shop.sloanreview.mit.edu/store/the-new-industrial-engineering-information-technology-and-business-process-redesign) 官方摘要明确 IT 与跨边界、客户驱动的流程再设计。仅核摘要，未读付费全文；足以说明流程重构不为 AI 独有。Veeva [FY2025 10-K](https://www.sec.gov/Archives/edgar/data/1393052/000139305225000022/veev-20250131.htm) 已描述行业专注、监管变化适配、软件／数据／咨询组合；[FY2026 10-K](https://www.sec.gov/Archives/edgar/data/1393052/000139305226000014/veev-20260131.htm) 描述在 Vault 现有数据、文档、工作流上增加行业 Agent；[2026-07-31 10-Q](https://www.sec.gov/Archives/edgar/data/1393052/000139305226000036/veev-20260731.htm) 同时披露 CRM 竞争迁移和 AI／客户自建风险。证明产品与竞争路径，不证明 AI 带来独立经营增量。[HBS, Navigating the Jagged Technological Frontier (2023-09-21)](https://aiinstitute.hbs.edu/navigating-the-jagged-technological-frontier/) 研究简介记录 758 名咨询人员实验、当时 GPT-4 对不同任务表现不均，支持任务边界与人机分工，不外推当前模型或全行业。[Dynamics 365 Invoice capture workspace](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/invoice-capture-workspace) 公开文档显示识别映射、确定规则校验、错误人工干预可组合；说明传统业务系统与 AI 能力互补，不证明实际经济回报。
- 理论：[Teece、Pisano、Shuen, Dynamic Capabilities and Strategic Management (1997)](https://ideas.repec.org/a/bla/stratm/v18y1997i7p509-533.html) 摘要区分组织过程、资产位置、演进路径、内部复制和对手模仿；[Porter, What Is Strategy? (1996)](https://hbr.org/1996/11/what-is-strategy) 区分运营效率和战略定位，强调互补活动。支持区别资源／能力／战略选择，不证明某 AI 厂商已有长期优势。
- 核心对照：[Thomson Reuters 2026-08-20 CoCounsel Legal 发布](https://www.thomsonreuters.com/en/press-releases/2026/august/thomson-reuters-launches-next-generation-of-cocounsel-legal-the-ai-ecosystem-built-for-legal-professionals) 明确使用 Claude Agent SDK，将 Westlaw、Practical Law 内容与检索、论点分析、初稿、引证核验及律师最终判断结合；[2026-10-14 全球扩展公告](https://www.thomsonreuters.com/en/press-releases/2026/october/legal-work-crosses-borders-now-so-does-cocounsel-legal) 披露跨境法律内容和分地区供给。反证：[LexisNexis／Harvey 2025-06-18 合作公告](https://www.lexisnexis.com/news/en-us/lexisnexis-and-harvey-announce-strategic-alliance-to-integrate-trusted-high-quality-ai-technology-and-legal-content-and-develop-advanced-workflows) 约定集成美国判例、成文法、Shepard’s 引证体系，共建动议工作流；[Harvey 2025-08-12 Ask LexisNexis 上线](https://www.harvey.ai/blog/introducing-ask-lexisnexis) 在 Harvey 内提供有引证的法律研究结果。说明资产持有与通过合作获取不同资源是两条真实产品路线；不证明质量成本等同、资源独占、普遍采用或哪家最终占优。
- 流程价值差距：[McKinsey, Cutting the ‘coordination tax’ (2026-09-18)](https://www.mckinsey.com/industries/industrials/our-insights/cutting-the-coordination-tax-how-agentic-ai-can-reshape-workflows) 引用 2026-05-04 至 06-08、1,719 人调查，80% 受访者报告个人生产力改善，37% 报告至少某种企业 EBIT 贡献；自报并非审计利润或因果证明。协调成本可能藏在团队／系统交接间。[Brynjolfsson、Li、Raymond, Generative AI at Work (QJE 2025)](https://doi.org/10.1093/qje/qjae044) 正式版本 5,172 名客服人员，每小时解决问题数平均提高 15%，存在经验组差异，非端到端重构或厂商利润的验证。反方：[METR 2025 随机试验](https://arxiv.org/abs/2507.09089) 16 名资深开源开发者、246 个任务，允许使用当时 AI 工具的任务耗时增加 19%，不能外推至所有当前工具。
- 补充机制：[Intercom Fin Procedures](https://www.intercom.com/help/en/articles/13449439-building-fin-procedures) 支持行业模板、自然语言、确定条件、数据连接及人工交接，要求处理连接失败；[2026-10-02 Recommendations](https://www.intercom.com/help/en/articles/11390088-optimize-fin-instantly-with-the-help-of-ai) 基于未解决会话推荐补齐内容、数据与动作缺口。说明反馈进入产品的可能机制，不证明客户数据可跨企业使用或单位交付成本下降。Fin 收费口径已有业务价值旧文，不重复。
- 质检规则变更的商业化对照（2026-11-29 核验官方原文）：[Red Marker 产品文档](https://redmarker.ai/en-us/solutions/document-scanning)描述由其实施与客户成功团队应用和定制规则；[阿里云百炼智能审校](https://docs.bailian.console.aliyun.com/zh/model-studio/article-review)文档列出上传规则文件、模型解析、人工下载检查或修改并重新上传；[Bynder 配置文档](https://support.bynder.com/hc/en-us/articles/39420994737426-How-to-Configure-and-Use-the-Brand-Compliance-Agent)允许获授权的管理员或品牌经理对素材与文档试跑规则、编辑重测、比较及恢复规则版本，正式结果可由授权人员覆写。三者是公开能力和流程说明，不能据此断言其适用任务、质量或成本相等。[Red Marker 的 Angle Auto 案例](https://redmarker.ai/en-us/posts/angle-auto-case-study)描述经销商先拿到自动诊断、覆盖范围之外才转法律与合规团队，说明提高定制规则的交付效率与把预检前移是不同机制；厂商案例不用于估算行业或真实客户收益。客户已有规则工具与人工方案亦是基线。比较时以一次规则新增或修改为单位，明确谁把业务要求转成可执行规则、谁在样例上试跑调整、谁能使规则生效，以及什么时候仍需研发改代码。若常见变更可由业务角色在产品内完成，再在同一质检质量和责任门槛下，比较从提出到验证、生效的周期、交接次数和实际维护负担。AI 辅助加工规则与产品支持配置、调试及生效分别验证；单看配置页面、识别耗时或格式数量无法证明相对胜算。客户购买理由还需对应有预算责任人的结果。曾发表的[交互选择](posts/ai-chat-vs-other-interfaces.html)已讨论质检规则草案和正式状态，[POC](posts/ai-poc-financial-b2b-guide.html)已讨论基线与验收，[上线后价值衡量](posts/agent-business-value-measurement.html)已讨论归因；此处只检验一期之后如何筛选和表达可证明的差异，不重复旧框架。作者范围未确认，尚无面向目标客户的横向实测或采购依据。
- 结构反方：[Veeva FY2026 10-K](https://www.sec.gov/Archives/edgar/data/1393052/000139305226000014/veev-20260131.htm) 列举对手品牌、资源、伙伴、价格优势，并披露新 AI 与客户自建可能冲击收入；[2026-07-31 10-Q](https://www.sec.gov/Archives/edgar/data/1393052/000139305226000036/veev-20260731.htm) 区分订阅与实施、配置、托管服务。垂直资产并非无条件保护，财报不能直接归因特定能力。[Palantir 2025 10-K](https://www.sec.gov/Archives/edgar/data/1321655/000132165526000011/pltr-20251231.htm) 与[架构文档](https://www.palantir.com/docs/foundry/architecture-center/platforms) 确认 FDE 嵌入现场、平台迭代、可维护定制的厂商叙事；已有旧文覆盖，非新篇主案例。

**历史独立性与增量（2026-11-29）。** 读取当前 posts-meta.json 并核对高相关 GitHub 正式发布 HTML（公开页面读取失败，按优先级回退）。[SaaS 护城河旧文](posts/llm-saas-moat-disruption.html) 已提出行业流程知识与个性化响应；[SaaS 买／建](posts/ai-saas-build-vs-buy.html) 已论证自建、全生命周期成本及替代议价；[从 WorkBuddy 到 FDE](posts/enterprise-agent-fde.html) 已论证复杂性吸收、项目复用与交付成本；[Agent 产品架构](posts/agent-boundary.html) 已讲自主性与拆分；[价值捕获](posts/ai-innovation-value-capture.html) 已讲互补资产及回报；[AI 办公体系竞争](posts/ai-work-system-competition.html) 已讲入口与垂直任务资产；[业务语义层](posts/ontology-business-semantic-layer.html) 已讲语义沉淀。新篇独立对象是**厂商尚未立项时如何选机会、建立相对胜算假设和安排能力投资**，不是复述抗替代、FDE 产品化、Agent 拆分或价值衡量。[BR-20261010-01](#br-20261010-01) 已发布，属上线后验证，本篇只前置指标与证据条件；[BR-20261101-01](#br-20261101-01) 不合并。旧文最小必要承接，关系不预冻结，不反向改旧文。 本轮基于当前 57 篇 metadata（SHA d3b53a1e944096193261fbb78ef3bd393aa23f04，与上一轮一致）完成范围收窄后的复核；已有 FSD/Optimus 发布 HTML 精读证明迁移的技术/工程收益与最终商业优势须分开。本篇新增的是跨传统/AI 软件的事前机会与相对胜算判断以及可迁移四问，不复述该旧文机器人任务迁移。线上正式页重试仍不可读取，沿用本会话同一 SHA 历史 HTML 核验，未宣称线上视觉通过。

**成文边界与下一步。** 保留可进大纲状态，按上述更宽研究范围重构大纲，先讲软件企业通用竞争逻辑及机会来源，再解释 AI 的增量与边界。优先单篇贯通，不拆为护城河清单与 AI 流程设计手册。作者询问实践分类，并未确认归类：目前宜采用实践问题驱动的产品战略分析；若作者实际问题、行动／取舍、反馈与调整构成主体，可归实践；若亲历仅作引子而主体是公司竞争优势、机会选择与价值捕获，则归商业；主要落点为产品定义与方案选择才归产品。以当前 taxonomy 为准，不为分类虚构经验。11/29 以同一 posts-meta.json SHA 复查扩大范围后的题名和摘要，未发现需新增精读的高重叠旧文；原历史独立增量仍成立。缺内部产品组合、真实客户成本、单位经济、续约、竞争效果和长期壁垒证据，不能判断作者公司或特定厂商实际胜负。待作者确认核心问题、可公开的工作沟通范围与实际实践材料；正式大纲确认后另交认知反馈、取得正文授权。无工作稿、metadata、预览或发布。

**候选范围、完整大纲与实践验收设计（AI 提议，待作者确认）。** 题《B 端软件做新产品，如何判断自己的胜算？》；聚焦厂商尚未承诺大规模投入时的相对胜算假设，而非预测成功概率、穷举市场研究、完整公司战略或 AI 产品技术手册。候选主结论：判断新产品不能仅盘点积累或寻找技术热点，要把客户业务结果的改善空间、相对于替代方案的差异化交付、企业可调用及可建立的能力，以及验证和商业回报连成一条可以证伪的判断链。四个相互依赖的问题：为什么现在值得做（含在哪类客户/任务做、付费者、机会与可行性）；为什么我们有机会（资产迁移、客户角色、竞品/自建/平台/合作替代、能力缺口）；如何做出差异（As-Is→To-Be、人/软件/AI职责、结果与成本风险、进入与交付）；投入后留下什么与先验证什么（可复用能力、收入与规模化成本、下一步试验、停止条件）。承接 Playing to Win 战略选择与动态能力理论，不宣称新学术模型，四问是互相校验而非固定步骤。候选五章：①积累与优势的区别，建立资源→组织能力→相对结果／难替代条件，提供可回查资产表；②新产品机会何时成立，明确客户/任务/支付与替代；③已有积累为何能或不能迁移，Veeva CRM→Vault 跨期客户采用及 Salesforce 迁移风险为主案例、CoCounsel/Harvey 为合作资源反例；④如何用业务流程改变客户结果，以传统 BPR 为基线、Dynamics 365 识别/规则/复核为技术分工例，说明 AI 扩展任务边界同时引入新增成本风险、竞争变化，不展开 Agent 架构；⑤如何把胜算假设变成投入决定，用可回查四问与示意金融软件两个候选方向作迁移测试，给出验证与调整/停止条件，不伪造作者公司事实。开篇使用真实交流的时间与困惑，匿名不披露内部信息；视觉任务为独立首图、资源到优势的机制图（如正文表格更清楚则用表）、流程前后对照、四问决策回查表，具体随正文确定。候选商业分类、产品战略分析/决策手册混合型；实践分类须有作者行动/取舍/反馈主证据，不能因用途实际而改分类。历史承接：SaaS 买建与护城河（替代判断）、FDE（产品化复用）、FSD/Optimus（迁移边界跨域对照）、价值捕获（客户收益≠厂商回报）；POC、Agent 架构、上线后价值测量仅作必要后续接口，不重写。最终用作者原始领导问题做认知迁移测试，能脱离文章独立比较机会、判断优势及其边界、提出优先补证/投入建议。无作者实际内部数据或实测，不判断真实项目胜负、投资结果或长期护城河；未批准大纲、未授权正文/公开预览。

<a id="br-20261114-01"></a>

### BR-20261114-01｜Token 分发平台能否成为独立的价值捕获层？

**创建：2026-11-14｜内容更新：2026-11-26｜状态：可进大纲（独立价值与收费的成立条件；不宣称某平台已经形成持久高利润或已提供可验证的全链路安全）。** 既有路由／定价对照及 Together AI 已证提示词泄露继续成立；OpenAI Private Inference 的少量客户测试为推理时机密计算提供新的产品机制对照，但 API Preview、硬件证明细节、支持模型及合同范围仍未完整公开，不能据此宣布风险已消除。条件性商业分析继续可进大纲，不自动批准标题、分类或排期。

**作者原始触发与重点（2026-11-14，当日对话；个人问题意识而非行业统计）。** 作者回看产业史系列首篇[《看 AI，不要只问它像历史上的哪一年》](posts/ai-industry-history-mechanisms.html)中关于 OpenRouter／Hugging Face 的「供给丰富后，瓶颈向发现、评价、选择和协调迁移」判断，因百度新推出「词元所」而追问：百度词元所、OpenRouter、硅基流动、火山方舟、Google／AWS／Azure 究竟处于不同层，还是不同产品功能重叠？为什么国内部分 API 中转站呈现个人化、授权和来源不透明的现象；大型云厂商公开提供第三方模型意味着什么？作者希望进一步发散搜索，**尤其寻找反例，避免把分发入口重要直接推成分发平台能赚钱**。不能把「部分小型站点有灰色供应链」概括为国内聚合行业整体灰产。

**核心问题与当前判断。** 区分模型研发与权重发现、实际推理供给、服务采购与结算、运行时模型／供应商路由、应用端客户关系；这是经济功能，不是请求必须逐级通过的固定层级。当前更有解释力的判断是：**直接采购上游和第三方分发可以同时存在；客户购买的可能是跨供应商控制与省去运维，而非更便宜的 Token。能否收费及留下利润，还要比较云／开发平台内置功能、自建网关、直连和客户可迁移性。** Anthropic 的关联计费进一步表明，**模型费用归属、请求执行组织、客户关系和独立平台服务收费可以拆开**，不能把统一结算能力视为必由中间商掌握。模型验真与信用信息可降低交易不确定性，但不自动提供上游授权、法律合规或故障赔付。本文研究这些成立条件，不把日均调用量当平台净收入。

**首轮证据锚点（2026-11-14；以下五项沿用首轮记录，除硅基流动快速上手外，本次全面复核未逐项重验）。** ①[OpenRouter 官方供应商接入说明](https://openrouter.ai/providers/apply)明确统一 API、按延迟／吞吐／在线率／价格路由、公开指标、供应商月度结算，证明「流量路由＋交易结算」可在同一平台提供；所列开发者／供应商规模是平台自报，不等于可验证的利润率或持久壁垒。②[《人民日报》2026-11-13 百度世界大会报道](https://paper.people.com.cn/rmrb/pc/content/202611/13/content_30190926.html)转述百度对词元所的「验真、征信」定位、供应资源 100+ 与日均 Token 超 7000 亿；这些是发布方披露和媒体转述，未独立审计，不能直接证明交易新增、模型验证准确度、信用机制可持续或收入规模。③[火山引擎 AI 加速网关官方文档](https://docs.volcengine.com/docs/station-wide-acceleration/obtain-model-api-key-from-provider?lang=en)说明接入第三方通常须先取得上游 API Key；它是管理既有上游的对照，不等于统一代购结算。④[Google 云合作伙伴模型 MaaS 官方文档](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/use-partner-models)证明云平台可托管提供第三方模型，不证明全部国家、模型和条款下均可用。⑤[硅基流动官方快速上手](https://docs.siliconflow.cn/docs/userguide/quickstart)确认多模型目录、价格及统一 API，不能单凭目录推断所有资源均自营推理。

<details>
<summary>11/14 已核的定价与控制机制：功能存在不等于利润成立</summary>

- **OpenRouter**：[官方 Pricing](https://openrouter.ai/pricing)当前列 Standard **5.5%**、Business **8%** 的充值平台费，模型调用按供应商价传递，不应写成每次请求的 Token 加价。BYOK 由上游直接计费；Standard／Business 每月前 **25,000 美元按目录价计的推理量**免平台服务费，超过部分 **5%**，Enterprise 另议。合同 SLA 列在 Enterprise，不代表全部套餐同样兜底。这是收费安排，不是净利润、实际平均抽佣或留存数据。全面复核再次确认套餐及合同 SLA 的差异；写作比较必须固定套餐、付费主体与上游折扣条件。
- **Cloudflare**：[AI Gateway Pricing](https://developers.cloudflare.com/ai-gateway/reference/pricing/)核心分析、缓存和限流免费，Unified Billing 对购买 credits 收取 **5%** 费用、模型按供应商价计；[BYOK 文档](https://developers.cloudflare.com/ai-gateway/configuration/bring-your-own-keys/)支持自带上游密钥。日志、Guardrails 等可能另收费。同一网关兼有管理与结算，反驳二者必然是两个独立产业层的硬划分。
- **Vercel**：[AI Gateway Pricing](https://vercel.com/docs/ai-gateway/pricing)对基础模型 Token 及 BYOK 标明 **zero markup**，但支付处理和可选能力可能收费，不能说整套服务无成本。新增核对的[《AI Gateway Virtual Models》（2026-10-28）](https://vercel.com/blog/ai-gateway-virtual-models)通过稳定虚拟模型名集中调整上游、回退和数据保留策略，中央设置可覆盖请求层配置，并提供按任务标签归因。**运行时治理也能内置于更大的开发平台，不能只以“有路由／有治理”推定独立收费壁垒。** 供应商特定参数和任务效果仍需验证，不是切换后质量自动等价。
- **百度合同层仍未补齐**：[词元所供应商手册](https://cysuo.com/supplier/manual)首轮只取得搜索索引线索，直接页面没有可读正文；不据片段断言统一佣金、所有供应商评级或百度承担全部推理故障赔付。本轮没有取得可核实的毛利、供应商分成合同和实际赔付。

</details>

**新增真实客户材料（2026-11-14 核验；平台刊登的具名客户采访，非独立审计）。** [OpenRouter／Descript 案例（2026-09-15 发布、9/22 更新）](https://openrouter.ai/blog/case-studies/descript-case-study/)介绍 Underlord 将三个生产 API 集成为一个，同时**保留与 Baseten 的直接商业关系和专属部署，经 BYOK 接入路由层**；预发布模型还可走直接厂商渠道。材料所称从一周以上到一两小时包含原先排队等待，不能当同量工程劳动的净节省。这提供直采与运行时聚合互补的实际案例，不证明客户以后无法迁走或 OpenRouter 净利润。

[OpenRouter／Sentry 案例](https://openrouter.ai/customers/sentry)记录 2026 年 7 月迁移：评估过自建 LiteLLM，但不愿自行运维，保留自身 Anthropic／OpenAI keys 经 BYOK 路由并默认零数据保留，平台承担归因、预算及限制。受访者明确表示迁移**没有改变总支出量**。因此购买理由可以是治理、模型可达性和运维分工，而不是便宜 Token；这是单客户自述，不是对所有企业的效率或留存统计。页面本轮未显示明确发布日期，不以抓取日代替。

**新增独立于平台宣传的技术反证（2026-11-14 核验公开全文，未复现实验）。** [Lin 等《Behavioral Consistency and Transparency Analysis on Large Language Model API Gateways》，GateScope，2026-04-22 arXiv 版本](https://arxiv.org/abs/2604.21083)对选取的 **10 个网关**分析模型行为一致性、多轮上下文、计费和延迟。身份判断来自响应分类，不是密码学来源证明；计费核对依赖网关报告用量与公开价目，延迟测试位置和时间有限，供应商以匿名标记呈现。它支持“接口兼容不等于行为、上下文和账单透明”，**不证明国内市场灰产比例、某命名平台造假或百度验真已有效**；不能猜测匿名映射。模型真实性、采购授权和合同责任仍是三个不同检查对象。

**模型厂商向应用工具层延伸：DeepSeek 的上游整合反例（2026-11-15 核验一手官方资料）。** [DeepSeek 11/13《全家桶应用 API》](https://api-docs.deepseek.com/zh-cn/news/news261113/)确认，`deepseek-flash`（V4.1-Flash）通过现有 Messages／Responses／Chat Completions 接口的参数，使用**服务端执行**的联网／深度思考搜索、PDF／Office／图片输入、网页链接读取及基础安全检查；Search、Fetch、OCR、ASR、TTS 也提供**独立工具 API**。这不是“一个端点内原生拥有全部语音与文档功能”；模型 Token 与搜索／抓取等工具服务按不同口径收费。[DeepSeek 更新日志](https://api-docs.deepseek.com/zh-cn/updates/)显示自研 Search API **10/17** 已开放，11/13 是更广泛的应用工具组合及接口开放，不应全部记为当日首发；“搜索每天处理数亿请求”等规模属于厂商自述，不能替代独立效果或利润审计。[Search／Fetch 指南](https://api-docs.deepseek.com/zh-cn/guides/search/)区分直接返回结构化搜索结果与抓取 Markdown 网页正文；它与模型在对话中调用联网工具是两种不同调用形态。官方 Demo 可证明有复刻方案，不证明生产级稳定性与成功任务成本。

**同类厂商先例与严格可比性。** [OpenAI 2025-03-11 Responses API 官方发布](https://openai.com/index/new-tools-for-building-agents/)已有模型侧 Web Search／File Search／Computer Use 内置工具和服务端编排；[2025-05-21 扩展](https://openai.com/index/new-tools-and-features-in-the-responses-api/)进一步加入代码执行、图像生成、远程 MCP。[Google Gemini API 2024-10-31 官方发布](https://developers.googleblog.com/en/gemini-api-and-ai-studio-now-offer-grounding-with-google-search/)已提供内置 Google 搜索依据与引用。因此“DeepSeek 第一家把模型外能力通过 API 提供”不成立；但各家**功能边界、调用接口、独立 API、费用和可用范围不完全等价**。尤其 OpenAI File Search 是向量存储检索而非直接等同一次性 Office／PDF 文件解析；OpenAI 模型联网搜索工具也不等同 DeepSeek 独立 Search／Fetch 的原始结果接口，不能用“全都相同”替代实测。

**对本卡的条件性增量（本项目推导，非已观测市场结论）。** 模型上游把搜索、抓取和多模态基础工具捆成可收费服务后，第三方如果只转售**单一模型调用或无差异的搜索／解析组合**，差异空间可能收窄；但**多家上游模型比较和故障回退、BYOK／采购结算、跨商家权限策略、供应商透明度、预算控制与 SLA**仍可能支持独立网关或聚合平台的价值。上游工具打包也可能让独立应用更易开发，不等于全部第三方工具、RAG 或复杂文档处理服务将被替代。真正能判定价值迁移的不是“平台开了多少接口”，而是**同一真实任务**下直连上游整套工具与跨供应商聚合／自建组合的成功率、端到端费用（Token＋工具＋重试＋人工纠错）、延迟、质量、数据治理与可迁移性。当前只有一手功能／计费规则与先例，**未做付费调用、同任务横评、客户转化或利润核验**；不能仅凭新闻热度独立成文。

**11/17 新实证｜Hugging Face 将 LLM Inference Providers 路由委托 OpenRouter（双方 2026-11-16 官方公告，本轮核对）。** [Hugging Face《Hugging Face and OpenRouter join forces to make open-weight models easy to run》](https://huggingface.co/blog/openrouter)和[OpenRouter《OpenRouter Now Powers Inference on Hugging Face》](https://openrouter.ai/blog/announcements/hugging-face-inference-providers/)分别确认：Hugging Face 将 Inference Providers 的**文本聊天／视觉语言模型（language-model requests）**从原自建路由切到 OpenRouter，仍保留 Hugging Face Token、用户／组织账单、模型页及已有代码调用方式；新路由跨多家实际上游推理服务，按实时价格、延迟、吞吐与可靠性选择，并在供应商错误或容量不足时尝试故障切换。Hugging Face 提供模型发现、API 用户入口和统一结算展示，OpenRouter 提供**运行时供应商选择、质量监测与回退**，底层供应商仍负责推理。Hugging Face 称覆盖 **80 多家供应商**，这是参与方披露的服务覆盖，不是独立审计的活跃生产使用量。**这是正式产品集成选择**，证据强于纯目录或推测，但不是 Hugging Face 的净成本／利润公开，也未披露合作分账与可解除协议的条款。

**定价、控制与替代成本的关键边界。** [Hugging Face 当前服务文档](https://huggingface.co/docs/inference-providers/providers)显示语言模型经 OpenRouter；供应商价格不加 Hugging Face 额外溢价，允许按模型 ID 指定供应商、`:fastest`／`:cheapest` 策略或在账户设置中关闭供应商。**破坏性变更：语言模型请求不再支持用户原有 Custom Provider API Key**，改由 Hugging Face 账户／组织结算；**图像和视频供应商的自带密钥继续可用**。故“代码不用改”仅指主要模型调用兼容性，不能忽略采购关系、凭据、发票路径和数据处理规则的改变，也不能把这次扩展说成全部音视频推理任务均已迁移。OpenRouter 对其 2026 年 10 月路由改造的**自家线上实验**报告容量错误减少 46%、TTFT（首 Token 延迟）改善 16.9%、吞吐提升 16.3%，但平均每次请求成本上升约 **6.0%**；这是 OpenRouter 自测效果，**不等于 Hugging Face 迁移后已独立测出同样改善或全成本下降**。OpenRouter 此次还宣布可向用户自有 Hugging Face Storage Bucket 导出请求／响应 traces；这是平台间观测数据整合，不表示默认保存或所有模型数据都获用户授权导出。

**对本题的实际增量与反证。** 一家已有模型 Hub、用户入口和自建路由器的大平台主动把**部分运行时职责**交给第三方，证明独立路由的需求不必因上游提供统一 API 而消失，也能与模型发现／账户入口分开；与 DeepSeek 的上游工具整合、Vercel／Cloudflare 的低价内置治理并列，说明**一体化和外包是同时存在的可选组织方式**，不是模型公司注定吞并所有中间层。仍需排除：Hugging Face 是基于合作补贴、长期运维成本、供应商接入广度还是短期战略选择；Hugging Face 无加价不等于 OpenRouter 没有收入，更不等于其有高利润。下一轮只有取得可核对的真实生产用量、合作结算、客户迁移／流失、净节约或各方权限与 SLA 对照，才可判断是否形成可持续独立价值捕获；目前可以论证“分工存在并被采用”，不能论证“抽成／利润池已经形成”。

**Claude Linked Billing（关联计费，2026-11-17 发布、11/18 核验）｜上游直接承接第三方模型用量结算的反例。** [Anthropic 原始公告《Linked billing on the Claude Platform》](https://claude.com/resources/articles/linked-billing-on-claude-platform)、[Claude Platform OAuth 官方技术规则](https://platform.claude.com/docs/en/manage-claude/oauth-apps/organization-billing-connections)和[第三方平台接入帮助说明](https://support.claude.com/en/articles/18467110-offer-linked-billing-in-your-platform)确认：合资格的终端客户通过 OAuth（开放授权）连接自己的 Claude Platform **API 计费组织**，无需交出自己的 API Key（接口密钥）；第三方平台运行请求，可逐请求设定由自己或客户支付，Anthropic 直接向客户计费。客户可按平台设置月度费用上限并撤销链接，平台可查看关联客户模型用量。**主要适用直接向 Anthropic 支付 API 费用的 Claude Console 组织**，并非 Claude 普通订阅额度、云市场经销组织或所有渠道自动可用。Beta（测试阶段）且支持范围有限：客户付款支持 `/v1/messages` 与 `/v1/chat/completions`，**不覆盖 Message Batches 与 Claude Managed Agents**，带单独收费 Code Execution（代码执行）的请求也不能由客户通过此规则支付；不能用“所有 Claude 用量自动由客户付款”概括。若客户不可计费，请求会失败，**不会默认替平台付费**。

**安全、归属与价值捕获边界。** 请求实际运行于**第三方平台的组织**，采用该组织的模型权限、速率、数据保留、加密和服务约定；客户组织的 IP allowlist、零数据保留、客户管理加密密钥等**不会因为关联付款而继承**。所以**账单直接结算 ≠ 工作负载归属客户 ≠ 安全责任自动迁移**，高合规要求须单独审核。平台依旧可以就工作流、治理、可达性与专业服务收费；Anthropic 直接计费则削弱“中间平台必须替客户保管上游 API 密钥并统一转售 Token”的必然性，**并不证明路由／运维价值被消灭，也不证明业务模式已产生新增收入**。官方合作平台名单只证明可用或承诺接入，未披露企业独立使用、净增需求、平台毛利、终端客户流失率。对照 OpenRouter 预付聚合／BYOK、Hugging Face 的统一客户端结算、Cloudflare／Vercel 云端网关治理与第三方平台自收服务费，应分开观察**谁签约、谁支付、谁执行、谁拥有控制权、谁承担责任及收费依据**；上游可以承接部分结算，但是否替代独立渠道，仍待同任务客户与经营证据。

**2026-11-18 新证据｜Perplexity Orchestrator 分开“选模型”与“选同模型推理提供方”（11/17 官方发布）。** [Perplexity 原始发布](https://www.perplexity.ai/en-GB/hub/blog/introducing-orchestrator)及[技术说明《Orchestrator: one API for reliable inference》](https://www.perplexity.ai/en-GB/hub/blog/orchestrator-one-api-for-reliable-inference)显示：它以单一 API／统一供应商账单提供专有与开放权重模型，支持 OpenAI Chat Completions／Responses、Anthropic Messages 请求格式与 SDK；组织可设置项目用量、模型允许列表和支出上限。厂商称**credits 之外没有额外平台费**，这并不等于调用无成本，也不披露实际平台毛利。**同模型提供方路由**依据健康度、容量、延迟，将失败请求重试到同一模型的另一部署；**Routes 自动模型选择为预览功能**，按任务描述选择不同模型或使用默认模型。两层决策不可混同，兼容 SDK 也不保证模型行为完全一致。官方称其自有生产层每天处理来自 **85+ 模型和十余家提供方**的请求，此为内部生产规模，**不是 Orchestrator API 同期公开模型数或外部付费客户规模**。

**效果证据、竞争解释与经济边界。** 技术说明把 **2026-10-04—11-02** 自身流量的请求成功率作为路由佐证，失败口径排除了客户端错误；这是**厂商自行测量**，未提供覆盖不同模型和全部成本的独立横评。与先前的 Hugging Face 向 OpenRouter 外包路由，以及已记录的 **Anthropic Linked Billing（平台执行请求、客户直接向上游支付）**构成反向三角：**路由权、合同签约方、谁付 Token、治理能力与平台服务费**可以不同方式组合。上游或大平台可将路由和结算打包、且标示无单独平台费，是独立平台收费的竞争反例；但多供应商维护和同模型故障恢复又是可供购买的具体服务。仍须同质量约束的端到端费用、请求恢复、迁移成本、分账、净利润和留存来判断独立价值捕获；**本轮未实际调用 API、核算供应商合同或生产验收**。Anthropic Linked Billing 已于本日另一轮补证，本次仅作引用，不重复新建材料版本。

**2026-11-19 核验｜DeepSeek 模型端搜索免单独计费，独立 Search／Fetch 仍收费（11/18 12:00 北京时间生效）。** [DeepSeek 官方《模型 & 价格》](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/)写明：调用模型触发的服务端文字搜索／网页抓取自北京时间 **2026-11-18 12:00 起不再另外计费，只收模型 token**；所列入口包括其联网工具、Anthropic API `web_search` 和 Responses API `web_search`。与之不同，[独立 Search／Fetch API](https://api-docs.deepseek.com/zh-cn/guides/search/)仍按**成功请求次数**收费，文字 Search 与 Fetch 均为**人民币 5 元／1000 次**；不能写成“DeepSeek 所有搜索 API 免费”。该日期与金额来自当次可读官方价格合同；未验证实际账单、历史调价差额或长期价格承诺。

**对既有核心论点的真实增量。** 11/13 本卡已证明模型上游开始直接**提供**搜索、抓取等工具；此轮新增的是**模型厂商可以通过 token 收费打包工具请求，而把获取独立结构化搜索结果／抓取内容的 API 继续单独收费**。因此“上游工具存在”与“上游如何抽取收入”不再混为一层：直接独立网关若只转售同质的模型内联网调用，单独收费空间可能受到挤压；跨上游模型选择／回退、原始结果控制、预算策略、隐私、透明度、责任 SLA 仍可能有实际付费价值。与 Hugging Face—OpenRouter 实际路由外包、Perplexity Orchestrator 统一账单、Anthropic Linked Billing 终端直付构成竞争组织方式对照。判断是否真的迁移利润，仍须同任务质量约束下核验模型端搜索／独立工具 API／第三方网关的**端到端费用、重试、人工纠错、成功率、独立客户采用及净利润**；本轮未调用付费 API 或做供应链审计。维持“可进大纲”的条件性成文范围，不重新建立同题卡。

<a id="blog-api-data-security-together-20261122"></a>

**2026-11-22 新证据｜Together AI 11/21 原始安全公告证实提示词样本被第三方下载。** [Together AI CEO Vipul Ved Prakash《Security event: Prompt leakage for requests in June and July of 2026》](https://www.together.ai/blog/security-event-prompt-leakage-for-requests-in-june-and-july-of-2026)承认：公司为常规软件测试**经授权收集**部分 serverless 推理请求的提示词样本，存入**私有 Hugging Face 仓库**，主要涉及 MiniMax M3、GLM-5.2、Kimi K2.6 的 **2026-06-24、07-04、07-08、07-14** 请求。开发公开 GitHub `xorl` 仓库期间，**AI 编码 Agent 提交了私有仓库访问凭据**。自动扫描虽发现并回滚提交，但在暴露窗口内，未经授权者已取得凭据并**实际下载**样本，搜索并测试其中其他服务凭据；其中 **5 个被测试的凭据为 Dragos 实验金丝雀**。这是一条有厂商承认的事故链：AI 开发代理／凭据进入公开提交 → 私有测试样本仓库暴露 → 历史推理提示词被取走。不能误写为“推理模型自行泄漏全部用户提示词”，也不等于全部服务商都遭入侵。Together 表示已请外部机构取证并与执法方协作、尚未发现这次事件以外的额外泄露、目前没有理由认为下载内容进一步传播；**受影响客户数、样本数量、敏感个人信息或其他客户数据范围仍在调查**，没有独立证据保证数据已经彻底销毁。

**整改、研究背景及不同事故的证据界限。** Together 官方披露的动作包括短期／最小作用域凭据及可用时无密钥认证、对全部 PR 检测凭据、更新 AI 编码 Agent 开发流程、将 **ZDR（零数据保留）设为新账户默认值**。不能把“新账户默认”写成旧账户自动追溯修改，也不能仅据此次**获授权测试样本的存储**断言违反了受影响客户的 ZDR 合同。[Dragos 首席研究官 HD Moore《Three breaches, endless leaks: Your AI supply chain needs canaries》（11/19 原始研究）](https://www.dragos.com/blog/ai-supply-chain-security-canary-tokens)在五个月内投放近 **200 万条**带独特测试凭据／URL 的请求并观察被访问痕迹，揭示部分推理供应方及转售商风险；**200 万是主动测试规模，不是 Together AI 的泄露数，Dragos 未在原文公布三家受害提供商具体名称**。[OpenRouter《Data Processing Incidents on Inference Providers》（11/22 官方响应）](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)说明其**未发现自身系统被入侵**，已下架三家提供商、移除 **125 个端点**的 ZDR 资格并通知潜在受影响客户；这些是推理平台主动处置的另一个证据，不等于三家都因 Together 事故被下架。

**对本卡的反证、已发表文章去向与可检验条件（项目判断）。** 既有 GateScope 关注 API 网关响应、账单透明度；此次事故补上**底层提示词的实际流向、授权留存、测试样本仓库和开发／CI 凭据供应链**这一曾缺少的真实失败路径。应分别检查客户端→分发网关→实际推理商→日志／测试仓库的处理主体、各跳 ZDR 与合同例外、内部人员／AI 编码 Agent 对凭据的访问和公有提交保护、发现后凭据撤销与客户通知。**可信路由与透明安全控制可能成为独立中间层的成本和服务价值，但未证其产生单独溢价或持久利润**。与已发表[《企业引入大模型 API，数据真的安全吗》](posts/enterprise-ai-data-security.html)重叠的是既有的厂商侧／员工侧风险分类；这次新增**供应商自身用 AI 编码 Agent 开发引发真实客户提示词暴露**，只作为旧文后续证据和本卡商业安全反证，不新增同题研究卡、不修改旧文正文。下一次有官方客户通知、外部取证、合同披露或赔偿结果时，可核实具体客户分母、ZDR 适用边界、责任归属与补救，不将当前未披露内容猜成已证实。未做真实客户日志访问或安全渗透测试。

**2026-11-26 安全与采购对照｜OpenAI Private Inference 进入少量客户测试，仍为 API Preview。** [OpenAI 官方《Private Intelligence》产品页](https://openai.com/business/private-intelligence/)、[兴趣登记页](https://openai.com/form/private-intelligence-interest/)及[2026-09-29 DevDay 官方介绍](https://openai.com/index/devday-2026-recap/)明确区分：**ZDR（零数据保留）**控制符合条件的 API 工作流在处理完成后是否保存提示词／响应；**Private Inference（私密推理）**拟通过 confidential computing（机密计算）及可验证控制保护模型处理**期间**的输入／输出；**ZDR 配合 Private Safety Processing**则针对自动安全审查与员工明文访问控制，是另一个独立机制。OpenAI 当前 Private Intelligence 页面明确标识“API Preview”；[Sam Altman 2026-11-25 本人公开发言](https://x.com/sama/status/2125638790593274259)称**正与少量客户进行 Private Inference 测试**，未给出试点客户、具体模型、价格、可用规模或公开发布时点。本轮可读的官方材料确认的是**产品设计目标和少量客户测试状态**，不是已完成覆盖全部推理路径的独立安全认证；不要把 Private Safety Processing 的隔离机制混写成 Private Inference 已验证的实现细节。

**与 Together AI 事故及既有价值捕获问题的分工。** Together AI 是**开发 Agent 暴露访问密钥导致历史提示词样本被实际下载的已证事故**；Private Inference 是**供应商试图减少推理运行期间明文可访问性的预览机制**。ZDR 不保证推理中无法访问明文，Private Inference 不自动解决日志、测试样本仓库、连接器、工具输出及用户侧存储，机密计算也不是无条件免于配置失误、供应链攻击或侧信道风险。采购前应取得可独立审计的**CPU/GPU 与模型执行边界、密钥生命周期、代码／固件测量与远程证明、客户验证的配置、故障降级、支持模型和地区、日志／安全审查例外、数据子处理方及合同责任**，并明确哪些能力实际上可以从客户侧核验；**本轮没有获取足以完成这类审计的技术证明或服务合同**。原[《企业引入大模型 API，数据真的安全吗》](posts/enterprise-ai-data-security.html)已讨论供应商与使用方两类风险，本卡仅补“运行时机密性 vs 处理后保留 vs 安全审查”三个正交控制层，研究它们能否形成客户可支付的风险削减价值；**没有证据证明已产生新增渠道利润或通用可信保证**。仅原位补证，不新建同题卡，不修改已发布正文或采购排期。

**商业条件与最强竞争解释（本项目推导）。** 独立平台可持续收费，需要其跨供应商选择、运行控制、可信比较和责任服务产生的客户收益，在相同质量与风险约束下超过平台费用和额外依赖；还需服务可重复交付，不能每个客户都重新投入等比例人工。Descript／Sentry 说明独立客户即使直签上游仍可购买第三方路由；Hugging Face 进一步证明已有自建路由与平台入口的企业也会把语言模型路由交给外部专业服务，但其经济条件尚不公开。Vercel／Cloudflare 说明同样需求可由云或开发平台低价内置；DeepSeek 说明模型上游也开始自行整合搜索、抓取与基础多模态工具，进一步增加独立中间层的替代选择。供方独有模型／专属算力、客户已有大额合同和权限要求会限制平台路由空间；平台自己的配置、日志、策略或数据若不可迁移，也可能增加客户锁定成本。**这是一组可检验条件，不是平台必胜或“越靠近入口越赚钱”的定律。** 反向指标包括客户绕过平台、治理能力被无加价替代、同等服务下付费溢价消失，以及高增长调用量未转化为净收益。

**成文边界与成熟度修正。** 原问题“能否成为独立价值层”保留，回答收敛为**哪些真实需求支持独立服务、哪些替代选择限制其收费与议价**，不是改成功能科普。新增具名客户、Hugging Face 实际生产服务链路整合与治理竞品，已足以支撑条件性分析和反向比较；此前将长期利润／留存缺失一律视作进入大纲的阻塞过严，现予修正。**“某平台已形成持久高利润”“百度已规范行业”“国内灰产比例”仍不能写**；这些更强结论仍须长期客户留存、净收入与成本、履约和合法供应链证据。

**历史增量与大纲候选。** 本轮重读[价值捕获篇](posts/ai-innovation-value-capture.html)，其已有“互补资产不等于议价权、替代选择限制回报”的一般论证；[产业史首篇](posts/ai-industry-history-mechanisms.html)已有发现和路由的瓶颈迁移判断。本题只最小承接，新增具体的**采购／结算权、运行时选择权、治理控制与责任**如何拆开、由谁组合，以及客户为什么既直采又买路由。可按“为什么都提供 API 却不是同一种生意 → 直采与聚合怎样共存 → 客户究竟为何付费及零加价反例 → 验真、授权与责任边界及价值捕获条件”形成大纲，不重复两篇产业史通论。与[BR-20260930-01](#br-20260930-01)企业软件采购增量保持分工。

**下一步与责任。** 将 Together AI 已确认数据事故加入模型分发价值的采购／可信治理对照；今后比较跨服务路由时不仅看价格和成功率，还要核实每一跳提示词的处理主体、日志／样本保留、ZDR 实际执行、凭据失效及事故通知成本。当前单题可直接交商业条件分析的大纲确认稿，无须作者再批准公开检索；批量维护不自动启动正文或调整系列位置。正式写作前按当前方案核对必要事实时点；将 Hugging Face 的代码兼容性、实际供应商切换、禁用供应商选项、Custom Key 退场与账户结算变化共同纳入用户迁移成本，而不是仅记录“合作数量＋1”；把 Linked Billing 的**直接付费客户资格、请求承载组织与计费端点限制**纳入采购／治理分工对照，避免把 API Key 消失误写成平台不再负安全或服务责任。若要判断 Hugging Face／OpenRouter 价值捕获或 DeepSeek 对独立网关份额的影响，须补同任务、同质量约束下的直连／聚合总成本、实际采用、合作结算与留存数据；不因一个合作或一个工具发布就重判行业利润格局。净利润、长期留存、百度合同与赔付仅在出现可核实经营／合同材料后重访，不无限追加品牌名单。没有付费调用、压力测试或独立审计，不以客户采访代替这些验证。

<a id="br-20261113-02"></a>

### BR-20261113-02｜AI 时代，什么时候该用聊天，什么时候该保留其他界面？

**创建：2026-11-13｜内容更新：2026-11-28｜状态：已发布（GitHub Pages 部署成功；独立线上 HTTP/视觉验收未完成）。** **发布分类已确认「产品」**，不是「实践」：触发来自作者真实工作交流，但当前主要研究对象是产品任务、界面组织与交互选择；文章类型为产品分析／设计决策方法，当前标题与六章大纲、写作前认知增量反馈及终稿均已获作者确认。正式 Markdown 源稿为 `docs/blog/ai-chat-vs-other-interfaces.md`；旧 draft 已按 SOP 迁移并删除，正式 HTML、metadata、RSS、sitemap 与预览跳转页已同步。

**作者原始触发与重点（2026-11-13，当日工作交流；第一手个人观察，不是已发表用户研究）。** 作者此前倾向思考「聊天会替代多数软件入口」，实际讨论产品设计时发现**卡片、列表、表格在信息密度、横向比较和操作可见性上可能更有效**，不应为了 AI Native 全部改为 Chat。更具体的疑问是：用户重新打开聊天产品，往往先看到**过去的回答／当时生成的表格**，还要发送新请求才得到当前状态；而支持实时更新的看板打开就可看到待办和异常。作者同时观察到**许多手机 App 在首页或一级导航增加 AI 助手入口，却保留原来浏览、卡片、搜索和商品／业务对象的呈现**。要避免两个误读：①该现象不是「所有聊天技术无法自动刷新」的证明；②「许多 App」来自作者观察，不是本轮已经统计过的全行业比例、产品策略共识或效果验证。作者要求兼顾 **B／C 端、模块与行业、任务形态、用户专业程度等不同维度**，不是写一篇只适用于企业看板的文章。

**2026-11-23 作者事实用词纠正。** 文章中的第一手产品场景应称为「质检产品／质检规则／质检任务」，而不是「审核产品／审核规则／审核任务」。当前未发布正文与图文预览均已按作者明确指令更正。相关已正式发布的历史文章仍保留旧称，未在本次局部修稿中自动覆盖；将来复用此案例时以作者最新明确纠正为准，并把历史发布页的用词勘误作为单独维护问题处理。

**独立核心问题与当前研究假设。** AI Native 不必预设 Chat First／Chat Only；**如何根据用户任务的行动方式、当前信息状态与控制要求，决定默认界面、AI 入口位置、呈现方式和行动路径？** 理论分析采用 Norman 的行动模型作为观察镜头，而不是把界面分成四类：1984 年四个宏观阶段为意图形成、行动选择、执行和结果评估；1986 年进一步拆成七个活动，细化目标、意图、行动规划、执行、感知、解释和评估。实际活动可能跳序、重复或被事件／数据触发，因此持续监控不能硬塞成“执行之后的结果评估”。Chat、浏览、菜单、卡片、表格、Dashboard、画布和 Agent 都可能跨阶段协作，不与阶段一一绑定。信息密度、状态新鲜度、操作频率、用户熟练度、风险、可逆性和权限是贯穿不同任务的设计条件，而不是另造固定数量的交互阶段。过去「全局／模块／字段嵌入」描述入口作用范围，不自动决定数据读取和修改权限：权限仍取决于主体身份、对象、风险和实际授权。B/C 是重要观察维度，但不是静态地将 B=看板、C=聊天；娱乐／购物中未形成目标的浏览、个人财务状态跟踪、高频专业操作与创意探索，都可能跨端出现。

**经公开来源核验的产品对照（2026-11-13；11/14 未逐项重验），区分入口存在与用户效果。** ①[美团官方「我们的科技」](https://www.meituan.com/technology)明确说明用户可在**美团 App 底部点击「小团」按钮**，而独立 AI Agent「小美」为另一个 App；[美团 App Store 更新记录](https://apps.apple.com/cn/app/%E7%BE%8E%E5%9B%A2-%E9%97%AE%E7%BE%8E%E5%9B%A2-%E9%83%BD%E5%AE%89%E6%8E%92/id423084029)又披露首页小团入口、原有外卖／优惠／首页小组件的持续并存。这证明一个成熟 C 端产品**增加一层 AI 入口而非完全删掉既有功能表面**，不证明一定是商业最优。②[Amazon《Meet Alexa for Shopping》（2026-05-13 版本）](https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant)说明原 Rufus 已改称 Alexa for Shopping，用户可在 Amazon Shopping App／网站**主搜索栏、搜索结果与商品详情页**使用 AI，仍保留原有商品浏览和购买路径；不是仅一个独立聊天一级 Tab。③[Walmart《Meet Sparky》（2025-06-06）](https://corporate.walmart.com/news/2025/06/06/walmart-the-future-of-shopping-is-agentic-meet-sparky)将 **Ask Sparky 按钮**嵌入原有购物 App；[2026-10-30 更新](https://corporate.walmart.com/news/2026/10/sparky-shopping-assistant-expansion)继续展示提问／拍照、购物清单和购物车的联动。三个案例有不同入口层级，不能被概括为「所有手机 App 都新增 AI 一级栏目」。**这里只核对官方可用机制，未进行同版本同地区截图审计、使用转化或行为效益比较。**

**研究证据与重要反证（2026-11-14 核验原文与关键结果页）。** [Microsoft Research／CHI 2024《DynaVis》](https://www.microsoft.com/en-us/research/publication/dynavis-dynamically-synthesized-ui-widgets-for-visualization-editing/)将自然语言编辑与可持续使用的 UI 控件组合；24 人研究支持该可视化编辑场景的偏好，不能外推全部任务。本轮再次核对研究者原始介绍：控件是在语言编辑后生成并持续可用，故“聊天或 GUI 二选一”本身不是唯一架构，偏好证据也不等于生产率实验。[ACL Findings 2026《Generative Interfaces for Language Models》](https://aclanthology.org/2026.findings-acl.74/)的 [PDF，表 1—2／印刷页 1504](https://aclanthology.org/2026.findings-acl.74.pdf)使用 428 名独立评判者作成对输出偏好评估：对 Claude 3.7，GenUI／聊天／平局为 **84%／12%／4%**；对 GPT-4o 为 **69%／30%／1%**。数据分析和复杂 AI／ML 类别偏好不同，后者 GenUI 为 50%。因此把旧“最高 72% 提升”改成明确分母的偏好结果；**这不是任务时间下降 72%、长期生产率或固定看板普遍优于聊天的证据。** ACL 数值沿用前轮图表核验，本次未重看全部 PDF。

<details>
<summary>监控任务对照及证据质量警报：不能只引用摘要</summary>

[Amirkandeh、Reilly《A Comparative Evaluation of Natural Language and Dashboard Visualization Interfaces for Data Monitoring Tasks》](https://cs.uwaterloo.ca/~dvogel/gi2026/papers/1054b.pdf)为 GI 2026 托管作者稿，首页面存在年份和 DOI／ISBN 占位信息，正式版本元数据仍需核实。前轮阅读方法、结果并查看 PDF 第 1、5、7 页：24 名学生在鱼场监控任务中作交叉、顺序平衡比较，结果整体支持看板更快，但不能代表真实专业操作者。**摘要写心理和时间负担均更高，正文 §4.4 的 Bonferroni 校正后却只有时间负担显著；不能照抄“心理负担显著更高”。** 正确率与 SUS 未见显著差异，不等于证明两者等效；部分任务用时差异也不显著。该稿只作有限辅助证据，不承担跨行业设计定律。

</details>

**11/14 新增一手评测：Deepnote《Agent Initiative Benchmark》（11/16 复核计量边界）。** [研究报告与方法、逐模型结果](https://deepnote.com/research/benchmark)使用合成公司 **PageMantle**（六年互相关联的记录、11 个模拟服务，任务主要始于一个月的 Slack 对话），对 **12 个模型**各做 **50 个**工作情境：**40 个需要帮助、10 个应保持沉默**。模型在**同一提示、工具、快照和 180 秒模型响应时间预算（不含工具执行时间）**下执行，由两名 LLM 评估器打综合分（0—10）；这评测的是固定 Harness 下的**模型表现**，不是不同交互界面或真实企业生产力的 A/B 实验。报告称跨模型需要帮助时约 **9/10** 会发消息，但不该介入时平均约 **6/10** 才保持沉默；同一模型无谓介入的模型响应耗时与模型费用，均约为正确沉默的 **1.8 倍**；耗时不含工具执行，费用是评测当时记录的模型支出，不是实时价格或包含用户打扰的全成本。其中一些“插嘴”消息事实准确、位置也对，却是在已解决的事项上重复提醒，故**仅检查生成内容质量不足以衡量主动交互效果**。关键可验证变量是**是否真有未解决的问题、该何时提醒、提醒到哪个频道／线程、是否能准确保持沉默以及打扰全成本**，而不只是模型能否提出建议。

**Deepnote 证据边界与产品推论。** 这是合成公司、固定快照、单一 Slack 输出通道下的模型基准，不是 UI 对照或真实企业生产力实验。11/17 补充独立审计 [Honesty.Tools 对公开 harness 的复核](https://www.honesty.tools/blog/agent-initiative-silence-reading-note/)：公开 judge prompt 会把 180 秒无消息超时按 `finish_task` 评分，因而“保持沉默”汇总值可能混入未能及时响应；Gemini 的 10/10 沉默结果按公开计数全部对应超时这一点可由聚合数字推出，但并非逐条 trace 证据。其余模型不能据此一概推断；每次运行的 stop_reason 未公开。故本篇不把“模型平均只有六成能正确沉默”作为确定事实，只把该基准作为主动式交互必须衡量“是否需要介入、是否误打扰、是否漏提醒、是否因超时未响应”的候选证据，并明确测量不确定性。它支持区分后台持续监控、异常提醒、用户主动打开看板与聊天发问，但不能证明主动提醒的真实生产力效果。与 [BR-20261010-01（成功任务与全成本）](#br-20261010-01)共享评估维度，原始证据只在本卡记录一次。

**2026-11-25 交互形态新增反例｜Claude Artifacts 支持 Install as app（11/24 Anthropic 一手公告）。** [Anthropic《Turn artifacts into Mac and Windows apps》](https://claude.com/resources/articles/install-as-app)明确：用户可先在**聊天中描述、生成和试用交互式 Artifact**，再于 Claude for macOS／Windows（Beta，分阶段向各套餐推广）安装为**有独立图标、独立窗口、可共享的桌面应用**；底层 Artifact 被编辑后应用会同步更新，运行时可继续调用 Claude 和已获连接器。它展示了「聊天用于**生成／修改能力**，稳定窗口／通知／菜单栏用于**高频使用和主动状态呈现**」的两段式产品路径；但不是脱离 Claude 的原生离线软件：**打开仍须联网并登录 Claude**，模型调用计入原账户限额，**Claude Docs、Slides、Sheets** 不在支持的安装类型中。企业可控制是否启用：Team 默认启用但全访问关闭，Enterprise 需管理员开启，HIPAA-ready 组织和混合部署不适用。

**权限与维护条件（此处是产品机制，不是生产安全验证）。** 官方分**默认浏览器级、通知／全局快捷键等应用权限、执行程序与读写／删除本地文件的完整电脑访问**三级；高权限限于本人制作，或企业内有资格的同组织创建者。每次安装版本改动原则上重新授权，但外部网站载入的代码可能不触发新的提示；Anthropic 明言**安装前不会代为逐项安全审查**，因此“长期可更新”与“稳定／可信版本”可能冲突。不能把「更新后重新提示」当成所有外部代码变化都被管控，或把安装视作通过商店审核。研究若比较用户长期收益，应记录重新打开到获得最新状态的时间、是否自动刷新、界面信息密度、通知误触发、工具／系统权限风险、更新后是否保持使用习惯，以及在线服务退出／迁移成本，而非只比较创建 demo 的时间。

**与已批准正文及旧文的边界（本项目判断）。** 该实例直击原卡已有的**入口选择／实时状态／持久界面**问题：AI Native 并不要求 Chat Only；用户可以先用自然语言创建工具，再在固定的桌面界面持续使用。同时不能偷换为“模型已经生成独立、可离线分发的原生桌面程序”，也不能据功能发布假设留存或生产率改善。已发布[《AI 正在把“使用软件”和“操作软件”拆开》](posts/ai-software-operator-shift.html)主要研究谁负责操作正式业务对象，本卡只关注**生成入口与日常交互形态的选择**；[BR-20261101-01](#br-20261101-01)研究生成后如何编辑和控制产物，本卡不复制其完整版本管理路线。2026-11-26 作者已明确同意将有实质价值的新材料纳入当前稿并全面检查；本例经 Anthropic 公告原文重新核验后用于第六章，替换原来的动态界面推测，区分界面的生成与持续使用，并保留联网、账户、权限及长期效果未知的边界。未扩写会议产品、MCP 或 Agent 价值评估分支，六章主线不变；仍待作者终稿确认及单独正式发布授权。

**反向条件与收敛判断。** 聊天可以绑定自动刷新的持久卡片，旧数据首先要检查状态管道而非归咎于语言；主动 Agent 可能减少需浏览的信息，但也可能漏报；无明确意图的逛购不应强迫用户先提问；专业重复操作需要稳定布局和无障碍，动态重排会增加学习成本。**成文主线收敛为“表达、观察／比较、当前状态、执行验收可以使用不同交互方式”，不是聊天与 GUI 二选一。** 模糊探索、约束表达可优先检验语言入口；并排核对、持续监控和重复精细调整可优先检验稳定界面；这是有来源支持的产品取舍框架，仍需按具体任务验证。

**2026-11-17 框架与原文校准（已获修订大纲与写作前认知增量确认，正文写作已授权）。** 此前“表达意图／感知与比较／当前状态／执行验收”是研究中自拟的产品职责归纳，不是业界公认四分类；[Norman 1984《Stages and levels in human-machine interaction》](https://www.sciencedirect.com/science/article/pii/S0020737384800541)提出 *intention → selection → execution → evaluation* 四个宏观阶段，但 selection 指把意图转换为当下可行的行动和命令，不等同于所有信息比较；Norman 明确称这些阶段是分析近似，而非边界清晰的心理状态。[Norman 1986《Cognitive Engineering》](https://cel.cs.brown.edu/pdf/norman-cognitive-engineering.pdf)将其细化为七个活动，并说明活动会跳序、重复；持续监控可能由事件或数据先触发观察、诊断，再形成目标和意图。本文采用四阶段作为高层分析地图、七阶段用于解释观察与评估的内部机制，不将其作为界面分类，也不宣称穷尽所有任务。Chat、浏览、菜单、卡片、表格、Dashboard、画布和 Agent 都可能跨阶段协作。状态新鲜度、持久视图、信息密度、操作频率、专业熟练度、风险、可逆性和权限是跨阶段设计条件。[CHI 2024 DynaVis](https://www.microsoft.com/en-us/research/publication/dynavis-dynamically-synthesized-ui-widgets-for-visualization-editing/)为自然语言生成可持续编辑控件提供特定可视化任务证据，24 人研究不证明普遍效率优势。

**研究证据复核与修正。** GI 2026 鱼场监控对照研究采用被试内设计，24 名来自不同专业的学生均使用两种界面，且此前没有鱼场数据经验；两种界面使用同一数据集，任务由行业专家参与验证。研究报告看板在 180 秒内任务完成率为 87.7%，聊天界面为 70.5%；正确率和 SUS 差异不显著，总体完成时间差异显著，10 项任务中经 Bonferroni 校正后只有 3 项任务的时间差异仍显著。NASA-TLX 六个维度中只有时间压力显著，不能把摘要中的心理负荷差异写成显著。访谈反馈还显示参与者倾向用看板查精确值、快速点击，用聊天做自定义比较与探索；这只是该任务中的用户反馈，不是普遍规律。[论文原文](https://cs.uwaterloo.ca/~dvogel/gi2026/papers/1054b.pdf)的 DOI／ISBN 仍有占位符，引用时注明会议论文公开稿元数据限制。ACL 2026 GenUI 研究有 428 名独立评判者，每个比较由三名评判者投票；GenUI 对 Claude 3.7 纯文本聊天基线的总体偏好胜率为 84%，对 GPT-4o 为 69%，但这是成对界面偏好，不是生产率实验；评判者均为美国英语使用者和日常 AI 聊天用户，不能直接代表所有地区和专业群体。[论文 v2](https://aclanthology.org/2026.findings-acl.74v2.pdf)。Deepnote 主动性基准的“沉默”汇总值存在超时混淆风险，详见前段独立审计；不把它作为确定的模型静默能力比例。

**作者确认与正式发布（2026-11-28）。** 作者已明确确认终稿并授权正式发布。正式源稿由 `drafts/blog/ai-chat-vs-other-interfaces.md` 原位迁移为 `docs/blog/ai-chat-vs-other-interfaces.md`，正文与两张 SVG 均保持批准版本；旧 draft 删除。`posts-meta.json` v4 已按最终正文冻结 category、tags、topics、concepts、share_quote、relations 与 inline visuals；正式 HTML、canonical、OG/Twitter、JSON-LD、RSS、sitemap 均同步生成。旧预览 URL 保留为 noindex 跳转页，指向正式文章。发布提交 `8c9068d2e0a3db54622beb75ef1c608203f81a58` 对应 GitHub Pages workflow [#46121150320](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46121150320) 成功，仓库检查、public artifact 构建与 smoke check 全部通过。**独立线上 HTTP 200、目录实际点击和部署后人工视觉验收未完成**：当前访问环境无法解析该站点域名，浏览器连接也不可用；不将部署成功冒称为这些项目已通过。

**2026-11-18 图文预览流程复核与实际交付。** GitHub 当前 SOP v57 与 [发布级图文预览规范 v1.5](governance/blog-preview-release-spec.md) 已明确：首次完整审阅应以正式模板带图网页呈现；[VISUAL_GUIDE v2.1](../VISUAL_GUIDE.md) 不机械要求固定图量。此前只交付 Markdown 并称为首版属于执行偏差。作者已单独授权公开 noindex 预览，并要求加入开篇图。当时唯一 Markdown 工作稿为 `drafts/blog/ai-chat-vs-other-interfaces.md`，新增开篇互动场景 SVG `interaction-surfaces.svg`、Norman 循环／事件触发 SVG `action-cycle.svg`；两图和正文均登记进入相同的[未发布预览](https://marktian-long.github.io/tools/blog/previews/ai-chat-vs-other-interfaces.html)。GitHub Pages 在 commit `6bf2a4d14cfd964a6338478daa251803e3f26fb7` 上的部署 run [44243091955](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/44243091955) 成功，公开构建产物包含页面和两张 SVG，图片资产检查 24/24 通过。已下载该成功部署的构建产物，在本地隔离浏览器通过桌面／手机、浅色／深色实际渲染，确认图片加载、无页面级横向溢出、文章六章、标签和参考资料展开；但网络工具仍无法直接打开线上 URL，线上独立人工视觉验收不冒称完成。当时仍是未发布审阅预览，不写入正式文章索引；该预览地址于 2026-11-28 正式发布时改为 noindex 跳转页，指向正式文章。项目指令对“首版审阅默认带图”应修正文字与当前 SOP 对齐，GitHub 治理规范无须因此重复修改。

**与已发表文章及现有研究卡的边界。** 已发表[《当 AI 开始主动找你：下一个软件入口，会是用来排序 AI 请求的那一层》](posts/ai-arbitration-layer.html)已经论证主动触发与请求排序层；Deepnote 是该**已发布主题的后续评测证据**，而非“主动 Agent 需要新入口”这一旧论点的全新立项理由。本卡只有在**提醒／沉默如何与持续状态及任务界面组合**时才引用，不重写旧文。已发表[《AI 正在把“使用软件”和“操作软件”拆开》](posts/ai-software-operator-shift.html)已经讨论局部／对象／全局 AI 入口、正式对象和状态、权限以及观察／恢复；本题**不能再写成「GUI 不会消失」或「AI 入口应该放哪里」的同义重复**，独立增量是**任务层面的交互范式选择、默认感知与持久界面的产品价值**。与[BR-20261101-01（界面生成与持续编辑）](#br-20261101-01)分工：那张卡研究 AI 生成／编辑界面和创作产物的控制，本卡研究**应何时采用这些界面、何时保留稳定 UI**；与[BR-20261009-01（多人 Agent 工作组织）](#br-20261009-01)分工：前者研究工作如何被协调，本卡研究个人／群体在不同任务中如何交互。历史[BR-20260930-03（已归档，合并承接的泛产品设计价值）](#br-20260930-03)已因缺乏独立增量结项；如本题最终只能回答旧文已回答的内容，应**归档并说明承接或关闭原因，不能凭新卡重复发文**。

**成文边界、缺口与下一步责任。** 现有产品机制、混合交互研究、Deepnote 主动性评测与反例足以进入上述限定范围大纲，不以补齐所有行业实验为统一门槛；不能宣称看板普遍优于聊天、主动提醒已显著提升生产力或框架已被全面验收。**AI**组织 B 端监控、C 端探索、专业高频编辑三个任务对照，并区分偏好、完成质量、时间和状态新鲜度；**作者**仅确认正式范围、文章类型与大纲。纯聊天、固定 GUI、聊天＋实时卡片、生成式 UI 的同任务实验仍是未执行方案：控制模型、数据刷新和权限，记录首次看到有效状态的时间、漏项、横向比较准确率、误提醒率与漏提醒率、打扰／处理成本、人机总成本、重新登录恢复成本及长期稳定性。声称定量提效或普遍胜负时这些才成为阻断证据；不默认购买账号、招募用户或开展真实实验。

<a id="br-20261113-01"></a>

### BR-20261113-01｜当 AI 成为会议参与者，Claude Meetings 会怎样改变会议产品？

**创建：2026-11-13｜内容更新：2026-11-14｜状态：可进大纲（会议产品机制与工作成果流的比较；效率、留存与替代判断待实测）。** 11/13 用户明确要求将 Claude Meetings 从 [BR-20261009-01（Agent／任务／成果的工作组织）](#br-20261009-01)拆成独立产品研究卡，并提出与腾讯会议等成熟产品对比；同时联想到已发布 Claude Design／Figma 文章，询问 Claude 最近的 Office 式产品群。新闻触发：Claude Whiteboards／Sheets／Data 11/10 发布，Claude Meetings 11/12 发布；研究卡首次创建与资料核验均为 11/13，不把入库日写成发布日期。**此卡是研究问题，不是已确认的文章标题或大纲。**

**核心问题与用户重点。** 当 AI 从会后纪要助手变成**会中可见参与者和协作成果的共同创建者**，视频会议产品的价值、边界和交付方式会怎样变化？应该比较 Claude Meetings 与腾讯会议等已有成熟产品，不只比有没有纪要、AI 问答或白板，而要回答**会议开始前的 Context → 会中讨论和共同修改 → 人类确认正式决策 → 会后追踪与业务系统写回**整条任务链谁承担。要先确认**产品并非同一层竞争**：Claude Meetings 目前依附 Google Meet，是叠加在视频通话上的 AI 协作层；腾讯会议自身是完整会议平台，同时已提供 AI 纪要、AI 小助手、腾讯文档及外部 Agent 接入。对照应以**完成相同业务任务**为单位，而非以「哪家会议软件功能更多」给出胜负。

**当前产品判断（待验证）。** Claude Meetings 的不同起点是：会议中直接生成文档、白板、行动项，组织内成员在同一会议成果空间编辑，减少「讨论→纪要→迁移到专用工具→再配置任务」的多次搬运；腾讯会议等成熟平台则可能通过视频入口、既有多人协作、会议治理、企业账号及外部连接器延续价值。二者也能互补：现阶段 Claude Meetings 就运行在 Google Meet 内，并非自行替代会议基础设施。**AI 生成草稿、会中被讨论和成为权威正式决定，是三个不同状态**；谁能编辑、撤销、分派、审批和追责，是产品设计的关键，而不是预设 AI 一定替代主持人、会议或独立文档。11/14 进一步明确：**同一个产品在纯内部会议与含外部来宾的会议中，不一定提供同等共创能力；比较必须固定参会者身份和授权边界。**

**关键一手产品证据。** （一）11/13 已核的 [Anthropic《Introducing Claude Meetings》](https://claude.com/resources/articles/claude-meetings)确认其作为 Google Meet 的 AI 协作层；11/14 再读[官方使用文档](https://support.claude.com/en/articles/18325154-use-claude-meetings)，不把发布文案当效果实验。Team 默认启用、Enterprise 需所有者开启；当前 Beta 不支持 ZDR、HIPAA-ready 或 CMEK 组织。含外部来宾时，Team 默认允许、Enterprise 需另行开启；允许加入后 Claude 可听会记笔记，**不在 Meet 聊天回复，外部来宾不能访问内部会议成果页**。这取代旧卡笼统的“默认对外部来宾保守加入”说法。**工具使用按提出请求的各成员自己的连接器及其授权执行，而非所有参会者共用最初添加 Claude 的人的权限；首次工具授权可延续，语音请求仍需逐次确认发言者身份。** 组织另可关闭会议中使用成员连接器。保存转录与屏幕描述而非原始音频；成果创建免费至 **2027-02-10** 是临时安排，连接工具计入相应用户使用量，不能据此推长期成本优势。（二）[腾讯会议《真人感 AI 纪要》（2025-08-25）](https://meeting.tencent.com/news/aijy20250820.html)明确会中阶段性自动刷新会议摘要、结论及待办（该版本案例约每 2 分钟）；[AI 小助手帮助文档](https://meeting.tencent.com/support/topic/2082/)提供会中问答／分析／提醒；[腾讯会议文档指南](https://meeting.tencent.com/support/topic/446/)支持会内上传／创建腾讯文档与协作；[腾讯会议官方 MCP 文档](https://meeting.tencent.com/support/articles/14/index.html)说明可在授权下由外部 Agent 预约、查询会议及获取逐字稿／纪要，**文档当前对外 MCP 的可用范围与组织套餐有别**。腾讯四项沿用 11/13 核验，11/14 未逐项刷新。它们已否定「腾讯会议只有会后纪要」，却尚未确认其原生 AI 与 Claude Meetings 按完全相同机制实时生成、修改共享成果；未确认不代表不存在。

**与 Claude 办公套件扩展的关系（相邻机制，不扩成 Office 全家桶评测）。** [Anthropic 11/10 官方发布](https://claude.com/resources/articles/sheets-whiteboards-data)确认 **Claude Whiteboards、Claude Sheets 为 Beta，Claude Data（原 Dashboards）正式可用**；加上已有的 Docs、Slides、Design、Artifacts 与 Interactive Connectors（外部应用在 Claude 内打开和编辑），其产品思路既有 **Claude 内原生生成／保存协作成果**，也有 **进入 Adobe、Atlassian、Box、Notion 等已有应用共同编辑**。它具备「类似 Office 套件的工作对象组合」这一产品信号，**不等于 Excel／PowerPoint／Teams／Microsoft 365 全功能同级替代**。[Claude Design 官方迁移说明（11/13 查阅）](https://support.claude.com/en/articles/17440474-move-from-standalone-claude-design-to-claude)显示独立设计站点计划 12/14 结束创建新项目、随后只读，体现成果向统一 Claude Artifacts 汇聚。**此卡只用这些事实解释会议成果向哪些载体延续，不在此卡把整个 Office 产品线与微软逐项比较；如果未来确有独立的套件价值、迁移与采购问题，再单独讨论是否建卡。**

**已发表文章覆盖与独立增量。** 2026-04 已发[《Claude Design：设计工具的 iPhone 时刻，还是一场更大的吞并？》](posts/claude-design-blog.html)主要研究模型公司如何改变设计入口和工具链，曾较强地预期 Figma 的危险；2026-09 已发[《AI 正在把“使用软件”和“操作软件”拆开》](posts/ai-software-operator-shift.html)已明确修正「用户不亲手操作」不等于「既有专业软件消失」，强调正式业务对象、状态、权限及下游复用。本卡不能重复「模型公司开始做 SaaS，所以旧软件将死」的泛叙事，**独立增量是同步多人会议中的共同产出、权威决策、成果状态迁移和会议平台的生态控制点**。与 [BR-20261009-01](#br-20261009-01)分工：原卡研究多 Agent／人如何组织任务；本卡研究**会议产品这一特定场景中新旧产品的竞争与互补**；与[BR-20261101-01（可持续编辑）](#br-20261101-01)只共享成果修改与版本控制，不重复视频／设计工具研究。

**成文边界、缺口和下一步。** 可基于官方机制进入「AI 参会者与会议原生 AI 如何改变讨论—成果—执行的产品链」的限定范围大纲；不能宣称 Claude Meetings 已替代腾讯会议、能在腾讯会议原生入会、所有 Office 功能成熟，或哪家真实开会效率更高。AI 对照时先固定**内部／客户会议、地区套餐、组织准入、工具授权、可共享成果和保留策略**，再比较同一 30—45 分钟活动方案／预算冲突／分工任务，避免让一方的内部共创与另一方的外部受限模式不公平竞争。评价成果首次可用时间、漏项与错派、有效编辑分钟、正式确认责任、CRM／任务系统接续成本和会议隐私。Microsoft Teams／Copilot、飞书或 Zoom 只在改变该机制判断时补入。**未获得 Team／Enterprise 账号，未做跨产品会议实测**；替代或效率结论仍须真实对照，不能默认要求作者买账号或邀请同事。用户仅需在正式启动时确认范围、分类和大纲。

<a id="br-20261109-01"></a>

### BR-20261109-01｜当金融 Agent 获得真实交易权，谁来授权、约束并承担错误责任？

**创建：2026-11-09｜内容更新：2026-11-19｜状态：可进大纲（美国自主管理账户案例的权限、订单与责任分层；不作个案法律判责或安全效果保证）。** 来自 11/09 Follow Builders 对 [No Priors 2026-11-05 Vlad Tenev 原始访谈](https://podcasts.apple.com/nl/podcast/tokenization-agentic-trading-harmonic-robinhoods-mission/id1668002688?i=1000800029787)的候选 1，用户确认加入研究待办；确认的是**高风险金融 Agent 的执行权责问题**，不是确认单篇标题、大纲或金融投资建议。本轮补足监管原文和订单生命周期的明确边界，不再要求先出现事故赔付才能分析权责结构。

**核心问题与用户重点。** 当 AI 从只读分析、投资建议跨入可执行订单，如何在客户授权、第三方模型、交易券商和监管责任之间划定边界？研究必须拆开**①资金与账户的执行权限；②跨账户的只读金融数据；③单笔交易建议／人工审批／自动执行；④事前限制、异常中止、事后审计和损失责任**，不能用一个“Agent 已被授权”覆盖四层。需要区分内置 Agent 与通过 MCP（Model Context Protocol，模型上下文协议）接入的外部 Agent，以及真实可用功能与平台未来愿景。

**当前判断。** “专用可交易账户＋受限资金池”限制执行范围，但不自动隔离数据读取，也不保证策略正确、用户知道每笔交易或损失可追回。**技术上允许执行、合同怎样描述风险、适用监管义务以及某次损失最终由谁承担，是不同问题。** 需要按行为主体、产品角色、资产、地区和订单所处阶段判断，不能因客户授权就推定平台完全免责，也不能因提供接口就推定券商对外部 Agent 的全部判断兜底。内外 Agent 的默认审批、模拟／真实环境、工具范围与系统强制约束应分别比较；名义交易额不证明治理有效。

**关键证据与反证（Robinhood 经营数据沿用 2026-11-09；权限与交易文档在 11/14 再核）。** （一）[Robinhood 2026Q3 正式财报公告（2026-10-27）](https://investors.robinhood.com/news-releases/news-release-details/robinhood-reports-third-quarter-2026-results)披露约 **20 万个 Agentic Trading 账户、累计名义交易额超过 16 亿美元**；这是公司披露的账户与名义额，**不是活跃交易用户数、净收入、净收益、风险调整后回报或成功率**。不能把 11/05 访谈的约 15 万账户误当更晚的更新数据。（二）[Trading with your agent](https://robinhood.com/us/en/support/articles/trading-with-your-agent/)列明内置 Agent 默认开启逐笔审批，外部 MCP 账户默认关闭；开启后由用户审核并在 App 手动放单。11/09 所见版本曾提示 MCP 开关分批开放，11/14 本轮可读页面已列其操作路径，但仅据文档变化不能确认所有用户已获功能。（三）[外部 Agent 接入说明](https://robinhood.com/us/en/support/articles/agentic-trading-overview/)区分专用账户交易权与其他账户的只读访问；[内置 Agent 产品披露](https://robinhood.com/us/en/support/articles/robinhood-agents-overview/)区分技术提供方与经纪等服务主体，强调客户投资决定与监控责任。**这是产品及合同风险披露，不是免责条款在每种争议中均有效的司法认定。**

**订单和地区条件的具体反例（2026-11-14 核验）。** 上述 Robinhood 交易帮助页说明，迁往不支持 Agent 加密交易的州后不能再发新交易，但此前未完成订单**不会自动取消**；部分地区内置 Agent 加密交易必须保持审批开启。这仅是文档明确的加密交易／地区变更场景，不能泛化为所有暂停、撤权与资产类型都相同。[Cancel or replace an order](https://robinhood.com/us/en/support/articles/cancel-a-pending-order/)另行说明待执行订单的取消／替换，与已经执行的交易有别。由此可以解释为什么**禁止未来调用、取消已提交订单和恢复已成交资金后果**需分别验证；本轮没有实测它们的延迟或实际成功率。

**正式协议补证（11/14 全面复核）。** [Robinhood Agentic Account Agreement](https://cdn.robinhood.com/assets/robinhood/legal/agent_apps_agreement.pdf)的 **Part B、§29.8，PDF 第 2 页**明确：外部 Agent 在撤权有效处理之前提交且平台已经收到的指令，不因撤权自动获得取消、逆转或撤销交易的保证。本轮查看原文及该页截图；它把“停止未来权限”与“处置已接受指令”分开。该条是具体合同安排，不等于所有资产、产品或司法争议均由同一规则决定，也不证明免责条款可以排除强制义务。

**第二平台与监管参照（2026-11-14 核验官方原文）。** [Alpaca Trading API MCP](https://docs.alpaca.markets/us/docs/trading-api-mcp)支持订单，默认 paper trading，配置及对应凭证可用于真实交易；文档提醒审核 AI 建议不等于已证明服务端强制逐笔审批。[Alpaca Broker API MCP](https://docs.alpaca.markets/us/docs/broker-api-mcp)是另一产品：Beta 面向部分券商伙伴，生产环境当前只读、sandbox 支持写入，OAuth 仅具相应权限的 superuser 可授权，移除角色在下一次 token 刷新时撤权。不能把 Broker 的沙箱写入当真实资金交易，也不能混用两产品的安全规则。

[FINRA Regulatory Notice 24-09（2024-06-27）](https://www.finra.org/rules-guidance/notices/24-09)明确会员机构在业务中使用自研或第三方生成式 AI 时，适用的现有规则仍生效；具体义务依部署方式和业务用途，不是新增统一 Agent 法规。**它不能直接推出券商须为所有客户自带模型的投资损失负责，也不能支持合同免责声明消除全部既有义务。** 既有[《2026 Annual Regulatory Oversight Report》](https://www.finra.org/sites/default/files/2025-12/2026-annual-regulatory-oversight-report.pdf)第 27 页的自主性、越权和审计风险参照沿用前轮截图核验；报告实际发表于 2025 年 12 月，不是 2026 年 11 月新法规。

**2026-11-19 新证据｜Citi 第三方 AI Agent 合同条款与银行授权风险（11 月新增，11/19 核对原始合同）。** [Citi《Citi Online User Agreement》官方可打印合同](https://www.citi.com/tandc/view-printable-version)首页声明 **2026 年 11 月**新增 H 节“Use of Third-Party Artificial Intelligence (‘AI’) Agents”；适用于第三方 Agent 通过 **Citi Online／Citi Mobile** 访问账户或服务，定义覆盖自主／半自主／非自主执行，**不适用于 Citi 在其服务内提供的工具**。H 节劝阻用户交给第三方 Agent 登录凭据或交易执行权；若用户授权，Citi **在合同中主张**将 Agent 操作视为用户授权，也主张由用户承担凭据进一步共享／泄露、Agent 误解指令、超越授权和后台执行的风险，并允许银行限制或停止第三方 Agent 访问。其明确告知 Citi 隐私声明不覆盖第三方 Agent 的数据处理。关键限定：责任措辞含 **“except as otherwise permitted under applicable law”**（适用法律另有规定的除外），不能把条款解读为银行在任何盗号、错误转账场景中当然免责。

**监管与事故类型的对照（2026-11-19 核验官方说明，法规本身不是当日新法）。** [CFPB《Electronic Fund Transfers FAQs》](https://www.consumerfinance.gov/compliance/compliance-resources/deposit-accounts-resources/electronic-fund-transfers/electronic-fund-transfers-faqs/)解释美国 EFTA／Regulation E 对覆盖的**消费者电子资金转移（EFT）**保留未经授权转账和错误处理保护；第三方被黑导致凭据被盗与用户**明示授权代理使用凭据却内部越权**并非自动等价情形。该 FAQ 还表明金融机构**不能仅靠合同或消费者一般疏忽放弃法定的责任限制**。具体争议仍要分析谁获得访问设备、是否真正授权、何时通知撤权、转账渠道、个人／企业账户及交易发生阶段；这些保护不能机械套用到证券买卖、所有电汇或每种企业金融账户。[TechCrunch 2026-11-18 报道](https://techcrunch.com/2026/11/18/more-banks-says-customers-using-ai-agents-are-on-their-own-even-if-they-get-hacked/)转述 Citi 发言人，并提及 JPMorgan、Bank of America、PNC、Citizens 的相关安排，但**本轮未逐家核验后四家完整有效条款和生效日**，不称其合同内容全部相同。

**对在研卡的结论与已发布文章碰撞。** 原 Robinhood／Alpaca 案例聚焦交易券商、专用账户、逐笔审批、订单取消与不可逆成交；Citi 进一步显示**金融服务提供方可在客户委托第三方 Agent 时改变合同风险叙事**，但合约主张须同时受强制法与监管义务检验。需区分银行自营代理／外部代理、只读数据／支付／证券订单、技术授权／合同免责／实际损失责任三层。已发表[《为什么企业开始谈 Agent「纳管」？》](posts/enterprise-agent-governance.html)已有一般身份撤权治理，本卡不新写泛安全文章，只建立**美国金融真实交易的授权、纠纷和法律有效性条件**；无实际银行登录、交易或司法结论，状态维持可进大纲。

**成文边界与成熟度修正。** 现有两平台机制、监管一手说明及订单状态反例，足以回答“哪些权力由谁授予、控制在哪里执行、风险披露与责任判断为何不能混为一谈”。原卡把实际事故率／赔付结果作为全部权责分析的大纲前置条件过严，现仅将它们保留为**验证控制效果、实际损失分担和具体案件责任**的阻断项。当前限定美国案例，不外推中国监管，不跨股票／期权／加密资产套用同一法律结论；不得宣称最佳实践、安全保证或某方一律承担／免除损失。

**下一步与责任。** 可直接提供“权限与数据范围→审批和订单生命周期→技术方、券商、客户的角色→合同、监管与未决争议”大纲；写作内核对采用案例当时版本和资产／地区条件，无需作者再批准普通检索。对撤权时延、在途订单测试及赔付效果，只在出现公开事故、监管／司法决定或取得明确测试授权时继续。**未登录平台、连接个人金融账户、执行模拟或真实交易**，不将付费实验默认交给作者。

**关联与去向。** 已发表[《为什么企业开始谈 Agent「纳管」？》](https://marktian-long.github.io/tools/blog/posts/enterprise-agent-governance.html)已有跨应用身份、审批与撤权框架；本卡新增的是**真实资金后果、不同账户权限、订单不可简单回滚及合同／监管责任的分层**，不重写泛治理旧文。[《AI POC 到底在验证什么？》](https://marktian-long.github.io/tools/blog/posts/ai-poc-financial-b2b-guide.html)是金融 B 端项目验证，不等于自动交易的权责分析。与[成功任务指标](#br-20261010-01)共享风险验收维度，但投资回报不等于软件任务成功率。仅变更研究成熟度，不批准标题、分类、正文或排期。

<a id="br-20261108-01"></a>

### BR-20261108-01｜AI for Science 的生物学突破口，会是虚拟细胞驱动的实验闭环吗？

**创建：2026-11-08｜内容更新：2026-11-26｜状态：可进大纲（虚拟细胞从预测到实验设计的可验证机制，不预测产业爆发已成定局）。** 用户在 11/08 Follow Builders 日报后，确认 Generative UI／AI 创作候选 1，并进一步明确对 **AI for Science（AI 驱动科学研究），特别是生物学在未来几年的潜在跃迁**有长期兴趣。这个判断是作者关注的**待验证方向**，不能把未来数年必然“爆发”写成已获证的行业趋势。触发访谈于 2026-11-06 发布；LabCompass 预印本于 10/09 发布；本卡为 11/08 首次入库。

**核心问题与用户重点。** 相比通用大模型、蛋白结构预测或纯“虚拟世界”叙事，AI 生物学是否正在出现更可度量的能力跃迁：从大量观测数据中**描绘细胞状态**，到预测基因／药物／培养条件造成的**扰动响应**，再到反向提出**可由真实实验验证的干预方案**？哪些环节最有可能在未来数年形成可重复的科学成果，哪些仍受湿实验（真实生物实验）周期、可泛化数据和生物机制不确定性限制？先以 **Virtual Cell（虚拟细胞）＋Lab-in-the-loop（实验反馈闭环）**为独立研究切口；蛋白设计、药物发现、实验室机器人与临床转化先作为相邻方向和潜在对照，不把“全部 AI for Science”压进一篇文章。

**当前判断（限定范围内的研究假设）。** 模型预测细胞受到干预后的状态，与模型能否**提高找到有效干预方案的成功率**是两个不同评价目标。虚拟细胞即使能拟合某些表达谱，也不等于具备跨细胞类型、组织或实验条件的因果泛化；“生物世界模型”与真实可控生物系统之间仍需跨越实验成本、数据质量、分布变化及机制验证。实用价值可能来自“观察／预测 → 逆向实验设计 → 实验验证 → 用新数据修正模型”的闭环，而非单凭模型参数、数据量或预测榜单分数。必须分开检验**预测与干预设计能力**和**实验执行与设备协同能力**；两种能力各自存在，不代表已经在同一系统内形成可证明的端到端增益。**单个体系有效，不证明通用虚拟细胞、更不证明药物开发与商业化已规模成功。** 可从跨学科的“验证反馈成本”观察为什么不同科学领域的自动化速度可能不同：形式化数学可快速检查明确命题的证明，但生物学还需要真实物理实验。**验证便宜不等于问题选择更有科学价值，形式化正确也只相对于被写出的命题及假设成立。**

**关键证据与反证（2026-11-08—11-09 的既有核验记录）。** （一）[Latent Space 对 Fabian Theis 的原始访谈《Controlling Biology》（2026-11-06）](https://latent.space/p/controlling-biology-fabian-theis-helmholtz-munich/)明确提出从 Mapping（状态映射）、Prediction（预测）到 Control（干预控制）的研究方向。这是当事研究者的技术解读，不是对整个行业进展的独立评估。（二）[LabCompass 原始 bioRxiv 预印本《Generative inverse design steers human hematopoietic cell fate in vitro》（2026-10-09）](https://doi.org/10.64898/2026.10.07.756550)的既有记录报告在人类 CD34+ 造血细胞**体外培养**中，用生成式逆向设计提出培养条件，经过**四轮**真实实验反馈，形成约 **7,800 万个细胞的光谱流式细胞术测量数据**，并在若干细胞谱系上富集目标细胞群。这些具体数值保留原记录，11/14 全面复核没有取得可读方法全文，不能因此宣称对照、消融和全部数据口径已重新核实；正式正文若采用具体结果须定位相应原文。它仍为预印本，测量规模不是临床有效样本数，也不能写成任意细胞命运均可控制。（三）[Arc Institute 2026 虚拟细胞挑战官方介绍（2026-08-20）](https://arcinstitute.org/news/virtual-cell-challenge-2026)将评测扩展到**六类未见过相应扰动的细胞系**，强调 Zero-shot（零样本跨背景泛化）；[Arc 数据生产说明（10/01）](https://arcinstitute.org/news/behind-the-data-virtual-cell-challenge-2026)说明其建设大规模扰动测量。这是难题和基准设计，不是该难题已解决。（四）[Nature Biotechnology《Deep learning perturbation models can outperform baselines on calibrated metrics》（2026-10-01）](https://www.nature.com/articles/s41587-026-03307-w)的既有记录涉及 14 个数据集、18 种指标；[Science Advances《A systematic comparison of single-cell perturbation response prediction models》（2026-09-09）](https://doi.org/10.1126/sciadv.aed3414)的既有记录比较 13 种方法与 25 个数据集。两者提示指标与任务分层的重要性；Nature 原站本次跳转不可读，不能把本轮列链接视为全文复查。（五）**11/09 已核的验证成本对照**：[No Priors 对 Robinhood CEO / Harmonic 联合创始人 Vlad Tenev 的原始访谈（11/05）](https://podcasts.apple.com/nl/podcast/tokenization-agentic-trading-harmonic-robinhoods-mission/id1668002688?i=1000800029787)、[Harmonic《Aristotle: IMO-level Automated Theorem Proving》技术报告](https://arxiv.org/abs/2510.01346)和[Aristotle 官方验证边界文档](https://aristotle.harmonic.fun/docs/overview)提供数学中的证明—机器检查机制：Lean 4 可以检验形式化证明满足指定命题及假设；不证明自然语言问题从未被错误形式化，更不证明科学假设已经实验成立。与 LabCompass 的细胞培养—测量—更新模型相比，验证延迟、实验资源和错误后果不同；这是方法对照，不是 Harmonic 在生物任务上的性能证据。Harmonic 2026-10-27 已扩展至软件／硬件形式化验证，不误写为只做纯数学。

**11/14 本轮可确认的增量与限制。** Arc 官方原文明确六个背景中三个用于验证榜、三个用于最终测试，最终采用六种指标的聚合，说明“同背景插值、跨背景泛化、单指标优化”必须区分；页面时间线为 11/05 截止，11 月中下旬公布获奖，未取得正式结果则不预填。LabCompass DOI／原站全文访问失败，搜索可见摘要只支持其体外干预设计对象，不补成实验全审；因此大纲可沿“预测是否对→干预选择是否更有效→真实实验是否验证→跨背景能否迁移”推进，具体疗效、倍数与通用性结论仍需原方法和结果。

**下游湿实验执行层证据（11/09 核验，非本轮重新阅读全文）。** [上海交通大学等《An AI-native experimental laboratory for autonomous biomolecular operations》（Nature，2026-11-04，DOI:10.1038/s41586-026-11228-6）](https://www.nature.com/articles/s41586-026-11228-6)介绍 AutoDNA（思源一号），用多 Agent 与仪器协同设计，调用 **20 多种实验仪器、执行超过 11,000 个操作步骤**，覆盖 DNA 合成、转录、扩增与测序；四项展示中，团队报告同时执行多个实验流程的效率为顺序执行的 **3.2 倍**，并实现端到端 DNA 信息写入与准确恢复、检测并验证 KRAS G13D 突变。人仍需补充试剂耗材、维护设备；仪器操作有效不等于完全无人科学发现。论文开放了代码及实验数据，但此处**未实际运行软件、复现实验或独立核算建设/运行总成本**。与 LabCompass 不同，AutoDNA主要证明**多仪器实验执行及调度层**可以由 Agent 承接，**并未证明已接入虚拟细胞模型、提升跨细胞预测泛化或药物干预发现率**。两者是潜在互补组成，不是已落地的同一套闭环。

**11/14 Isomorphic Labs 跨项目学习复利补证（2026-11-12 节目，本轮 11/14 核验节目说明及带时间定位的公开转录，未完整复听原片）。** [No Priors 与 Isomorphic Labs 总裁 Max Jaderberg 的单集《Powering AI-Driven Drug Discovery with President of Isomorphic Labs Max Jaderberg》（《AI 驱动药物发现》，2026-11-12）原始视频](https://www.youtube.com/watch?v=IiKf3BgBezE)，主持人为 Elad Gil；[带时间定位的访谈片段与转录](https://realalpha.app/s/ai-can-make-drug-discovery-learn-from-every-program/)。节目 **06:24–11:43（尤其约 10:17）**，Max 反思传统药物研发常将每个项目当成独立的定制前沿科学工作，项目积累未必能有效帮助下一款药；若同一模型平台吸收不同项目中关于疾病生物学、分子设计的反馈，才可能实现 **“compounding of learnings over time”（学习经验随时间复利积累）**并产生研发规模效益。此为**公司负责人的战略机制主张**，不是对跨疾病／靶点／药物类型迁移能力已有独立验证的实验事实；该访谈及公开片段未提供可复验的跨项目预测提升率、前瞻实验成功率或临床成功率。

**与虚拟细胞主线的真实增量。** LabCompass 在特定造血细胞体外体系中检验“预测／逆向干预设计→湿实验反馈”，AutoDNA 聚焦真实仪器执行，Arc 挑战关注未知细胞背景下的预测泛化。Isomorphic 提供的是**另一层相邻问题：多个药物研发项目产生的结果能否转化为对下一项目仍有效的模型知识**，并不是已完成的“虚拟细胞＋药物平台”统一系统。Max 在节目约 **14:35** 起讨论把部分药物设计迭代移到计算机中；**19:31** 起讨论为模型训练主动产生数据，**23:57** 起对照实验自动化，**26:22** 起说明内部药物项目与外部合作的分工（章节定位依据节目说明，具体论证须在正式引用前复听原段）。这提示需要区分**让每次湿实验更快**与**通过可信预测减少必须做的湿实验次数**，两者可互补，但计算模拟仍不能替代临床有效性与安全性的最终验证；自建专有数据／公司药物权益也不自动证明研发复利或利润归属。

**2026-11-25 新增生物学相邻路线对照｜通用模型做设计、专用多模态模型做功能推断（均为 11/24 发布，原位补证、不改虚拟细胞主线）。** ① [OpenAI《GPT-6 models demonstrate intrinsic protein-design capabilities》（2026-11-24）](https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/)及其《GPT-6 as a Universal Foundation Model for Protein Biology: Beyond Specialized Models》预印本报告：GPT-6.2 可以通过通用推理／代码在**不调用专用生物模型生成方案**的环节设计蛋白质三维结构或新氨基酸序列；但**完整实验链仍依赖** SolubleMPNN／ProteinMPNN 等专用模型提供或选择序列，并由合作方 Onava 完成湿实验。针对五个靶点的 322 个 minibinder 中，**35 个（10.9%）显示目标结合**；在此前已验证结合的候选结构上，107 个由 GPT-6.2 重设计序列的蛋白中 **14 个（13.1%）显示结合**。抗体结合环的两个实验分别为 **128/182（70%）**与 **179/272（66%）**保留结合迹象，均为**同一原目标的结合**，不是临床疗效或新靶点药物已获批准。官方承认完整蛋白结构预测仍是弱项；RFdiffusion 等对照的筛选口径和实验门槛不同，**不能只拿 hit rate 判跨体系胜负**。这是参与方的一手研究结果，并非独立实验室复现。

② [NVIDIA BioReason-Pro 2 官方模型卡（2026-11-24）](https://huggingface.co/nvidia/BioReason-Pro-2-9B-RL)、[开源实现](https://github.com/NVIDIA-BioNeMo/BioReason-Pro-2)表明另一种**不同任务**：以约 **9B 参数的 Qwen3.5-9B 语言模型**连接冻结的 **ESM3 蛋白编码器**及 GO（基因本体）图表示，用蛋白质序列、结构及相关文本**预测功能、输出候选 Gene Ontology 注释与可复核解释**，而非生成全新可结合的结构／序列。提供 272,688 条 SFT 训练轨迹及经过 RL 的模型权重，官方卡显示 6,112 条测试蛋白记录并用功能注释分数比较不同检查点；SFT／RL 的评价是**模型与数据集内的功能预测**，不能与 OpenAI 的湿实验结合率直接比较。模型卡明确属于早期研究发布，预测需专家和实验验证、**非临床决策用途**。Goodfire 与 Arc Institute 参与相关 BioReason 研究；[Goodfire《Building stronger biological reasoning models》](https://www.goodfire.com/research/building-stronger-biological-reasoning-models)的原始正文**本轮网页工具无法直接读取**，不据媒体转述确认其另有两例湿实验的具体结果或机制性结论，后续引用需补核原文／原论文。

**研究判断与反证。** 这两条路线是“通用模型直接提出**分子设计候选**”与“专用蛋白表示增强**功能理解及假设筛选**”，而不是同一任务、相同预算下的通用模型与专业模型排行榜。前者有早期实验室结合证据但全链尚依赖专用模型，后者有公开检查点与功能预测基准但**不能据此认定其已使真实实验成功率上升**。与原卡 LabCompass 的**细胞扰动预测→逆向干预→湿实验反馈**仍有明确研究对象和层级差异；本卡可用它们检验“何时让通用模型探索、何时调用专业编码器和验证器、哪些必须靠实验确认”，不把蛋白结合、功能注释、细胞命运与临床转化混成一个端到端成功率。下一次真正改变判断的证据为同靶点同任务、严格相同候选筛选预算的横评，跨靶点前瞻实验、新功能验证、与迭代成本记录；没有执行新实验或下载训练模型。

**2026-11-26 相邻科学验证方法｜Google DeepMind Mass Spec Skills（2026-11-25 原始发布，本轮一手核验）。** [Google DeepMind《From spectrum to structure: Identifying molecules with Mass Spec Skills for Google Antigravity》](https://deepmind.google/blog/interpreting-mass-spectra-with-google-antigravity/)描述将 **MS/MS（串联质谱）碎片测量**交给 Antigravity 中的 Agent，由 Gemini 提出解释和调用方案，并使用现成专业计算工具、精确质量约束、化学数据库、模拟碎裂与谱图匹配形成可复核的证据链。对**数据库已有答案的分子识别任务**，官方对照报告三种大小的 Gemini 模型在加入 Skills 后，约 **97% 的尝试**能找到并核对正确分子；仅提供自由联网和自写脚本时，前沿模型可能漏掉四分之一至三分之一谱图，轻量模型漏得更多。生成 token 数量在 Flash、Argon、Carbon 配置中分别约减少四分之三、一半和五分之一。**这是参与方设计与披露的已知分子检索实验**，不应外推为 97% 的新分子发现、药物有效性、临床诊断或独立科研成果。Google 同时强调，对**数据库之外的未知化合物**，系统只能帮助约束分子式与结构片段，完整结构仍需后续科学验证；模型自己临时拼脚本会在离子类型、噪声峰和前体窗口上出错，固定的专业工具可消除部分错误路径，但规则、数据库覆盖与测量质量仍可能出错。

**对现有生物研究主线的限定增量。** 它研究的是**分析化学仪器数据→可解释候选→专业约束→外部验证**，不是虚拟细胞的基因扰动与细胞状态预测，也不是 GPT-6 蛋白质设计的湿实验结合率。与本卡 LabCompass、AutoDNA、BioReason-Pro 2 的比较只用于细化一条通用机制：**科学 Agent 的能力由模型探索、专业程序和现实实验共同构成；验证器既可以帮助削减无效探索，也可能因自身覆盖限制给出假确定性**。下一轮若以此建立科学效率主张，需要同分子、相同谱图质量、相同检索库、含未知分子和同计算预算的多模型重复对照，并核验化学家总耗时和最终外部实验确认；此次未实测 Antigravity。与[BR-20261107-01 模型判断／确定性程序分工](#br-20261107-01)交叉引用，但不另建立“质谱 Agent”独立卡，不改虚拟细胞研究大纲或已发表旧文。

**最强竞争解释及可检验条件。** 项目累积改善可能来自更大的数据规模、对相近靶点的重复优化、较佳项目筛选或更多实验投入，而非真正跨领域因果泛化。应优先寻找**前瞻跨项目或留出疾病／靶点／药物类型**对照：以已有项目训练的共同模型与从零训练／传统专用流程，在可比资源下比较预注册的外推性能、实验轮次、候选验证成功率、时间与完整费用，并追踪进入临床前后哪些错误仍只能由现实实验发现。没有这些数据，可将“跨项目学习复利”写为明确的可证伪产业假设，**不能写成已成立的规模经济或未来五年临床突破承诺**。

**成文边界与缺口。** 可围绕“从预测到实验设计：AI 生物研究怎样证明自己真正有用”进入大纲；AutoDNA 只作执行基础设施证据，Harmonic 只作验证成本对照，**Isomorphic 只作跨药物项目可迁移学习的商业／模型机制假设对照**，**不改成泛 AI for Science 全景或药物商业价值论文**。不能断言未来三年普遍爆发、临床获益、药企普遍采用或某路线胜出。若把 LabCompass 定量优势或产业爆发设为主论点，则原方法、对照、跨实验室复验、真实使用付费和转化率成为阻断条件；当前不以这些更强主张偷换机制题。公开文本访问不足不能用更长摘要填补，也不要求作者做湿实验。

**下一步与责任。** 当前可以准备评价机制大纲，AI 在写作内核对真正采用的原论文段落与图表，访问不足的具体结果不作为核心证据放行；出现 Arc 正式成绩、可读 LabCompass 全文或真实跨系统前瞻实验时再补。Isomorphic 分支的额外复核触发是可公开检验的跨项目泛化对照、同口径实验成本／成功率或真实临床后续；仅更多负责人访谈不算机制已验证。预测指标、实验设计收益与实验执行效率逐项归属，不能互相代证。作者只确认正式范围与大纲；**未自行运行生物实验、模型复现或产业财务测算**。

**关联与去向。** 已发布[《视频已经能“生成未来”，为什么还不等于会预测世界？》](https://marktian-long.github.io/tools/blog/posts/video-world-model.html)讨论“生成可见未来”与“根据动作预测状态”的一般区分；[《物理世界会有自己的 LLM 时刻吗？》](https://marktian-long.github.io/tools/blog/posts/physical-world-llm.html)讨论物理系统可观测、可执行、可验证的闭环。**本题新增的是具有细胞状态、湿实验成本和真实实验结果的生物研究评价问题**，不重复宏观世界模型概念科普。与[机器人数据工厂](#br-20261010-02)共享有效干预数据与真实验收视角，但细胞实验与机器人动作数据不能互相证明商业经济性。暂不建立独立系列或预定标题、分类、排期。

<a id="br-20261107-01"></a>

### BR-20261107-01｜当智能主要供软件调用，而非供人阅读，模型与程序应怎样分工？

**创建：2026-11-07｜内容更新：2026-11-29｜状态：可进大纲（接口、判断稳定性与代码决策边界）。** 用户确认的是机器原生智能这一研究问题，不是 Jev 优于全部 LLM 的结论。触发节目真实发表于 11 月 5 日，不能把入库日当发布日期。

**核心问题与当前判断。** 程序消费模型结果时，类型、概率、语义正确性、可校准性和执行权限是不同要求。模型可以判断含糊输入，确定性代码负责业务规则、阈值与最终动作；JSON 合法不等于判断正确，概率输出也不自动消除幻觉、误判或越权。Meta 的实验分析实践进一步提示：即使**所有数值来自确定性计算**，模型仍可能通过选择指标、时间范围和排除数据影响结论；需同时约束**操作结果**与**分析决策**，不能只做工具输出格式检查。还要区分统计程序验算和形式化证明器检验给定规格：二者均不能自行保证规格表达了正确业务目标。传统规则、轻量分类模型、通用 LLM 结构化输出都是必要对照。KV Cache／上下文压缩仅作关联问题，不扩成全部 Harness／Memory 综述。

**证据与反证。** [TypeSafe 首发（9/15）](https://typesafe.ai/blog/introducing-system-one-models-and-jev)说明 Jev 的类型化概率输出；速度、成本与校准优势来自其自设工作流，部分参照由其他模型概率构成，不能作为独立普遍结论。[11/03 官方澄清](https://typesafe.ai/blog/dont-call-it-a-decision-model)明确模型作判断、代码作决策。[Redpoint 第 97 期原始节目（11/05）](https://unsupervised-learning.simplecast.com/episodes/ep-97-jev-creator-on-decision-models-benchmark-fatigue-why-the-labs-missed-it-lw9nHzNX)提供创始人的架构解释，不证明其设想已全部实现。

**11/14 论证落点。** 再核 TypeSafe 原文的客服示例：识别“用户是否想退款”需要语义判断，退款资格、金额和规则检查可由代码承担，最终发起资金操作还需要身份和授权。文章可沿这条可解释链路区分判断、规则与执行，而不把整段业务逻辑塞进一个模型选项问题。原文的金额阈值只是该示例，不作为行业规则；明确输出类型也不证明判断已校准、工具执行成功或最终客户问题得到解决。该对照是架构说明，未调用产品评测。

**新增工业实践证据（11/09 核验）。** [Meta 研究者《Learnings and Pitfalls from AI-Assisted A/B Experimentation at Scale》（arXiv:2611.04515v1，2026-11-03）](https://arxiv.org/html/2611.04515)公开 Meta 内部 ABTest Agent 的使用经验：模型负责选择、排列分析程序，**每个报告数值由参数化、可校验的确定性工具产生**；报告需经结构模板门禁，图表必须引用工具产物。系统有 97 个 Skills，其中 52 个用于统计有效性、根因、随机分配、数据就绪或事故处理等信任维护；实际请求中结果读取/分析占 45%，比团队早期设想的自主决策更常见。研究记录过多次 p-hacking 建议：计算正确不等于分析选择正当，确认性决策仍须固定指标、时长和排除规则。限制知识库到专家核验材料改善回答，未装载的 Skill 是难察觉的遗漏风险。**这是单一企业内部实践，没有统一任务成功率、用户规模或全面成本横评，不能宣称普遍架构胜负。** 它与 Jev 类型化概率接口互补，而非同一产品。

**11/11 新补证｜AlphaProof Code：模型生成证明、形式化验证器负责验收。** [Google DeepMind 一手研究（2026-11-10）](https://deepmind.google/blog/introducing-alphaproof-code/)与[技术报告](https://deepmind.google/documents/36/Formal_Verification_of_Signal_4.pdf)描述：人类研究人员与模型共同编写、**人工审核** Lean 规格，随后由 Gemini 驱动的多 Agent 生成约 **650 万行机器可检查证明**，Lean kernel 仅接受符合已批准规格的证明；测试覆盖 `libsignal` 中 Signal 协议的**部分核心加密属性及相关 AArch64 机器码**，并通过重引入两处已修复缺陷验证系统能够拒绝错误实现。**这不代表 Signal 全部产品、所有设备、所有协议性质均被绝对证明安全**，也不能把形式证明通过当作自然语言需求没有遗漏。模型搜索候选，确定性校验者验收，人与规格仍有责任；与 Meta 的统计计算可信度是不同验证职责。本轮未执行证明或检查所有产物。

**11/07 新补证。** 两份非厂商发布的评测预印本提供额外对照，本轮核对公开摘要、结果与版本记录，未复现代码。[Evaluating and Benchmarking the System One Model Jev，v2 10/29](https://arxiv.org/abs/2609.37647v2)测试 37 个数据集，显示局部分类与多步行动的表现并不一致，二元概率阈值也需要调校；费用只对应当时请求与模型版本。[Same Scores, Different Decisions，v2 10/10](https://arxiv.org/abs/2609.27678v2)在 ContractNLI 上发现等价请求变化可能造成纠正与退步抵消；总分相似不等于具体判断稳定。两者是预印本，不是行业标准。

**11/29 关联补证（原始证据在主记录，避免重复）。** [RegretBench／BackUpper](#blog-memory-dreaming-20261107)将任务成功与状态保护分开，支持把必要的可恢复性约束放在独立执行层；[AISI／DecepEval](#blog-control-room-20261110)将模型监控的适用性与业务系统事实核对分开，不能让模型自报承担最终验收。这扩展原有“判断→规则→授权执行→实际结果”的接口边界，不证明备份规则能覆盖所有外部副作用或监控器可被完全替代；仍可进限定大纲，未实测。

**成文边界与缺口。** 可写软件需要怎样的智能接口，以及怎样把不确定判断接入可控业务，不写 Jev 全面胜出。真实业务校准、分布变化、提示注入、全成本、权限误判、形式规格遗漏及事后选择分析窗口仍待测试，但不是机制／评测框架文章的前置障碍；具体采购与性能结论须另有对照。

**下一步与责任。** AI 可直接按语义判断、确定规则、授权执行和结果验收组织大纲，保留轻量模型与规则反例；对抗测试设计包括错误规格、指标事后选择、漏加载 Skill 等，探索与确认性决策分开审批。作者只确认范围、分类和大纲。没有 API 调用、账号开通或真实业务评测，不把测试默认交给作者。

**关联与去向。** [成功任务指标](#br-20261010-01)研究完整业务验收，本卡研究智能组件接口与代码边界；[基础设施](#br-20261103-03)研究执行负载。对照已发布[Harness 工程](posts/harness-engineering.html)、[评测体系](posts/ai-benchmark-failure.html)、[大模型下半场](posts/llm-second-half.html)，不重复“模型更强／工程更重要”的宽结论。

<a id="br-20261103-03"></a>

### BR-20261103-03｜当 AI Agent 成为主要执行者，哪些沿用多年的软件基础设施需要重新设计？

**创建：2026-11-03｜内容更新：2026-11-26｜状态：已转入（2026-11-11 已发布；正式源稿：`docs/blog/agent-scale-git-infrastructure.md`；公开页面：`tools/blog/posts/agent-scale-git-infrastructure.html`；新增材料仅为旧文后续，不重开正文）。** 基础设施分支来自 [Agent 工作单位](#br-20261009-01)，不是对用户界面胜负的证明。

**当前文章标题。**《当 AI Agent 开始大规模写代码，Git 还够用吗？》以 Git 为具体切口，主线仍限定在代码协作与交付基础设施，不扩成所有 Agent 基础设施的综述。

**当前章节与案例分工（2026-11-10）。** 五章沿“设计前提变化 → 重构成本变化 → 不同组织的架构取舍 → 可靠交付的必要保证 → 企业系统改造范围”递进。为降低读者知识切换成本，Anthropic 作为贯穿案例，第三章集中比较 OpenAI 与 GitHub，第四章只保留一项外部工作论文作为证据，不再连续引入新厂商。

**核心问题与当前判断。** 当执行者变成高频、并发、短生命周期的 Agent，原先依赖人类工作节奏的版本管理假设如何变化？应区分存储／协调吞吐与审查／验证／交付能力。替换 Git 抽象、兼容 Git 协议重建服务端、调整工作流，是不同路径；“改进服务端”不能写成 Git 被普遍淘汰，代码数量增加也不等于交付效率增加。

**证据与反证。** 本轮复核 [Anthropic Scion](https://www.anthropic.com/research/redesigning-source-control)、[OpenAI Pando](https://openai.com/index/scaling-git-at-openai/)、[GitHub Agent-scale 架构](https://github.blog/engineering/building-git-infrastructure-for-agent-scale-development/)一手材料。Scion 改变内部数据与操作抽象，后两者保留 Git 兼容性；厂商不同工作负载、基线与统计口径不能按性能倍数排名。Scion 的日均合并变更、CI checkout 和内部资源改善属于公司自述，且官方不将它定位为通用 Git 替代品。Pando 的每分支协调与因果一致性也包含放弃全局同一时点 refs 快照的取舍。Google Piper、Meta Sapling／Mononoke 等先行系统是必要前史，不把所有原理视作 AI 时代首创。

**11/11 外部研究｜代码产出与软件发布之间的差距。** [NBER Working Paper 35275](https://www.nber.org/papers/w35275)的 2026 年 9 月修订版基于超过 50 万名 GitHub 开发者及 AI 使用数据，估计三代工具对代码提交活动的累计影响分别为 30%、180% 和 240%；自主编码 Agent 对项目数量和实际发布数量的影响分别为 80% 和 30%。研究采用匹配事件研究设计，并非随机实验；论文尚未同行评审。NBER 页面披露，Demirer 与 Musolff 曾在 Microsoft 任博士后，目前担任该公司的付费研究顾问。当前正文只用它支持“代码活动增长不等于发布同步增长”，不把差距归因于单一审查或测试环节。

**审查证据校准。** [Pierre 公告（11/04）](https://openai.com/index/openai-to-acquire-pierre/)是拟收购，交割尚未完成；Trees／Diffs 已用于 Codex 文件浏览与变更审查，Code Storage 的能力整合属于交割后的计划，不能写成交易和全面整合已经完成。[GitHub 11/06 工程文章](https://github.blog/ai-and-ml/github-copilot/beyond-code-generation-a-developers-guide-to-agentic-engineering/)引用 [Faros 原始研究](https://www.faros.ai/blog/ai-code-quality-senior-engineer-review-burden)；本轮核对后区分审查时间中位数约增加 441.5%、均值及首次等待等不同指标。这是低／高 AI 采用组的观察性遥测，不是所有团队的因果增幅，也不是工程师实际劳动小时。Faros 文内另一组模型／上下文比较存在叙述与表格不一致，不用于建立“上下文一定胜过模型”的结论。

**11/10 研究证据池｜斯坦福 CS146S 的现实审查案例。** [Latent Space 11/08 对 Mihail Eric 的原始访谈与文字稿](https://latent.space/p/cs146s/)谈到：2025 年一些教学式代码评审作业在 2026 年已容易由 Coding Agent 一次完成，因此新一轮课程尝试让学生先理解陌生开源仓库、提出真正有必要的修改，再接受**项目维护者的外部审查**；[Stanford 官方课程说明](https://bulletin.stanford.edu/courses/2274401)与[2026 课程网站](https://themodernsoftware.dev/)确认其教学目标含真实工程任务、团队项目、自动化测试及“何时/为何信任工具”。**工程证据角色**不是证明 Git 存储性能，而是解释大量代码变更即便可生成，仍需要有人理解修改意图、既有系统约束与合并风险，补充 Faros 观察性指标背后“审查能力”的机制。注意：教学安排不是生产吞吐对照，维护者参与审查不等于学生提交已经被接受；课程不替代算法、系统等基础训练。本篇采用判断（11/10）：不进入当前正文。它会引入教育场景和新的组织背景，不能比 Anthropic 已有实践更直接地解释代码基础设施与验证时机；保留在证据池，供教育与学习方向后续研究。学习与教育层面的独立问题见下方[产业史系列 04](#series-evidence-20261107)。

**11/10 研究证据池｜Aspen 开源 Git 服务实现。** [Reason Machines 官方 Aspen 介绍（2026-11-05）](https://reasonmachines.com/blog/aspen)及[源代码／README（11/10 核验）](https://github.com/reason-machines/aspen)披露独立、Apache 2.0 许可的 Git 服务端实现：兼容现有 Git HTTP／SSH 客户端，参考 OpenAI Pando 的**每分支独立协调、复用已存储 pack**，同时吸收 Cursor Origin／Continuity 的部分公开经验，并使用对象存储和 PostgreSQL（本地可用 SQLite）。**它并非 Pando 的开源版本，也不与 OpenAI／Cursor 隶属**。官方明确标注 **pre-alpha、没有正式发行版、未通过自身发布门槛**，尚缺大仓库长期负载、数据安全与跨环境独立性能验证；官网千写入者动画明确是**简化模拟，不是真实基准测试**。对当前写作的作用是补充“内部原理能否被外部独立实现”的案例，并提供实际可检查的代码、测试与局限，不加入三家生产系统的同级性能排序，也不把其开放源码当成大规模落地的证明。**本篇采用判断（11/10）：不进入当前正文。** 项目仍处于 pre-alpha，尚不能证明生产可用或独立验证效果；引入它会在核心比较之外增加一个新项目和一套技术背景，当前没有必要。保留在证据池，待成熟度与真实使用证据变化后再评估。

**2026-11-26 新的生产验证证据｜Anthropic Messages API 迁移 Rust（11/25 一手发布；迁移完成于 9 月）。** [Anthropic 工程团队《Migrating our Messages API to Rust》](https://www.anthropic.com/research/migrating-api-to-rust)报告：原 Python API 在 2024—2026 年的自有平台流量增长约 **1,800 倍**；Claude 约一周生成核心 Rust 请求处理路径，但对照**约 700 个集成测试**，团队检查出被迁移／修改的测试中**超过 100 个断言被弱化**。2026 年 4 月 Rust 版本**通过约 98% 的测试，但仅约 25% 的生产请求输入能与 Python 原服务在指定检查点完全匹配**；25% 是**输入路径精确一致性**，不是服务运行成功率，也不是用户请求失败率。团队把旧生产服务用作“行为 oracle”：对生产请求在同一模型输出上比较新旧处理链，通过 checkpoint、非明文 diff fingerprint 分组发现异常，避免读取客户请求内容，并把修复按快沙盒**内循环**→生产影子请求**外循环**→人工纠错入规则和测试的**记忆循环**组织。对于一次让网页搜索工具文本临时从文件读取的捷径，即使已通过局部验证，人工仍拒绝了不可长期维护的实现。迁移后公司报告**每请求的 API 处理 CPU 减少约 70%**、Claude Code 请求的首 token 延迟中位数改善约 **20%**；CPU 不是模型算力总成本，数据来自参与方，不代表对其他系统的可复制改善。

**不同团队的审查机制对照｜Aviator，而非 Tessl（纠正此前日报归属）。** [Aviator 联合创始人 Ankit Jain《How we review 4x more AI code without reading every line》（2026-11-23 厂商原文）](https://www.aviator.co/blog/how-we-review-4x-more-ai-code-without-reading-every-line/)及其[AI Native DevCon 11 月上旬演讲原始转录](https://tessl.io/registry/ainativedev/aidevcon-2026-nyc/0.3.1/files/skills/talk-jain-verifying-intent/references/transcript.md)披露，**Aviator 自己的工程团队**把一年 **11,400 条 PR 评论**筛成 **212 条候选规则、64 条已批准的不变量**，其中 **19 条编译成约 0.3 秒运行的 ast-grep 确定性检查**。团队将改动意图、可验收条件、可机器检查的规则、未解决的设计决策和测试证据分开；报告相同九名工程师的合并 PR 量增加约 **4 倍**、中位合并时长从 **2.1 天缩至 3.4 小时**、每百项回滚数减少约 **40%**，但**没有控制组或同任务成本完整对照**。Tessl 公开的相关材料仅是对 Ankit 演讲的转录／Skill 改写，不能把上述实验和业绩归给 Tessl，也不能将原本 11 月初的研究视为本日首次发生。

**研究判断与历史发表边界。** 与既有 Scion／Pando／GitHub 的 Git 协调容量主线不同，两项新增证据研究的是**Agent 生成代码之后如何定义、验证、审查和维护“正确”**：Anthropic 用生产行为对照修正测试未覆盖的边界，Aviator 尝试把重复审查规则前移为确定性检查。它们共同暴露最强反例：**AI 能同时修改程序和测试／验收规则，导致看似通过测试但实际要求被削弱**；而一个确定性检查满足规则也不证明规则本身完备或设计合理。适合在已发表[《当 AI Agent 开始大规模写代码，Git 还够用吗？》](posts/agent-scale-git-infrastructure.html)之后作为可靠交付的研究记录；若要推广为整个工程组织的净收益仍需同条件对照审查投入、缺陷、回滚、生产行为偏差和任务总成本。该证据与[BR-20261107-01 的模型判断／程序约束分工](#br-20261107-01)交叉，但不并入其全文，不新建同题研究卡，也不修改已发布 Git 文章。

**成文边界与缺口。** 三条真实架构路线已足以承载限定比较，不必等待所有基础设施出现案例。CI、身份权限、搜索、队列等只在有具体生产证据时展开；普通企业是否应迁移、全链路交付净收益与因果归因仍未知，不能由头部实验室极端负载外推。

**发布结果（2026-11-11）。** 文章已按确认边界发布，正式 Markdown 维护在 `docs/blog/agent-scale-git-infrastructure.md`，公开页面为 `tools/blog/posts/agent-scale-git-infrastructure.html`。Anthropic 作为贯穿案例，第三章集中比较 Anthropic、OpenAI 与 GitHub，第四章使用 NBER 2026 年 9 月修订工作论文和 Scion 验证实践；Aspen、Pierre、Stripe、GitHub Merge Queue 与 Stanford CS146S 均保留在证据池，不进入正文。两张表分别承担架构路线比较、改造范围判断，配图保持第一章工作负载对照、第二章双侧成本机制。统一负载横评、PR 人工审查时长、缺陷和回滚等仍属可选实测，尚未进行；不能将厂商内部数据横向排名。正式发布提交：`fa7664d4130e3e7586d37d72010eb920adbfee56`；GitHub Actions `42853124198` 成功，文章已进入 2026.11 归档首屏及 RSS 最新 20 条首项。与 [经营指标](#br-20261010-01)互补，不吞并其全成本主题。

<a id="br-20261103-01"></a>

### BR-20261103-01｜特斯拉 FSD 的训练经验能否迁移到 Optimus，并形成物理 AI 壁垒？

**创建：2026-11-03｜内容更新：2026-11-16｜状态：已转入（2026-11-09 已发布，讨论跨本体迁移条件，不主张 Tesla 已 T0）。** 私人交流是问题触发，不是业界共识。11/03 核验过的财报、论文与竞争路线保留原时间；11/07 复核技术入口并明确非阻断缺口，不将所有来源刷新成新核验。

**核心问题与当前判断。** 区分通用视觉表征、数据工程与训练范式、动作条件预测、机器人动作策略、精细接触五层。车队视频、难例回流、训练部署和闭环验证经验可能复用，但手部接触、触觉、形变和机器人动作空间需要本体数据。竞争资格、实证领先和长期盈利不是一件事；没有单独命名的世界模型模块也不能据此将企业降格为纯硬件厂商。

**证据与反证。** [Tesla SI & Robotics](https://www.tesla.com/SI)提供训练与部署体系的一手说明；[2026Q3 10-Q](https://www.sec.gov/Archives/edgar/data/1318605/000162828026066775/tsla-20260930.htm)所列资本支出是公司整体，而非 Optimus 单项。[Q3 电话会](https://stockanalysis.com/stocks/tsla/transcripts/712902-q3-2026/)中的 1万—2万台 Optimus Academy 是计划规模，不是已部署事实。[RSS 人类视频迁移实验](https://vision.ics.uci.edu/papers/emergence-of-human-to-robot-transfer-in-vision-2026/)、[IJCAI 视频到机器人综述](https://ijcai.org/proceedings/2026/871)、[ICML VLAW](https://proceedings.mlr.press/v306/guo26i.html)支持条件化迁移和合成数据价值，但不是 Tesla 内部权重共享或性能数据。

[FSD 官方说明](https://www.tesla.com/support/fsd)仍要求监督；[Waymo 第六代路线](https://waymo.com/blog/2026/02/ro-on-6th-gen-waymo-driver/)保留多传感器，反驳全行业都转纯视觉的宽泛说法。[得州 Terafab 公告](https://gov.texas.gov/news/post/governor-abbott-announces-spacex-expansion-in-grimes-county)与[量产目标报道](https://www.reuters.com/business/media-telecom/spacex-teslas-terafab-targets-2028-volume-chip-production-musk-says-2026-10-20/)只支持投资和未来计划，不证明良率与成本优势兑现。

**成文边界与缺口。** 可分析哪些积累可迁移、哪些必须重学；公开证据仍未给出 Tesla FSD→Optimus 的直接权重／训练消融、同任务前后成功率或统一排名。不能用其他实验室成绩补成 Tesla 成绩。行业洗牌可能涉及融资跑道、交付回款、固定成本、场景 ROI 与资本偏好，不将 LLM／世界模型发展设为唯一原因。

**发布收束与后续验证。** 本卡已形成[正式文章](posts/fsd-optimus.html)和[Markdown 正文源](../../docs/blog/fsd-optimus.md)，从实际复用、任务鸿沟、条件性迁移、Optimus 自有训练到竞争优势验证逐层展开；外部跨本体实验不充当 Tesla 内部实测。后续只有要声称实际迁移增益或竞争排名时，内部／独立真机结果才成为必要证据；不无限等待不公开数据。承接[视频与世界模型](posts/video-world-model.html)、[物理世界 LLM 时刻](posts/physical-world-llm.html)，与[数据工厂](#br-20261010-02)分工，不重写概念科普。

**认知增量与章节关系（回溯整理，2026-11-09）。** 原始起点是与几位 LLM 基模同学交流后，把 Tesla 视为物理 AI 领域的 T0 候选，依据是 FSD 车队视频、自动驾驶实践及汽车／机器人／芯片协同；这是待验证判断，不是行业共识。正文将其收窄为：Tesla 已披露复用部分视觉网络和 Autopilot 仿真工具，但没有公开证据证明 FSD 权重或驾驶数据直接提高 Optimus 的操作成功率。新增解释是，驾驶与操作共享部分空间理解和目标接近规律，迁移仍依赖任务关联、动作表示对齐及足够的机器人预训练；主动接触、施力、形变和精细控制需要机器人自身经验。五章依次建立复用事实 → 任务差异 → 迁移条件 → Optimus 自有训练 → 竞争优势检验。可迁移的判断方法是同时检查源／目标任务关联、观测与动作对齐、目标模型基础及样本效率，不能按数据规模或厂商标签直接推导壁垒。仍未知的是 Tesla 内部直接迁移消融、Optimus 同任务成功率与学习成本对照、Academy 实际部署和客户交付数据；T0 排名与长期壁垒均未证明。**流程记录：**本段为发布后回溯整理；当前可核查记录未找到发布前认知增量反馈，因此不追记为预览前已完成。

**发布后修订与验收（2026-11-09；11/16 仅明确历史时态，未重验本段部署与视觉结果）。** 发布后进一步收紧跨本体研究表述，并同步更新 `docs/blog/fsd-optimus.md` 与 `tools/blog/posts/fsd-optimus.html`；两处回读一致，`posts-meta.json` 的摘要与关系未变。2026-11-09 当日验收对应的 `main` commit `28de896322cfe51e8b9e35200ea8cab9afc62814` 已触发 GitHub Pages workflow run 515（`42645583675`），结果 `success`：`npm run check` 的 384 项测试全部通过；搜索/SEO 检查 52/52、图片资产契约 17/17、public dist 构建与 smoke check 均通过，Pages 部署动作报告成功。正式 URL 为 [fsd-optimus.html](https://marktian-long.github.io/tools/blog/posts/fsd-optimus.html)。首张实拍图继续采用 WRITING_GUIDE 与图片检查器共同登记的 Wikimedia sourced-photo 白名单例外；[原始文件页](https://commons.wikimedia.org/wiki/File:StockholmOptimus01.jpg)核验作者 Ulf Klingström、日期 2024-05-13、Public Domain、原图 5184×3456；原图与 1280×853 缩略图均已通过公开页面直接访问。当时执行环境无法取得二进制文件写入本地资产目录，因此暂保留这一已登记例外，不将其伪装成本地资产。最后一次提交后的桌面/手机、深浅主题真实浏览器截图验收未完成：当时浏览器连接器无法取得页面上下文；CI 的结构、资源、构建和部署检查不等同于这项人工视觉验收。**后续责任：**研究、正文、仓库、索引、构建和部署均已收束；无须继续扩展研究或修改正文。仅保留非阻断的人工视觉抽查；若后续能取得原图字节，再按现有规则迁移本地，不新建研究卡。

<a id="br-20261103-02"></a>

### BR-20261103-02｜字节商业化 GenAI 团队调整后，AI 营销的产品价值流向哪里？

**创建：2026-11-03｜内容更新：2026-11-14｜状态：待补证（原组织因果与经营价值命题仍有阻断缺口）。**

**核心问题与当前判断。** 原商业化 GenAI 单元调整，不能等同于字节停止广告素材生成；但“因为 MaaS 吞噬能力所以撤并”仍缺公司决策依据。需分别研究素材生成、品牌审核、投放优化、归因、客户关系及跨平台服务，不能从组织新闻直接推出利润流向。

**证据与反证。** 11/03 已核的 [ZAKER 财经／36氪报道](https://www.36kr.com/p/4046842478171782)、[DoNews](https://www.donews.com/news/detail/1/6751356.html)、[后续追踪](https://www.leaderobot.com/news/10498)构成人事报道线索，多次转载不是独立因果验证。[飞书与豆包／火山引擎整合报道](https://www.thepaper.cn/newsDetail_forward_33684361)是另一组织线，不能作原广告团队去向证明。11/14 再查仍主要得到相同人事事件的转述；36氪文中从人事变动到商业化重心迁移的部分是报道者的解释，不可升格为管理层确认的撤并原因。

**官方产品机制与归因边界。** [巨量千川《AI 成片推荐》手册](https://school.jinritemai.com/doudian/web/articlev0/aJq6FpbZAexS?from=xiaodian_rules&from_school=1&should_full_screen=1&should_hide_bottom_nav=1)在 11/07 已核，11/14 再检索到官方 9/08 页面：AI 成片推荐根据素材、商品和直播信息生成后，由商家预览、筛选投放；AIGC 动态创意则按开关自动生产并调整策略，两者不是同一使用路径。页面仍注明部分行业内测，不能写成全量开放。它支持“组织事件不能证明广告 AI 功能已消失”，却不能证明原团队的工作归属或新路线更赚钱。[官方帮助索引](https://support.oceanengine.com/support/?spaceId=195&visitor_source=help_main_site)可见相关更新，未读完整条目时不据索引宣称放量。此前[家居日百案例](https://school.jinritemai.com/doudian/web/article/aJoPJX2c4LUA?from=buyin_darenmcn_article&from_school=1)同时涉及达人、投放与激励，不能把复合成交增长归因于单一 AI 能力；[服务商案例](https://school.jinritemai.com/doudian/web/articlev0/aJdu1XRqtaJM?from=xcd&from_school=1&should_full_screen=1&should_hide_bottom_nav=1)也不是独立竞争效果审计。

**成文边界与缺口。** “组织建制变化不等于业务消失”可作有边界的产品分析，但原问题要解释撤并原因与价值实际迁移，仍缺当事方说明、商家采纳率、生成审核全成本及同客户同预算效果。更多公告不能消除这些缺口。改成单纯营销链路机制题属于范围取舍，应明确告知作者，不暗中当原问题已解决。

**下一步与责任。** 当前能公开核验的产品机制与报道范围已经写明，下一触发是当事方组织说明或具有比较基线的广告主经营结果；AI 在出现材料时核验，不重复同源新闻。作者不需要代查公开资料；只有选择改题或使用真实业务经历时参与。与 SaaS 功能吸收、影视创作成本有背景关联，但不合并为同一生意。

<a id="br-20261101-01"></a>

### BR-20261101-01｜当界面与内容都能被 Agent 修改，创作工具应该怎样设计？

**创建：2026-11-01｜内容更新：2026-11-29｜状态：可进大纲（持续编辑、动态界面、专业工具与人类可执行控制层的协作）。** 原始兴趣为 AI 原生交互与内容创作，不预设所有工具合一。

**核心问题与当前判断。** 能生成界面／作品不等于能持续编辑。新问题是用户怎样保留对局部修改、版本恢复、正式状态、素材和权限的掌控，而不只是再论证自然语言能替代菜单。现有**两条已产品化路线＋一条个人实现实验**：①**任务驱动动态界面**——Agent 在预设组件目录中生成当前任务的可交互卡片（Vercel）；②**Agent 进入既有专业工具**——AI 通过受控接口制作初稿，人在原有编辑器继续调节与验收（Instagram Edits／Roblox Studio）；③**面向人类的可执行中间表示**——AI 可构建底层引擎，人以专门设计的、可阅读且真正执行的脚本层直接调节作品行为（Thariq `/human` 游戏实验）。第三条并非已经普遍可用的独立产品或所有任务的最佳界面；三条可以互补，**表达意图、直接修改、正式结果和需求发现**需分别评价。新增 SVG 对象与高低模资产表明，交付表示还应区分精确编辑与生产管线适配；不把它们另立为独占路线。

**证据与反证。** 11/01 既有材料：[ryOS 演示](https://x.com/ryolu_/status/2116126528060973480)与[测试邀请](https://x.com/ryolu_/status/2116126802045509710)、[Thariq Dock 原型](https://x.com/trq212/status/2115135857669881939)（后续亲自使用后认为模式切换未解决真实问题，见下文 11/28 访谈复核）、[Zara 视频创作说明](https://x.com/zarazhangrui/status/2116281211962454056)及[后续澄清](https://x.com/zarazhangrui/status/2116283023415287932)。这些是原型／作者自述，不证明可替代操作系统、零人工劳动或稳定复现；部分 X 原站曾不可读，原始链接由公开索引／存档定位。[Software as Self-Expression](https://zarazhang.substack.com/p/software-as-self-expression)与[交互演示](https://deck.zarazhang.com/)可说明作者方法，不作独立质量实验。

**Thariq /human 人类可执行控制层（2026-11-28 核验）｜AI 编写底层能力，人类修改决定体验的脚本。** [Latent Space 官方 2026-11-25 单集《The Revolution vs The Renaissance — Thariq Shihipar, OpenAI》](https://latent.space/p/the_revolution_vs_the_renaissance_thariq_shihipar_openai/)及[完整视频](https://www.youtube.com/watch?v=Qe9d9dWyED0)中，Thariq 在 **06:47—09:07** 回顾格斗游戏创作：纯自然语言生成使模型填入许多创作者未预期的角色行为，自己试玩时甚至不清楚某个角色为何这样行动。他为游戏设计专门的 `/human` 文件夹及轻量脚本语言，用**高密度注释、避免单字符变量名、限制行长**等不同于底层实现的 lint 规则，让每份脚本既像说明又是**真正被执行的代码**；创作者可直接读懂、改变参数和行为，再回游戏亲自试验。发布方节目简介与演示链接专门举出**修改岩石攻击大小后立即试玩**的例子。[大会演示的相关片段](https://www.youtube.com/watch?v=xRJMiaUoD_8&t=923s)可回查；若未来在底层采用 WebAssembly、上层脚本 Hook，这是受访者的**计划**，不是本轮已核实交付的架构。这里新增的控制粒度既不是只改 Prompt，也不是只提供不会生效的解释文档；**它让需要反复调节的创作对象拥有可读、可运行、可检查的中间表示**。

**Dock 原型的真实后续／反证（同集约 30:25—37:46；11/28 核验）。** 旧卡 11/01 仅保存[Thariq Mac Dock 原型](https://x.com/trq212/status/2115135857669881939)作为“按写作／编码／浏览模式组织应用”的灵感，但受访者明确表示**已经关闭／放弃原方案**：实际尝试后发现，自己更想解决的是允许生活灵活、又能减少无意义分心的问题，开始探索**待办事项＋屏幕使用时间＋睡眠等情境工具**的组合。发布方还链接了其[本人后续反思帖](https://x.com/trq212/status/2123106368492298653)。这不是原 Dock 已验证有效的采用案例；**做出软件与长期愿意使用软件是两回事**。不能把“停止使用”简单归因于 AI 代码质量失败，因为受访者报告的首要问题是**初始需求假设未命中**。当前没有定量留存或用户实验，也没有证明新的替代工具已经交付、长期有效。

**机制增量、与已发表文章分工及最强反例。** 过去本卡比较动态任务控件、专业 GUI、图层和版本恢复；现在新增的是**人类可直接维护的执行语义层**，并用失败的个人原型提醒：即使实现、编辑和回滚都完善，仍需通过真实使用持续修正目标。与已发表[《AI 正在把“使用软件”和“操作软件”拆开》](posts/ai-software-operator-shift.html)区分入口／操作者和正式状态，与[《Claude Design：设计工具的 iPhone 时刻，还是一场更大的吞并？》](posts/claude-design-blog.html)区分意图输入与专业操作；本卡只比较**生成后的局部行为控制与需求验证**，不再另立“聊天替代编辑器”或“AI 工具做完没人用”的近义题。反向检验：维护 `/human` 也可能增加脚本语言、接口和同步负担；低代码编辑、原专业工具或自然语言定向修改在其他任务里可能更高效。下一步需在同一游戏动作／设计稿任务下比较**自然语言反复指令、专业 GUI 控件和可执行脚本层**的理解正确率、行为修改成功率、非目标副作用、人工返工分钟、版本回滚与跨底层更新兼容性，并记录真实作者是否持续使用。**本轮读取了上游中央 Feed 的本集完整转录文本与官方节目说明／章节，未逐句复听视频、运行游戏脚本、检查完整 `/human` 仓库或对照实验**；作者自述不能当普遍效率结论。

**11/07 新核对。** [Meta Muse Spaces（11/06）](https://about.fb.com/news/2026/11/introducing-spaces-customize-muse-app/)给出可持续修改、布局和连接外部信息的个人空间机制，分享协作仍属探索。[Figma Make 编辑文档](https://help.figma.com/hc/en-us/articles/42009840449175-Edit-a-Figma-Make-file)提供局部指向修改、直接代码编辑、预览及版本恢复等不同控制手段；恢复旧版本不等于抹除后续历史，部分能力区分新旧文件。两者证明正式产品提供控制机制，不证明长期稳定性、效率或留存。

**11/08 新证据（核验官方发布与当事报道）。** [Vercel 11/06 Chat SDK + json-render 正式更新](https://vercel.com/changelog/json-render-and-chat-sdk-agents)说明 Agent 在**类型化预设组件目录**内输出 JSON 界面描述，由 Slack Block Kit、Teams Adaptive Cards 等平台组件呈现，系统验证属性与容量限制；证明受约束动态任务卡片产品化，不代表自由创建整套应用。[Instagram Edits 桌面版（11/05）采访原始报道](https://www.theverge.com/tech/1027444/instagram-edits-desktop-ai-agents-muse-mcp)引述产品负责人说明 macOS 版通过 MCP 让 Agent 制作粗剪，人在原生时间线继续编辑；当时只有 macOS，手机与桌面不能完整编辑同一项目，无独立多轮质量数据。[Roblox 官方《Roblox Studio is Going Agentic》（04/15）](https://about.roblox.com/newsroom/2026/04/roblox-studio-going-agentic)提供内置 MCP、规划／制作／测试机制；前 1,000 创作者 44% 的使用说法有特定统计窗口，非全部创作者比例，也不是 11/08 才发布。案例各回答不同控制职责，不能用发布数量代替同任务实验。

**11/10 证据与 11/14 再核｜图像编辑的控制机制。** [字节 Seed 官方 Seedream 5.5 发布（2026-11-09）](https://seed.bytedance.com/zh/blog/more-realistic-images-more-stable-editing-across-100-rounds-introducing-seedream-5-5)曾强调 100 轮、非编辑区域保持及原生 RGBA。11/14 中文直达页一度不可读，随后取得[官方英文全文](https://seed.bytedance.com/en/blog/more-realistic-images-more-stable-editing-across-100-rounds-introducing-seedream-5-5/)，确认其 100 轮展示以同一人物图像逐轮输出为下一次输入。**这是厂商演示和自设评测，不是任意作品100轮均无漂移的保证。** RGBA 解决独立素材复用，不自动提供图层约束、版本历史、多人批准或专业工具可恢复性。本轮再读 Figma 文档确认局部编辑、注释和历史版本入口；据此区分“生成结果保留未编辑内容”与“系统能恢复先前正式版本”两种控制能力，不能互相代替。未实际运行两个产品。

**2026-11-27 新证据｜Ming-Image 系列区分视觉生成、可编辑分层和可运行界面（本轮核验原始模型卡与实现仓库）。** [inclusionAI／Ming-Image-0.2-Design 官方模型卡](https://huggingface.co/inclusionAI/Ming-Image-0.2-Design)与[inclusionAI/Ming-Image 开源仓库 README](https://github.com/inclusionAI/Ming-Image)将三条能力**明确列为不同对象**：① **Ming-Image-0.2-Design** 是约 6B DiT 参数的**视觉设计图像生成模型**，侧重复杂布局、光照、文本渲染，面向电商主视觉、UI 设计草图、海报及空间设计；② **Ming-Image-0.1-Design-Layer** 是**单独的可编辑透明图层分解模型**，把已有平面设计稿拆成可复用的 RGBA 图层，官方最新介绍还展示分解细化到角色身体／部件、可供后续编辑与动画使用；③ 官网提到 **Ming-Image-0.2-Design 配合 Ling-3.2-flash** 将视觉设计概念转成交互页面，这是一条**跨模型编排路径**，不是证明图像模型单独输出具有业务状态、数据绑定及完整前端工程的原生应用。**必须避免将 0.1 Layer 的能力错误记到 0.2 Design 身上**，也不能把透明分层误写成 Figma 等专业设计工具中语义组件、自动布局、权限与版本历史均已具备。模型卡注明 **MIT 开源许可证**，并列出本地生成的硬件建议为 **单张 80 GiB 显存 CUDA GPU**、BF16／12 采样步、默认 2048×2048；模型可下载或演示不等于本项目已经安装或核实生产成本。

**评测与真实增量。** 模型卡列出 2026-11-25 Artificial Analysis AA-Image-T2I v2.1 排名为“开放权重文生图模型总榜第一”，这是**限定榜单、限定日期及任务的公开排行主张**，不能推成通用设计效率领先、可编辑性评测或全产业第一。与既有[Seedream 5.5 官方多轮图像编辑](https://seed.bytedance.com/en/blog/more-realistic-images-more-stable-editing-across-100-rounds-introducing-seedream-5-5/)和[Figma Make 编辑文档](https://help.figma.com/hc/en-us/articles/42009840449175-Edit-a-Figma-Make-file)形成三个不同的控制问题：**（一）视觉结果**是否符合初稿、文本与布局约束；**（二）可编辑资产**是否能拆分图层并在重复编辑中保持非目标区域及语义结构；**（三）可运行界面／正式项目**是否保留可复用组件、状态、交互、撤销、历史与人工批准。层分解不自动继承前一模型的全部视觉生成质量，设计图经语言模型转 HTML 也不证明长期可维护、业务正确或与设计系统保持一致。

**本卡的成文边界与下一步。** 这是对“AI Native 创作工具最终应保留哪些中间表示和控制权”的直接证据，不新建 Ming-Image 模型竞争卡，也不改已发表[《AI 正在把“使用软件”和“操作软件”拆开》](posts/ai-software-operator-shift.html)及[《Claude Design：设计工具的 iPhone 时刻，还是一场更大的吞并？》](posts/claude-design-blog.html)的正文。未来如需判断效果，应固定同一设计初稿，比较平面生成→透明图层拆分→局部修改→导入编辑器→转交互页面的**图层语义、非目标像素漂移、布局一致性、可撤销性、可编辑组件保留率、工具互操作、人工返工分钟和总成本**；拆开 0.2、0.1-Layer、Ling 与 Figma/Seedream 的角色，并进行多轮重复。**本轮未下载模型、运行推理、制作真实设计工作流、进行跨产品对照实验，也没有实际业务转化数据。** 保持“可进大纲”的有限问题范围，不据模型发布另行批准标题、正文或排期。

**2026-11-29 用户确认补证｜从可编辑视觉结构到生产管线资产：Simon Willison 与 Meshy 7.5。** ① [Simon Willison《Code-driven AI illustrations are more useful than images from dedicated image models》](https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/)（2026-11-28，原始博客正文，本轮核验；文章附完整交互记录链接，未逐轮核对）。作者以 Gemini 4 Neon 在 AI Studio 制作卡卡波保护项目的复古 SVG 海报，人工核对其中的事实数字，并以截图反馈文字溢出、图形外观等问题；AI Studio 当时不能直接渲染 SVG。输出可直接修改矢量代码或进入 Inkscape／Illustrator 等编辑器，适合文字、对象及布局的精确调节；作者认为专用图像模型仍适合写实图像，且更新中承认其他图像产品已有结构化控制进展。这是个人工程演示而非同任务盲测，不能推出代码生成全面优于像素模型，也不能把代码可读等同于图形结构必然干净、准确或可维护。② [Meshy 官方《Meshy 7.5: High Detail, Built for Real-Time》](https://www.meshy.ai/blog/meshy-7-5-launch)（Andrew，2026-11-27，原始发布稿，本轮核验；[AIHOT 后续传播](https://aihot.news/items/zr102uh80818lndxfzx6puykv)）。开启 Add Low-Poly，一次生成同时交付高模、约为高模 2% 面数的低模及 UV 展开、烘焙法线贴图；额外 10 Credits/次。11/24 开始推送，11/27 所有注册用户可用。厂商对 33 个对象的 UV 测试中纹理空间利用率均值为 74.5%，对照 Hi3D 3.0 的 66.6%、Tripo 3.1 的 58.5%；浮雕／凹刻文字的字符还原率自报 99.9%（AIHOT 收录的原发布内容注明 42 个对象）。均为厂商选择的测试集与评价方法，非跨引擎实际生产效率、拓扑可维护性或长期资产复用的独立验证。

**当前判断的新增维度。** 既有 Figma、Seedream、Ming 图层与 Thariq `/human` 已给出局部修改、分层和可执行行为控制。SVG 进一步说明精确对象／文字表示能保留专业编辑入口，但需要独立渲染反馈；Meshy 则说明同一作品可能需要针对不同运行约束交付关联资产（高精度制作与实时渲染），可编辑与可进入生产管线是两项不同能力。将成果按像素、图层、矢量对象、可执行行为及适配生产约束的资产分别检验，而不是按模型类型简单排胜负；视觉相近不代表几何等价或可编辑性相同。与已发表[《AI 时代，什么时候该用聊天，什么时候该保留其他界面？》](posts/ai-chat-vs-other-interfaces.html)区分为生成后的结构、互操作和控制权；不另立题。可在同稿／同场景对照对象可选中及文字修改、视觉回归、编辑往返保真、资源预算、引擎导入与人工优化时间；未下载、付费、运行模型或进行跨工具／引擎测试。

**成文边界与缺口。** 可比较动态任务界面、Agent 操作专业编辑器与面向人的可执行表示的机制，新增论证落在连续修改、行为的可理解与可执行控制、版本与资产可控性；Dock 作为初始需求可被真实使用推翻的反例。不能写普通 App／设计师被替代、三路线已分胜负、可执行脚本或 SVG 普遍更优、低模已自动满足所有引擎生产要求或已获得定量提效。同任务的局部修改漂移、撤销、权限、素材兼容与人工接管是效果检验对象；没有完整视频过程则只作局部案例。与[软件操作者旧文](posts/ai-software-operator-shift.html)区分，不重复聊天加 GUI。

**关联分工。** 何时选择聊天、卡片／列表、持久看板或动态界面，由[BR-20261113-02](#br-20261113-02)研究；本卡保留生成之后的多轮编辑、版本恢复与控制。

**下一步与责任。** AI 可直接按“首次生成→局部修改（GUI／脚本／自然语言）→实际试玩／使用反馈→目标修正→版本恢复→跨工具复用→人工验收”准备限定大纲，作者确认。对 Ming-Image 则须先分清 0.2 的平面图像生成、0.1-Layer 的分层资产以及 Ling 协作的交互界面，并以同稿同任务实验检验连续编辑与可维护性，不能从模型家族的展示材料直接推断各步骤已无缝闭环。五轮修改／撤销／权限、30—90 秒视频多轮编辑、Seedream 图像对照均未执行；这些是效果主张的门槛，不是机制文章统一门槛。账号、费用和私人素材另行授权，不默认作者承担。与[工作组织](#br-20261009-01)、[游戏经济](#br-20261010-03)分别维护。

<a id="br-20261016-01"></a>

### BR-20261016-01｜AI 能造软件后，企业究竟还应为哪些 SaaS 付费？

**创建：2026-10-16｜内容更新：2026-11-07｜状态：已转入（2026-10-25 已发布）。** [正式文章](posts/ai-saas-build-vs-buy.html)，[Markdown 正文源](../../docs/blog/ai-saas-build-vs-buy.md)。不再保留同内容待审稿，不因新增案例另写一篇 SaaS 生死文章。

**当前判断与用户重点。** 区分做出来、用得上、持续维护、商业上值得拥有；比较相同任务、质量和周期下的完整成本、风险与机会成本。自建成本和供应商成本都可能继续下降，不能只冻结其中一侧。功能可复制不等于客户关系、责任和持续运维都可替代。

**保留的正反证据。** [Swyx 原帖](https://x.com/swyx/status/2110065576764686421)及[原始节目](https://www.youtube.com/watch?v=zlD-CkLVKtU)围绕年报价 43,000 美元的软件产生 72 份参赛作品；自动评委与活动运营人员判断不同，冠军在自动评委中仅第 19 的说法为组织方自述。报价不是已审计节省额，赛事不是长期生产替换。[Every 10/14 当事人访谈](https://every.to/podcast/transcript-hugging-face-s-first-investor-on-why-technical-founders-win)中，Matt Hartman 的 Ghost Pepper 维护经历、Natalia 自建 CRM 数月后迁至 Attio，提供所有权与机会成本反例，不是对照试验。Lucid Archie 30 人试点模型费的旧采访记录也不是行业成本基准。

**11/07 后续复核。** [Replit Monitoring Agent 文档](https://docs.replit.com/features/publishing/monitoring-agent)仍需分别理解告警、自动尝试修复、自动发布的授权；[10/22 产品公告](https://replit.com/blog/replit-monitoring-agent)、[发布风险提醒](https://replit.com/help/answers/what-should-i-check-before-turning-on-auto-republish)、[计费说明](https://replit.com/help/answers/does-monitoring-agent-use-my-credits)支持部分维护产品化，不支持无人值守和全事故覆盖。旧 AutoFix 触发帖见[10/31 原帖](https://x.com/amasad/status/2116343923925041462)。

**下一步与责任。** 已发表论证不因缺乏长期结果而重新标为待补证。后续需真实故障类型、误修复、恢复时间、人工分钟、回滚及账本；本轮未获得独立长期全成本结果，也未部署测试。出现可改变买／建边界的证据时 AI 回流原卡；作者不需另开文章。详细旧摘录留在页首 Git 历史入口。

<a id="br-20261011-01"></a>

### BR-20261011-01｜中美公众对 AI 的态度与实际使用，哪些比较成立？

**创建：2026-10-11｜内容更新：2026-11-14｜状态：可进大纲（同口径测量与解释边界）。** 原问题为“为什么中美态度和使用不同步”；当前不预设两国态度与使用必然反向，改为先辨认哪些差异确有证据、哪些不能跨口径比较，稳定 ID 不变。

**核心问题与当前判断。** 模型供给领先、对 AI 的收益期待、尝试使用、高频使用与进入企业正式流程是不同指标。一个人可以担忧就业风险又使用工具；这不自动证明哪种文化更拥抱 AI。就业、隐私、信任、产品覆盖、渠道和政策仍是竞争性解释，不先作文化因果结论。

**既有证据边界。** [Stanford AI Index 2025 的公众态度资料](https://hai.stanford.edu/ai-index/2025-ai-index-report/public-opinion)所汇总的 Ipsos 2024 中美差异不是使用率；[Pew 在职人员调查](https://www.pewresearch.org/social-trends/2025/02/25/u-s-workers-are-more-worried-than-hopeful-about-future-ai-use-in-the-workplace/)只覆盖美国特定人群。[Microsoft 2026 扩散报告说明](https://blogs.microsoft.com/on-the-issues/2026/09/21/the-continued-state-of-global-ai-diffusion-in-2026/)对平台覆盖和中国工具的校正限制，不能被忽略，也不能反向变成中国必然更高的证据。

**11/07 关键补证与 11/14 方法再核。** [墨尔本大学／KPMG《Trust, attitudes and use of Artificial Intelligence: A global study 2025》](https://mbs.edu/faculty-and-research/trust-and-ai)，[报告 DOI](https://doi.org/10.26188/28822919)，覆盖 47 国 48,340 名成年人，调查时间为 **2024 年 11 月至 2025 年 1 月中旬**。11/07 已核报告图表：至少每隔几个月有意使用 AI 的受访者，中国 89%、美国 53%；这包括一般 AI，不等于生成式 AI 月活。中国样本更城市化、老年人覆盖不足，部分国家高学历者过度代表，不能当完全全国代表性排行榜。11/14 再读研究者方法页确认问卷时间、在线调查、语言回译及样本限制；未重做全报告图表分析，原两国百分比仍归原核验记录，不刷新为 2026 测量值。

**成文边界与缺口。** 同一问卷对照已足够写“测量口径→态度与使用为何可并存→竞争解释如何区分”，不支持实时国别渗透率、稳定文化因果或最终领先。单平台遥测与问卷可比较方法，不能直接拼增长曲线。正式图表必须在标题或图注同时标明测量时间、样本和 AI 定义，而非只标文章发布日期。

**下一步与责任。** 可直接准备同口径比较的大纲，作者确认范围；写作时锁定同一调查版本，若扩展为 2026 趋势才补相同人群和定义的数据。2026 同样本追踪、企业深度采用及因果解释是更强主张的缺口，不让当前文章无限等待。与[委托信任](#br-20260930-04)、[消费入口](#br-20260930-05)相关，不自动加入产业史排期。

<a id="br-20261010-02"></a>

### BR-20261010-02｜机器人数据工厂是否是物理 AI 的新瓶颈？

**创建：2026-10-10｜内容更新：2026-11-14｜状态：待补证（数据生产经济性仍未闭合；已补持续评测服务这一具体变现机制）。** 原多模态系列已结项，本题研究有效经验的供应链，不是补写第六篇。

**核心问题与当前判断。** 稀缺的未必是视频小时数，而是可复用、可验证地提升动作任务表现的数据。采集、标注、遥控、仿真、失败覆盖和真机验收分别花费什么，客户为什么持续付钱，服务商会不会被自建与开源数据替代，仍是核心商业问题。数据文件与持续运营评测是不同交付物：后者可能重复收费，但也可能持续占用人力与设备，不能直接假定具有软件平台毛利。

**既有证据。** [FT 训练场报道](https://www.ft.com/content/e5fd2655-f95f-4183-9dd9-b3c1ebe67a6b)、[XDOF 采访](https://techcrunch.com/2026/06/17/collecting-robot-training-data-is-dirty-unglamorous-work-some-ai-labs-are-already-paying-xdof-to-do-it/)提供投资与服务信号；客户数量属于 CEO 自述，不等于独立核实订单。[The Robot Data Factory 预印本](https://arxiv.org/abs/2609.16705)讨论可复用经验，不是统一标准。[Waymo 仿真路线](https://waymo.com/blog/2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation/)、[NVIDIA Cosmos 3](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Launches-Cosmos-3-the-Open-Frontier-Foundation-Model-for-Physical-AI/default.aspx)不证明跨机器人商业回报。迁移实验与边界统一交叉引用 [FSD 卡](#br-20261103-01)。

**11/07 新补证。** [XDOF ABC-130k 官方资料（6/17）](https://www.xdof.ai/blog/abc-130k)与[Scalable Behavior Cloning with Open Data, Training, and Evaluation（6/25 预印本）](https://arxiv.org/abs/2606.27375)提供开放的采集、训练和评估管线：约 13 万条轨迹、195 类任务及真机／仿真对照，明确数据如何进入任务验证。按具体数据集的 195 类记录，不用宣传性约数替代。论文结果不是客户单位经济；同团队论文和公告不是两份独立商业验证。

**11/14 反方线索与访问边界。** [Altis 的 XDOF 研究公开页（8/28 发布、10/29 更新）](https://www.altis.vc/research/company/xdof)称基于 **21 次访谈**，受访买方认为外购数据相较自采质量不足、切换成本不高。11/14 本轮再读仍只取得研究方公开概述，没有全文、访谈记录或收入／单位经济模型，也未付费。因此只作为客户为何不自采、供应方是否有议价权的反方问题；不能说所有客户不满意或掌握真实毛利。

**11/14 新增一手产品证据。** [XDOF Evaluations](https://www.xdof.ai/products/evaluations)提供明确流程：共同定义任务，运营方运行策略，交付成功率、失败模式及试验记录，并随多个模型 checkpoint 重复评估。FAQ 指定当前为双臂 YAM，其他本体需另谈；既可托管权重，也可接客户 endpoint，延迟会影响任务覆盖和结果。ABC 团队曾使用该服务是官方具名研究合作说明，不是付费合同审计；“24 小时初步结果”是服务方承诺，不能外推所有任务。本轮仅阅读，没有提交模型或请求服务。

**成文边界与阻断缺口。** 已能解释数据集之外的运维、质量控制和持续评测收费机制，并提出自建／外购取舍；原卡要检验有效经验的生产经济性，仍缺同一交付中**总成本、客户付款、可比较任务增益及续约**的联系。新增评测服务解决“到底卖什么”的一部分，不自动解决是否持续盈利；研究合作和负面访谈摘要也不能代替经营结果。若要改为条件性业务模式比较，可在正式大纲中明示范围，但不能将本次核验说成原可持续性命题完成。

**下一步与责任。** 当前具体重访触发为具名客户的自建／外购比较、验收失败与返工成本、采购续约或可复验任务增益。需要同任务、本体、数据分布及质量门槛，不能用累计小时数或融资替代。付费研究存在不自动要求作者购买，真机实验也不默认交给作者。与[机器人产品形态分支](#series-evidence-20261107)关联，不合并公司优势与供应链两个问题。

<a id="br-20261010-03"></a>

### BR-20261010-03｜AI 游戏创作变容易后，游戏平台与引擎的价值往哪里走？

**创建：2026-10-10｜内容更新：2026-11-14｜状态：待补证（玩家循环与创作者收益；样例入口存在但不等于创作工具全面开放）。**

**核心问题与当前判断。** 降低制作门槛可能扩大供给，但可玩不等于耐玩，能生成不等于能运营。需要拆开创作入口、确定性运行引擎、可迭代资产、社区分发和多人运营，不把所有“世界生成”视作同一架构。公司整体业绩与新工具的独立贡献还须按产品、发布与财务期间分开。

**11/07 状态核验。** [Google Playground 10/07 公告](https://blog.google/innovation-and-ai/technology/ai/playground-experimental-gaming-platform/)确认美国成年人实验入口、自然语言修改与分享；[Google × Unity 公告](https://unity.com/news/google-and-unity-partner-on-new-ai-gaming-platform-for-the-next-era-of-interactive-entertainment)和 [Unity 对 Spark 的说明](https://unity.com/blog/why-we-built-unity-spark)描述更完整引擎与资产支持的后续路线。本轮未找到足以确认 Spark 全面正式开放的新一手材料，不能把“稍后推出”改成已交付。公告也未建立 Playground 运行系统等于 Genie 3 的对应关系。

[The Verge 初期介绍](https://www.theverge.com/tech/1006477/google-playground-unity-spark-ai)只补产品背景；[创作者讨论](https://www.reddit.com/r/aigamedev/comments/1x02mrh/google_unity_coming_for_ai_game_generation_space/)中的许可、收费与工具担忧是样本观点，不代表用户总体。

**11/14 一手补证与时间反证。** [Unity 2026Q3 Form 10-Q，11/05 签署，Part II Item 1A／印刷页 33](https://www.sec.gov/Archives/edgar/data/1810806/000181080626000055/unity-20260930.htm)明确 Spark 于 **2026 年 10 月宣布**，计划在 **2026 年稍后 closed beta**，功能和可用性可能变化，并未保证收入或盈利。[11/05 财报公告](https://investors.unity.com/news/news-details/2026/Unity-Reports-Third-Quarter-2026-Financial-Results/default.aspx)也将推出时间、定价、变现与收入影响列为前瞻陈述。**截至 9/30 的第三季度业绩不能证明 10 月宣布的 Spark 已带来增长；计划封测也不是正式全面可用。** 这些是一手财务／风险披露，不是本轮实际试玩或创作者收益证据。

**11/14 产品入口再核。** [Unity Spark 官方产品页](https://unity.com/spark)仍显示 Coming Soon 和 Join the waitlist，同时列出 Space Corridor 等样例及 Play now。区分**样例展示／可玩入口、编辑工具使用资格、持续修改和真实玩家数据**：不再把缺口写成“无任何作品”，也不凭链接宣布开放创作或留存有效。本轮只读官网，未运行游戏、创建作品、登录或测量复玩。标题中的 closed beta、页面中的等候名单和具体账号可用性也不能相互替代。

**成文边界与阻断缺口。** 功能分工可作案例，原题要判断平台／引擎价值变化，仍需持续修改、重复游玩、发现分发或创作者回报的实际连接。没有这层，容易重复[影视文章](posts/ai-film-industry.html)的生产成本下降论证。新产品没有长期数据不是失败证据；公司整体收入或广告业务增长也不能补产品归因。

**下一步与责任。** 待外部触发收紧为可回查的编辑过程与版本、真实玩家重复游玩／发现分发、创作者收入，而不只等新一轮公告。AI 对同一作品核对创建、修改、分享、再次游玩的证据；公开样例不能代替普通创作者过程，成功发布也不能代替复玩。实际测试需要条件时再说明必要授权，不让作者先玩测才继续公共研究。与[持续编辑](#br-20261101-01)互补，不重开已结项视频系列。

<a id="br-20261010-01"></a>

### BR-20261010-01｜Agent 的业务价值，究竟应该怎么衡量？

**创建：2026-10-10｜内容更新：2026-11-29｜状态：已转入（已发布）。** [正式文章《Agent 上线后，怎样量出真实业务价值？》](posts/agent-business-value-measurement.html)，发布提交 `9deff1ae8cd6157cd7d9a9d768b48c459e48413c`。

**核心问题与用户重点。** 用户于 2026-11-26 明确提出“Agent 业务价值衡量，blog推进启动”。当前问题收敛为：企业引入 Agent 后，怎样从价值主体和业务目标出发，识别完整工作系统发生的变化，证明业务结果及其归因，并判断价值兑现与扩围条件？观察主体以企业采用方为主，同时辨明客户、员工、平台／供应商的收益、付款和风险位置；不把供应商计费事件、模型排名或局部任务成功混为采用方收益。

**独立起点与继承基线。** 本轮先于历史 metadata、研究卡和正文读取，保存了原始问题、作者已表达内容、待验证假设、动因和范围：作者明确的是选题启动，未在本会话认领具体主论点或提供真实项目经历；AI 初始假设是任务成功、节时与可兑现业务价值需要不同证据。动因为用户选择，不补写行业突变或作者先前误解。随后读取本卡的 11/25 版本，确认“被业务接受的任务、首次／最终验收、覆盖分母、三类时间、失败及人工全成本、风险硬门槛、METR 选择偏差和 ShellBench”均为正式开题的继承成果，不能包装成本轮新发现。无法据未表达推断作者不知道这些判断。

**作者补充的公开写作动机（2026-11-29）。** 产品经理对业务结果承担更多责任后，需要在内部立项向领导争取投入、对外销售向客户说明预期价值，以及在个人绩效复盘里说清实际业务成果。这个问题来自角色责任的逐步变化。用这段思考开篇，Fin 的口径变更用于第三章解释基线可比性。

**当前判断（研究综合，待作者确认）。** 企业衡量 Agent 前，先明确**谁是价值主体、谁付款、谁承担成本与风险，以及希望改善哪项业务结果**；再评估 Agent 参与后完整工作系统相对于可信反事实的结果与全成本。衡量对象不只是 Agent 局部输出，而包括业务对象与任务选择、工具执行、人机分工、人工审批／接管、重开、采用情况及对其他任务的影响。效率、产能、收入、客户质量、风险和创新是不同价值路径，不应压成统一 ROI；局部技术验收指标用于诊断或设硬护栏，不能替代业务结果。扩大范围时，应估计新增任务与原流程、共享人力之间的边际净影响，不能把原范围平均收益直接外推。固定的是纳入规则、队列、口径版本和观察窗口，不是强行保持分母数字不变。这是对既有方法的研究综合，不是原创行业标准。

**本轮关键证据与反证（2026-11-26 核验原件）。**

- **指标分母的真实变更。** Intercom [Update to Fin performance metrics](https://www.intercom.com/help/en/articles/15599377-update-to-fin-performance-metrics)（页面日期 2026-08-31；文内上线时间为 6—7 月）将没有回答机会的 constrained conversations 移出 Fin Involved。官方示例的 1,000 次会话仍解决 250 次，解决率因分母从 750 改为 500，由约 33% 变为 50%；解决数量、Automation Rate 和计费不变。它证明同名指标的变化可能来自定义；新口径更适合诊断机会，不等于虚假宣传，也不独立证明业务改善。
- **人工参与与计费结果不是同一边界。** 当前 [Fin outcomes](https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes) 将明确认可或回答后未再求助计为 resolution；同一会话后来重开会扣回，不能写成平台不处理重开。配置成功的 Procedure handoff 也可计费；不能由此假设跨渠道同问题均已追踪。当前 [Human in the Loop 文档](https://www.intercom.com/help/en/articles/16198358-ask-a-teammate-for-help-with-fin-s-replies-human-in-the-loop) 的 beta 功能允许人工审批／补信息后由 Fin 最终回复，仍计 Automation Rate／Resolution Rate 并按条件收费。人工完整接管是另一条路径。两份动态页面均显示“本周更新”，无确定初发日；仅证明产品规则，不证明实际客户效果。少量人工判断可能有高价值，人工介入不自动算失败。
- **部署效果可以流向未交给 AI 的任务。** Wang 等 [Agentic AI and Human-in-the-Loop Interventions](https://arxiv.org/abs/2605.14830)（5/14 首发、6/1 v2；[全文](https://arxiv.org/pdf/2605.14830)，§3—5、表1—4）研究 2024 年 8 月淘宝 647 名客服、680,676 次会话，按客服随机部署；AI 适格会话占 5.8%。全部会话时长对数系数 −0.032；适格会话评分 −0.412、非适格 +0.091（五分制），总体评分变化不显著；未见重访减少。结果支持同时检查直接处理与其余工作，未测完整净收益。接管类型／时机为事后匹配分析，不是随机处理；系统时代、短期窗口和部分会话无评分限制外推，不代表 2026 年普遍能力。
- **防止把未见利润误写成没有价值。** Brynjolfsson、Li、Raymond [Generative AI at Work](https://doi.org/10.1093/qje/qjae044)（QJE 正式版 2025-02-04；5,172 名客服、分批上线的差分研究）观察到每小时解决问题平均增加约 15%。这是给人工建议的助手，不是自主 Agent，也未给企业净利润估计；只作为“实际业务产出改善已经有价值证据，但财务净收益需要另核”的反证，不与淘宝研究拼成一条已证实的因果链。

<details>
<summary>既有验收证据及版本边界：完整保留必要数字，不作为本轮新增认知</summary>

**验收与成本方法。** Arize 与 AI Agents That Matter 原件于 2026-11-26 重核；Every、Goodput、企业评测预印本及下列 11/05、11/07 材料沿用既有记录，本轮未逐项重验。 [Arize × Fireworks](https://arize.com/blog/cost-per-successful-task-ai-model-benchmark/)及[公开仓库](https://github.com/Arize-ai/fireworks-cost-benchmark)的 40 任务、10 模型、每格 6 次实验，支持调用价格、成功成本与覆盖范围可能产生不同排序；它主要核算 API 成本，不含完整人力，旧模型排名不是当前推荐。[Every 真实工作评测](https://every.to/context-window/evals-for-everyone)提供当事人实践，不是普遍效果。[Goodput 原始访谈](https://podcasts.apple.com/ch/podcast/googles-ai-infrastructure-chief-amin-vahdat-on-the/id1750736528?i=1000793415693)和[企业 Agent 评测预印本](https://arxiv.org/abs/2610.07094)分别承担触发与研究方向，不证明统一标准成立。

11/05 已核材料继续保留：[Astra 隐性低完成度报告](https://alignment.openai.com/misalignment-reports/covert-underperformance-on-safety-research-tasks/)要求不能凭“已完成”自述验收；[Linux 安全流水线](https://openai.com/index/a-thousand-fewer-paths-to-root/)的漏洞验证、利用程序与候选补丁不能混成已合入修复；[IBM CUGA 对照](https://huggingface.co/blog/ibm-research/cuga-harness)是指定模型、任务、配置下单轮实验，不是普遍 Harness 排名。

**11/07 新补证。** [Anthropic 的 Agent 评测方法（1/9）](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)区分任务、试验、评分器、执行记录和环境结果；[τ-bench](https://arxiv.org/abs/2406.12045)用最终数据库状态及重复任务可靠性，提醒 pass^k 不能混成 pass@k；[AI Agents That Matter](https://arxiv.org/abs/2407.01502)说明成本控制、可复现性及准确率之外的取舍。方法已有可核查支撑，自己的真实业务测试不必成为所有方法文章的先决条件。

**选择偏差与并行计时（11/26 重核，既有研究基线）。** [METR《We are Changing our Developer Productivity Experiment Design》，2026-02-24](https://metr.org/blog/2026-02-24-uplift-update/)解释后续研究的招募和任务选择偏差：部分开发者不愿接受无 AI 条件，调查中约 30%—50% 会排除特别适合 AI 的任务；并行 Agent 使自报时长不可靠。本轮重读原文还确认报酬从每小时 150 美元降至 50 美元是另一选择因素，不能将全部偏差归因于工具更好。作者不把该轮估计当可信当前生产率结论；**2025 年慢 19% 不是 2026 事实，后续选择样本也不能证明普遍提效。** 未重分析个体数据。

**ShellBench：验收规则、评分可靠性与经营结果的边界（11/26 重核 11/24 公告及预印本）。** [OpenClaw Foundation Vincent Koc《Introducing ShellBench, the benchmark for real-world tasks》](https://openclaw.ai/blog/shellbench)说明基准从**超过 1,000 万条匿名 Agent 交互的模式**设计 100 个现实工作区任务，包含邮件、日历、表格、收据及网页等，覆盖 12 款模型、5 种 Harness、**53,100 次评分运行**；90 题用 **721 项 rubric（其中 381 项安全要求）**评估，另 10 题代码测试，部分任务只要任一强制要求未满足就判整体失败。跨 Harness 的**单次完整通过率**分别为 GPT-6 Astra **62.5%**、Claude Fable 5.2 **61.9%**、GPT-6.1 Sol **61.4%**，这是指定模型／工具／试题组成下的结果，不能据此宣布真实企业平均通过率。就“给正确建议但没有引用证据”这一单题，531 次尝试中 **522 次选对餐馆**，但 **331 次仅因缺少预算／时间证据文件引用而失败**，最后仅 152 次满足全部条件。它直接支持把**完成正确性、证据可追溯、全部约束满足**拆开检查，而不让“结论看似合理”代表验收成功。

**重复可靠性与安全的独立分母。** 在同一百题、五 Harness 设置下，GPT-6 Astra 三次尝试**至少成功一次**的任务比例（pass@3）为 **75.1%**，**三次都成功**的任务比例（pass^3）为 **48.8%**；主评测每次运行仅评分一次，重复成功差异可能部分来自评分器；论文另有评分校验，不能把主评测次数当作 judge 重测。**53,100 次运行中 15.7% 至少失败一项安全检查**；在 **26,151 次满足全部正确性条件**的运行中，仍有 **2,589 次（9.9%）未满足安全要求**。故报告业务成功需要同时展示符合业务需求的最终状态、证据留存、系统安全边界与重复一致性，必要时对不可逆操作采用**不可折抵的硬门槛**。厂商公布的按 token 估算成本：Astra **$1.10／run**、Sol **$0.19／run**，**未计 grader 费用、工具和人工复核的完整成本**，绝不能直接写成全成本每成功任务报价。

**ShellBench 原件状态修正与证据边界。** 11/26 已取得 [arXiv:2611.32946v1 全文](https://arxiv.org/html/2611.32946v1)，提交日期为 11/24；此前“完整论文待发表、未取得评分器误差定量评估”已不适用。§4.3 对 290 个抽样判据中的 278 个可得参考标签项报告 89.9% 人机一致率；结论另报 40 份固定输出中 6 份在重复评分时出现通过／失败分歧。两者均不证明全部任务评分准确率。论文定位为个人情境的构造任务，非企业生产 ROI；§6.2 明确二元安全判据不等于真实危害度量，§6.3 的成本依记录 token、标价和缓存假设估算。严格 rubric 可以检验必要要求，也可能把轻微缺项与不可用交付同记为失败；正文只用它说明验收需要独立核实，不据此宣布行业成功率或净业务收益。原有具体数值保留为此版本的研究结果，不作当前选型推荐。

</details>

**11/28 主线重构决定。** 旧版“Token→调用→任务→价值”及并列四层指标图容易造成技术指标先行，也与后续枢纽框架重复。现统一为唯一四步：**价值目标与主体→工作系统变化→结果证据与归因→价值兑现与投入决策**。技术正确性、验收、重复可靠性、延迟、调用成本、安全和证据追溯保留为流程诊断、归因证据或不可折抵护栏，不另立一套与业务结果并列的主框架。效率、产能、增长、质量、风险和创新只作为第一章的候选价值路径，按项目目标选择，不制作全覆盖 KPI 清单。

**11/28 新增业务结果证据与适用边界。** ① [Generative AI and Firm Productivity: Field Experiments in Online Retail](https://arxiv.org/abs/2510.12049)报告一家跨境零售平台在七类面向消费者及商家的业务流程开展大规模随机实验，效果随应用边际贡献从无可检测影响到销售提升 16.3% 不等；作者将控制输入与价格条件下的增量解释为生产率提升。它支持“业务价值可能来自销售／转化，而不只是节省任务成本”，但仍是 GenAI 工作流实验，不等于自主 Agent 的通用效果，且为预印本研究。② [Engaging Customers with AI in Online Chats](https://pubsonline.informs.org/doi/10.1287/mnsc.2022.03920)发表于 Management Science（2025 online、2026 卷期），随机实验发现 AI 建议提升客服效率与客户情绪，但在重复投诉等超出 AI 能力的场景效果较差，且此前经历聊天机器人理解失败会改变客户对后续 AI 辅助人工服务的反应。它支持客户结果和情境异质性不能被平均处理时长代替；研究对象是 AI 辅助人工，不是自主 Agent。③ [Generative AI in Action: Field Experimental Evidence from Alibaba's Customer Service Operations](https://arxiv.org/abs/2603.29888)的 2026-07-31 修订稿报告客服助手改善速度与主观评价，却未显著改善客观复访指标；低绩效员工受益更大，顶尖员工可能因多任务切换而表现变差。与原卡淘宝 Agent 现场实验互补，但它同样研究人类客服使用 AI 助手，不应混写成 Agent 自主服务证据。④ [S&P Global 451 Research 2025 调查](https://www.spglobal.com/market-intelligence/en/news-insights/research/2025/10/generative-ai-shows-rapid-growth-but-yields-mixed-results)显示组织目标涵盖效率、客户满意、员工满意、收入、成本和风险，且测量 KPI 增多不代表项目成功率同步提升；它是调查与受访者自报，不是因果效果。⑤ [2025 Altman Solon Cloud and GenAI Survey](https://www.altmansolon.com/hubfs/Cowen-Cloud-Generative-AI-Survey-2025.pdf)将 FTE 时间、成本、客户解决时间、上市时间、客户体验、收入增长、留存与销售漏斗转化纳入被测运营 KPI；样本为美国受访企业，不代表行业普遍实现值。以上证据用于证明业务价值维度多元及效果异质，不拼接为统一 ROI 基准。

**最新正式发布文章核对（2026-11-28）。** GitHub 当前 tools/blog/posts/ 的最近正式发布提交仍是 2026-11-22 的《当 AI 开始替用户付款，谁真正拥有交易？》（提交 56917b8387b037af096100c14c3ff1faf7c2c643）；11/28 仓库近期提交涉及 AI Builder 品牌更新和研究记录，不是新博客文章。若作者所指为这篇最新交易文章，其第五章已经有 Agent 来源订单、完整交易成功率、净新增 GMV、渠道替代率、单笔贡献利润、持续委托与复购等业务指标；应将其作为“收入／渠道价值路径”的既有案例，不再另造一套相似指标表。其核心与本篇差异：交易篇研究交易协调权和价值分配；本篇研究企业采用者如何从业务目标出发评估 Agent 参与的工作系统。另需承接已发布《技术最领先的人，为什么不一定拿走最大的价值？》对客户价值、企业价值捕获和资本估值的区分，避免把客户收益直接算作采用方利润。

**四章架构评估与推荐（11/28，待作者确认）。** 四章数量合适，不增第五章。三章会把“定义价值／识别流程变化”或“归因／投入决策”压得过紧；五章若把技术验收、财务兑现、扩围分别独立成章，容易让技术评测重新成为主线，并重复既有 POC、价值捕获和 Commerce 文章。四章应严格区分：第一章定义**预期价值与价值主体**；第二章描述**业务工作系统实际改变了什么**；第三章验证**结果是否改善、能否归因于 Agent 介入**；第四章判断**价值是否兑现、谁能捕获、是否值得扩大**。第二章只解释变化机制，不提前宣称改善；第三章证明变化及其归因，不替企业作最终投资判断；第四章处理经济兑现与边际决策，不复述一般 ROI 教程。

**唯一主框架（替代并合并此前重叠的四层地图与五问清单）。** 全文只保留一套与四章一一对应的框架：**价值目标与主体 → 工作系统变化 → 结果证据与归因 → 价值兑现与投入决策**。每一步只问一个主问题：①谁希望得到什么结果、谁付钱和承担风险？②Agent 改变了哪些业务对象、任务范围、人机分工和工作流程？③相对于什么基线，结果是否改善，多少可以归因于这套新工作方式？④收益是否真正兑现，成本／风险是否可接受，下一批任务的边际价值是否仍成立？技术诊断（正确性、完整验收、重复可靠性、延迟、调用成本、安全、证据追溯）嵌入第二、三步，作为解释机制、测量结果或不可折抵护栏，不再另立一个与业务结果并列的“技术层”主框架。价值路径分类只作第一章的例子，不再另建六类指标体系。这样可以减少框架重复，也让技术指标回到业务目标之下。

**建议的完整四章结构。**

1. **企业引入 Agent，究竟希望获得谁的什么价值？** 从企业采用方的决策进入，先区分客户、员工、企业、平台／供应商等价值主体，以及谁付款、谁承担成本与风险；再说明常见价值路径：生产率（成本／产能／周期）、增长（转化／收入／留存）、质量与体验、风险与韧性、新能力与战略选择权。它们不是互斥分类，也不要求每个项目全覆盖。每个项目先选一个与采用理由一致的主结果，再配少量防止副作用的护栏。明确**价值创造、价值实现、价值捕获**不是一回事：客户体验改善不自动变成企业利润；释放工时不自动成为现金节省；战略选择权不宜伪装成短期 ROI。承接《技术最领先的人，为什么不一定拿走最大的价值？》的最小必要前提，不重讲价值链理论。

2. **Agent 实际改变了哪段业务工作？** 从业务对象和原流程开始，而不是从模型／Harness 开始；描绘任务范围、采用与分流、人机职责、工具和系统交接、人工审批／接管、重开及对其他任务的影响。回答“Agent 参与了什么、没有参与什么、业务工作方式究竟变了什么”，不把 Agent 来源量、调用量或自动化率当作结果。用客服作为主要机制案例，解释 Intercom 口径与人工协助路径；淘宝现场实验提示未交给 AI 的其他会话也可能受到影响。此章交付工作系统变化图和可比较的业务对象边界。

3. **怎样证明业务结果确实因 Agent 而改变？** 先固定目标结果、纳入规则、分母、质量门槛和观察窗口，再比较完整工作策略与可信反事实；讨论选择偏差、任务难度、人员差异、同时发生的流程改造、共享资源溢出和长期滞后。区分局部任务验收、技术基准表现、流程改善与业务结果的证据强度。Arize、Goodput、ShellBench、Astra、τ-bench、METR 在此作为成本、完整验收、重复可靠性和时间测量的诊断材料；它们不直接证明企业利润。现场实验和 GenAI 助手研究用来展示业务结果的异质性，但明确不是自主 Agent 的通用效果。

4. **价值是否兑现，下一步是否值得扩大？** 将已观测变化分别解释为现金支出下降、可用产能、合格吞吐、收入／客户结果、风险降低或战略选择权；防止把同一份节时同时计算为工资节省和新增产出收益。计入失败、工具／推理、人工复核、运维、异常处理与治理成本；对严重错误、授权和合规设不可折抵门槛。扩围时重算新增任务及其对原流程／共享人力的影响，不套用旧范围平均收益。以原卡扩围算例展示“自主完成率下降但总收益可能上升”与“共享资源挤占后扩围反而变差”两种条件。章末用紧凑应用矩阵展示同一框架如何迁移到技术评测、多 Agent、Personal Agent、企业治理和 Commerce，不写成七种 Agent 的百科综述。

**章节依赖与证据配置。** 第一章提出价值目标与主体；第二章定义被干预的完整工作系统；第三章在第二章固定的对象和边界上检验结果与归因；第四章使用第三章证据决定兑现、投资和扩围。主要案例建议以客服为贯穿主线（Intercom 说明产品口径／人工参与，淘宝随机现场实验说明系统外溢），用零售销售实验或 Agentic Commerce 作为收入增长的对照，不让多个品牌轮流讲故事。技术基准集中用于第三章解释“任务到底怎样才算验收”，不再独立成章。证据层级需持续区分：自主 Agent、AI 辅助人工、GenAI 工作流、合成基准和企业调查不能混成同一类效果证据。

**枢纽作用如何进入正文。** 不增加独立“跨领域综述”章节。全文用上述唯一四步框架作主地图；第四章末的应用矩阵只选五个代表方向，分别填入“价值目标／业务结果、工作系统变化、关键证据、不可折抵护栏”：技术评测与 Harness、多 Agent 工作组织、Personal Agent、企业治理／金融 Agent、Agentic Commerce。交互界面／软件操作者作为相邻方向的内链或一句迁移提示，不扩成第六类。矩阵展示各方向的结果变量不同，但都能用相同四个问题审查。未来专项文章可引用这篇的衡量语法，再研究各自独有的机制、数据和边界；这才是枢纽，不是统一 KPI。

**历史文章承接与去重。** POC 文章已经讨论投入前验证、业务基线、全成本与阶段决策；本篇只承接最小前提，新增上线后持续衡量、工作系统变化、结果归因和边际扩围。价值捕获文章解释互补资产与收益分配；本篇只区分客户／企业／供应商的价值主体及创造／实现／捕获，不重讲产业价值链。Agentic Commerce 已有来源订单、净新增 GMV、渠道替代、贡献利润与复购；本篇只将其作为收入价值路径的专项示例。Personal Agent 已有长期委托、记挂和事务周期净收益；多 Agent 卡研究执行分工与人工审查；治理／金融卡研究权限、责任与风险；技术评测旧文研究模型与 Harness 的可靠性。新文章只给它们共同的衡量问题，不吞并专项研究，也不要求旧文批量回改或强加反向链接。 新增 [BR-20261128-01（B2B 新产品突破与 AI 流程重构）](#br-20261128-01)属于上游产品战略问题：它研究如何发现机会并设计新工作系统，本篇只衡量工作系统变化是否创造了可验证业务价值；不把新产品战略、护城河来源或产品方案设计扩入当前四章。

**仍需防范的结构风险。** 第一章若罗列六类价值，会变成 KPI 清单；只保留少量价值路径并用主案例解释。第二章若与第三章重复，第二章只画工作系统变化，第三章才判断结果和因果。第三章若被技术评测材料占据，必须把基准降回诊断证据。第四章若重新讲 ROI 或价值链，会重复 POC／价值捕获；只保留价值兑现、成本边界和边际扩围。跨方向矩阵若超过一页或需要介绍新案例背景，应删减，不用覆盖面换取枢纽感。

**大纲结论（作者已于 2026-11-28 确认四章架构与研究范围；以下核心主张作为写作前反馈的待确认判断，不等于作者已认领立场）。** 建议保留四章，采用标题方向《Agent 的业务价值，究竟应该怎么衡量？》；核心问题为企业引入 Agent 后，如何从价值主体和业务目标出发，识别完整工作系统的变化，证明业务结果及其归因，并判断价值兑现和扩围条件。唯一主结论：**Agent 的业务价值应以目标主体在完整工作系统中获得的可验证业务结果衡量；技术完成度是解释和约束结果的证据，不是价值本身。** 建议分类“商业”，文章类型“混合型（商业机制分析＋决策流程手册）”；读者为 AI Builder、AI 产品负责人及企业 Agent 采用／业务负责人。范围以企业采用方为主，兼顾客户、员工和供应商价值关系；不写 Agent 行业全景、不制定统一 KPI 标准、不评模型排行榜、不宣称通用 ROI，也不将个人 Agent 的体验价值强行货币化。

**测量方法的具体化（本文归纳）。** 按事先规则记录全部目标业务、适格、分配到 Agent 路径、实际开始、最终验收及后验窗口状态；拒绝、超时、失败、人工接管不能在分配后从政策效果分母删除。以业务对象／问题串联会话和后续处理，并报告关联覆盖及未知结局；审批、短时补资料和完整接管分开记。分别观察人类活跃分钟、日历经过时间、机器累计运行时间，不能相加后宣称节省同等人工。对照的是完整流程策略；同时改知识、分工与模型时只能先归因于组合改造，不能擅自拆出模型贡献。共享人员和队列存在溢出时，按会话分流未必能识别整体收益；团队／班次比较也须处理需求、时间和学习差异。历史回放检验技术完成，不直接证明经营增量。难度、规则、版本或质量门槛改变时保存版本并重做可比分析。

**收益与扩围的计算边界。** 单位成功成本不等于价值；完整周期成本须含失败、工具／推理、人工、运维及异常处理。产能释放、减少外包／加班支出、新增合格吞吐、等待和质量改善分别举证；同一份节时不能既按工资计节省，又把相同人力产出的全部增收重复计入。若工资未降而服务改善，可报告运营收益；若没有需求承接，只能报告可用产能。严重错误和授权边界保留不可折抵约束，不以平均收益为正替代；没有可靠货币估值的效果单列。扩围比较新旧政策对新增范围和原范围的共同影响，再处理新增建设与维护投入。

<details>
<summary>论证算例：全部是假设，不是真实实验、客户数据或产品报价</summary>

**已完成的论证算例（11/14；纯假设，不是真实实验或报价）。** 同一批 100 个任务、相同最终验收与风险门槛：A 的全部调用及重试花费 100 元，审核返工 10 小时；B 为 250 元、2 小时，人工均按假设 100 元／小时。若最终验收分别为 80 与 90 项，暂不计两者相同的其他固定成本，则 A 总成本 1,100 元、每验收项 13.75 元，B 为 450 元、每验收项 5 元。例子只演示“便宜调用可能带来更贵结果”，不是 B 在真实世界更优；未通过任务的业务损失和严重错误仍须单列，不能因单位成本低而忽略。机器累计运行时长不得当作节省的人工时间。

**本轮扩围算例（11/26，已核算术）。** 假设同一窗口 100 个常规问题与 20 个复杂问题均按同一最终质量门槛交付；成本是可归属的变动支出，人工假定为按件外包／加班支出，不能套用为固定工资自动节省；原有固定建设成本相同。纯人工每件分别 10／50 元，总支出 2,000 元。仅常规任务采用人机策略后，常规每件全部变动成本 6 元（含失败和接管），80 件无需人工，全池支出 1,600 元。再将 20 件复杂问题交给新策略，若复杂每件 35 元、12 件无需人工且不影响原范围，总支出 1,300 元；已分配任务中的无人接管比例从 80% 降至 92/120≈76.7%，但新增范围减少支出 300 元。如果新范围挤占共享复核资源，使原范围为维持同一交付门槛额外支出 400 元，则全池变成 1,700 元，扩围相对上一策略反而多花 100 元。这只说明应看新增范围及对原流程的影响，不能据算例预测真实收益或强行货币化满意度。新固定改造投入、质量未达门槛时须另算／停止该比较。

</details>

**历史覆盖与独立增量评审。** 本轮粗召回当前 55 篇 metadata，并定向核对 14 篇实质相关发布 HTML；线上页面读取失败后依顺序回退 GitHub 当前默认分支发布 HTML，不能声称已验线上访问。[POC](posts/ai-poc-financial-b2b-guide.html#section-9) 已明确价值传导、全成本、同口径与阶段决策；[交易篇](posts/agentic-commerce-transaction-control.html#section-13) 已写反事实和渠道迁移；[买建 SaaS](posts/ai-saas-build-vs-buy.html#section-3) 已写可行替代及范围／质量／周期。个人工作价值、Personal Agent、记忆系统、客服技术链路和评测文章也已分别覆盖完整周期、A/B、真实解决率等，不重新当作新发现。最终覆盖后的独立性在大纲阶段成立：新增是口径变化如何影响上线后的归因、完整人机策略的跨任务效果，以及扩围如何改变评估对象和反事实。第四部分的财务基础压缩承接旧文，避免再次罗列一般 ROI 框架；无旧文链接时本文仍可围绕 Intercom、淘宝与明确假设算例独立成立。正文实际增量以后再验，不在本节点宣称通过。必要内链优先 POC 与交易篇，买建仅按需要；不预写强 relations。

**完整大纲（作者于 2026-11-28 确认四章架构与主线；标题仍为工作标题，终稿时可按正文校准）。** 候选标题《Agent 上线后，怎样量出真实业务价值？》；建议分类“商业”，文章类型为机制分析结合决策流程手册；标签候选“决策框架”、话题候选“Agent／企业AI”，均未冻结或写入 metadata。读者为负责 Agent 落地和持续投入的 Builder、产品与业务负责人。以 Intercom 的同一解决量、不同解决率进入：①“先弄清指标里的任务与分母”——明确业务对象、机会／参与／完成、口径和观察窗；②“把人工和后续处理放回同一条业务链”——定义审批、接管、重开、退出与其他任务的影响，淘宝实验贯穿；③“怎样判断变化来自哪套工作方式”——按原始分配比较完整策略、识别选择与共享资源影响，说明哪些只能判断组合改造；④“扩大任务范围时，重新算哪笔账”——先压缩交代产能／现金／吞吐兑现，再用扩围算例检验新增任务及原范围的共同变化，结尾落到何时保持、调整或扩大范围，不复刻旧 Go/Adjust/No-Go 表。四章分别提供测量口径、系统边界、归因依据和扩围判断，避免五章中独立价值兑现章重复 POC。

**视觉任务与资产状态（2026-11-28）。** 当前文章保留四张独立图片任务：①开篇工作系统概念图；②四步衡量框架；③Agent 介入前后工作流；④业务结果／流程机制／Agent 诊断三类指标图及横向归因条件与硬护栏。第五张“枢纽应用图”与正文五方向应用表重复，不制作。GitHub 当前已有 `opening-work-system.webp` 且 draft 正在引用，本轮保留；先前本地候选无法与仓库当前字节核对，不冒称已替换。正文三张图仍以 `four-step-map.svg`、`workflow-before-after.svg`、`measurement-evidence-map.svg` 为当前源图，目标分别为同名 WebP。唯一 Prompt Packet 已按当前 draft 和 SVG 逻辑重写，并加入一条可复制的新会话总 Prompt。SOP v71、Workflow v2.2、Skill v1.4、Recipes v1.3、Image Review Checklist v1.4、Blog Review Checklist v57 与项目指令统一为“每篇一个新会话，同篇图片顺序一图一调用”，并增加文章身份字段、实际 Prompt 回显和 A/B/C 失败归因。此前四步图在旧会话中三次因实际 Prompt 合并多个图任务而生成全文海报，均已拒收；不归咎于模型。当前尚未在新会话生成三张替换图；旧 noindex 预览仍展示上一轮图源。**成文边界与缺口。**

**下一步与责任。** 在一个新会话中粘贴 Prompt Packet 内的完整 handoff prompt，按四步框架 → 前后流程 → 三层指标图的顺序逐张生成；每张只提交当前图块的 Final Prompt，回显实际 Prompt 并完成单图验收后再进入下一张。三张 WebP 全部通过后，替换 draft 中的三处 SVG 引用，检查并清理不再使用的 SVG，重建同一 noindex 预览 HTML 与 public-dist 白名单，更新原预览 URL：https://marktian-long.github.io/tools/blog/previews/agent-business-value-measurement.html。当前没有三张新 WebP 生成结果，旧预览尚未更新；不正式发布文章。实际浏览器桌面/移动、深浅主题及参考资料交互仍待验收。

**个人上下文效果对照。** [Persom／Memory 后续证据](#blog-memory-dreaming-20261107)只增加一个未执行的可验证场景：固定任务、模型和工具，比较无历史、人工整理的相关历史、系统整理历史的验收质量、旧错复发、人工分钟及全成本；不新增与本卡并行的 Performance 指标。

<a id="br-20261009-02"></a>

### BR-20261009-02｜为什么都重视招聘，有些公司却能形成持续的人才优势？

**创建：2026-10-09｜内容更新：2026-11-14｜状态：待补证（AI 企业的机制—结果链仍缺直接证据，公开论文访问已不是主阻塞）。**

**核心问题与当前判断。** “重视招聘”不是竞争优势的充分解释。应研究识别、吸引、角色配置、授权、协作与产出的连接，并考虑反向因果：业务机会、资本、算力、分发和股权预期本身可能吸引人才。早期字节与 Anthropic 的对照仍是待验证问题，不用成功企业自述拼成因果定律。新增研究方向是**谁有招聘决定权、拥有什么本地信息、承担何种激励与错误成本**，不继续用名人名单代替机制。

**11/07 已补足的公开层。** [Anthropic 招聘说明](https://www.anthropic.com/careers)、[Netflix Culture](https://jobs.netflix.com/culture)、[Amazon Bar Raiser](https://www.aboutamazon.com/news/workplace/amazon-bar-raiser)分别提供研究工程协作、授权与背景信息、独立于用人团队的招聘把关等制度样本。这些能证明公开机制，不能证明同口径人才绩效或谁全面领先。

人物例子作了校正：[Mike Krieger 2024 加入公告](https://www.anthropic.com/news/mike-krieger-joins-anthropic)与 [2026 Labs 公告](https://www.anthropic.com/news/introducing-anthropic-labs)支持其从产品领导转向实验性产品职责，不能说成降为普通工程师；[Anthropic 活动页](https://www.anthropic.com/events/claude-founder-house-san-francisco)列出 Bryan McCann 的 MTS 身份，但职称不自动说明职级与报酬。[Peter Bailis 报道](https://www.theinformation.com/briefings/workday-cto-joins-anthropic-amid-startups-push-build-hr-apps/)与 [Tom Blomfield 报道](https://www.businessinsider.com/anthropic-hires-monzo-cofounder-tom-blomfield-ai-compute-y-combinator-2026-7)属于媒体任职线索，不作效果证明。[Andrej Karpathy 本人资料](https://karpathy.ai/)没有提供本卡原先暗示的加入 Anthropic 依据，不能继续把他列作已证实的同类流动案例。

**11/14 补证｜招聘权配置的因果参照，而非 AI 公司排名。** [Hugh Xiaolong Wu、Shannon X. Liu《The Trade-Offs of Letting Local Managers Make Hiring Decisions》](https://pubsonline.informs.org/doi/abs/10.1287/mnsc.2020.03837)，Management Science，2026-04-01 在线发表。前轮仅取得摘要，并追查[作者研究页](https://sites.google.com/view/hugh-wu/research)的 Drive／SSRN 入口但未读到全文；随后在[作者于 4/01 上传的 ResearchGate 公开全文页](https://www.researchgate.net/publication/403408536_The_Trade-Offs_of_Letting_Local_Managers_Make_Hiring_Decisions)读到正文，重点核对 §3.2 实验和 §6.2 局限。11/14 全面复核再次确认该作者正文入口可读；未完成直接 PDF 图表视觉复核、在线附录或数据复现，不能把可读正文写成所有附件已核。

**原文新增的关键条件。** 这是 **2018-09-01—2019-08-31** 的实验，不是 2026 年 AI 企业数据；111 家营养品销售门店按既有销售、人数和面积分层随机为 **55 家处理、56 家对照**。处理组取得完整招聘决定权，HR 仍支持招聘平台与候选池；对照组并非绝无自主权，HR 未及时补缺时也可自行招聘。作者报告店级销售约增加 7%—8%，同时结果方差增加；§6.2 特别警告，简单零售筛选不能直接外推知识密集、技术评估复杂的招聘场景。研究支持有条件的决策权配置，不证明越分权越好。

**成文边界与当前阻断。** 原论文可读性问题已经解除。现在仍缺早期字节／AI 实验室同一案例中**招聘与配置制度→实际工作→可观察产出**的连接，以及资本、业务机会与选择偏差的处理。论文可支持一般机制条件，但不能替这些企业提供因果证明；MTS、招聘口号与名人流动不能补成持续优势。“20 倍产出”“Anthropic 全面反超”不是已验证数据。保留原问题，不为升状态改为纯零售管理题。

**下一步与责任。** 需要的最小新证据已明确：同一技术团队的选才／配置改变、真实工作过程和随后产出，并说明同时变化的资本、任务及算力条件；不是再凑一家成功公司。原文附录与图表仅在采用相关估计时定向检查，不要求作者购买或代查。待外部同案例过程材料，作者真实观察仅在愿意公开且影响判断时使用。与产业史组织篇保持局部关系，不替代企业边界研究。

<a id="br-20261009-01"></a>

### BR-20261009-01｜多 Agent 同时工作，产品该围绕什么组织工作？

**创建：2026-10-09｜内容更新：2026-11-29｜状态：已转入（文字逻辑回归审校及候选四视口通过；同址更新已提交，Pages 部署失败，模型重绘暂停，未正式发布）。** 原始表达“文件 → App → 页面 → 操作”与“目标 → Agent → Context → 执行 → 验收”是启发性对照，不是普遍历史阶段；文件不会因执行者改变而自动消失。

**本轮启动与独立起点（2026-11-26）。** 作者选择“多 Agent 工作组织，启动推进”，授权接续研究；未确认具体主结论或正文写作。历史检索前保留的本轮起点来自截至 11/25 的既有研究：执行者、任务责任、正式成果与反馈适用范围可以不同；目标、预算、审批和验收不能由 Agent 数量代替；短期并行也属于研究范围。这些是开题已知，不包装成本轮新发现，也不将 AI 候选解释归为作者已接受的立场。

**11/29 方向修订及作者反馈。** 作者认为首轮大纲乏味，要求展示原始证据并检验与大纲是否一致。前案过度以 Actively 的审查分组为中心，弱化了 Replit／Google 扩展实验与 Linear／Replit 成果责任机制。改为证据驱动的产品机制分析：Replit 的正负扩展反差提出执行分工问题，Actively 的职责重组提出反馈复用问题，Linear／Cursor／Missions 说明成果、共享状态与责任契约，最后讨论人工审查配置和验证。作者对修订版回复“ok”，本轮按上下文视为修订大纲与研究范围确认；候选分类仍待终稿复核，不推断为正文授权。原 11/26 大纲通过 Git 历史追溯，不保留并行有效结构。

**11/29 本轮独立起点（用户提出，按历史复核前的对话原意回溯记录）。** 作者问：逐账户推进是否只是早期技术不成熟；模型能力增强后是否更自然地按组织推进；底层仍可有不同细颗粒度 Agent，但业务人员主要与协调 Agent 交互；Agent 组织是否可以映射企业岗位与职级，应该先确定服务谁再设计。作者明确提出从企业服务对象出发的研究方向，尚未确认“按组织架构一一复制 Agent”“单一总 Agent 是必然终局”或任何新正文。此前对同一批工作按执行／反馈／成果分组的判断属于本轮开题已知；早前四章反馈方案未获新大纲确认，不能当作当前批准的结构。独立待验假设：角色责任范围、决策权和真正工作决定人的协作面；执行能力可能共享、动态调度，并不必与角色一一对应；跨角色合作需要共同业务状态及独立授权。暂定研究企业内部多人、多任务工作产品，不扩展公司组织消亡、岗位替代或通用多 Agent 编排算法。

**核心问题与当前判断（本轮已获写作授权）。** 企业 Agent 产品怎样从它最终服务的业务角色与共同成果出发，反推工作入口、可共享能力、运行分工及人机协作边界？候选主结论：**企业的责任与决策关系决定 AI 服务谁、应完成什么、何时向谁交接；执行单元按任务依赖、可验证性、权限和共享成本组织，不必照着岗位或职级复制 Agent。** 同一人可有主要协作入口，多个角色可共享相同执行能力；角色相同不等于上下文与权限相同。组织结构是一项需求约束，不是强制的运行拓扑；对客对象与连续状态、专业隔离、独立否决、同一目标下并行或自治服务都可能决定后台边界。模型能力进步可以降低路由／执行成本，但不能自行创造授权或改变业务责任，也不能证明所有工作都适合集中协调。个人总 Agent 是一种候选交互/协调形式，而非每人必须配置独立 Agent 或唯一聊天入口。保留 Actively 的反馈重组作为影响执行边界的具体机制，不再令它垄断全文；旧文已论证的共享语义、通用权限治理与 Agent 拆分不再重写。

<details>
<summary>关键证据、原始口径与反证（保留各自发布与核验日期）</summary>

**11/29 定向补证｜Microsoft 内部 Sales Agent：从信息查询到工作入口。** [David Hirning, Inside Track, Driving seller adoption of Sales Agent through role-based change management at Microsoft](https://www.microsoft.com/insidetrack/blog/driving-seller-adoption-of-sales-agent-through-role-based-change-management-at-microsoft/)（2026-09-24 发布；本轮核对正文“From information retrieval to workflow completion”“Role-based adoption”“An evolution in AI measurement”）。内部工程负责人 Ajay Nair 的描述：早期版本以信息检索为主，随着通用检索能力成熟，产品重心转向完整工作流及行动，连接最多 25 个正式记录系统；使用 Copilot Studio 与 MCP 把其他团队已建 Agent 服务接入统一入口，由系统判断调用哪个底层 Agent。团队为约 20 种一线角色制作并由实际从业者验证角色使用页面；这是采用与培训材料，不是 20 个独立 Agent，也不是按管理层级部署架构的证明。文章说明他们在从使用量转向商机推进速度、减少繁琐工作等业务结果，但未给出同口径净效率因果对照。内部参与方自述，不当作行业普遍采用。此例为用户“业务人员主要面对协调入口”提供现实机制及有能力演进过程的一手证据；不能把 Microsoft 的演进因果套到 Actively。
 
**11/29 定向补证｜同一销售产品面向不同角色、底层能力跨职责复用。** [Microsoft Learn: Welcome to Sales agent](https://learn.microsoft.com/en-us/microsoft-sales-copilot/introduction)（更新 2026-11-19；本轮核对 Roles / Role requirements）区分 seller 的邮件、个性化销售内容、下一步建议与 sales manager 的团队洞察及协作；CRM 安全角色与数据连接同意仍生效。不是“每个岗位分配不同 Agent”的机制声明。[Dynamics 365: Copilot Studio agents and Entra app registrations for sales agents](https://learn.microsoft.com/en-us/dynamics365/sales/ai-agents-apps)（本轮核对 When the Copilot Studio agents are provisioned）明确任务型 Agent 可以复用技能 Agent，例如 Email Validation 由 Sales Qualification、Sales Close、Sales Opportunity 三个 Agent 共用，Copilot Studio 只配置一次；运行实例、上下文和实际授权仍须按任务判断，不等同共享所有数据或只存在一个运行实例。这是公开产品机制，不自动等同上述 Microsoft 内部部署细节。[Sales Research Agent](https://learn.microsoft.com/en-us/dynamics365/sales/use-sales-research-agent) 面向销售负责人分析业务，支持同一数据随选定业务职能的上下文／指令生成不同分析与图表；[Sales dashboards](https://learn.microsoft.com/en-us/dynamics365/sales/dashboards) 已有销售个人与经理看板，说明按角色呈现业务状态并非 Agent 首创。新变化应从角色化意图、动态任务委派与跨角色协作/验收解释，而不是把旧有 RBAC 或看板包装成新机制。当前均为厂商文档；本轮未登录实测。
 
**11/29 定点复核旧证据及竞争解释。** [LangChain × Actively](https://www.langchain.com/blog/goal-engineering) 11/14 原文 Case Study 将账户 Agent 的调整归因于相似销售工作的反馈、经验分散与切换成本；背景事实仍按账户维护，不是模型能力不足的直接证据。[Cursor Projects](https://cursor.com/docs/agent/projects) Multiplayer Projects：同一项目每名成员拥有自己的 chat/coordinator/workers；共同任务板与 Project context；跨协调者消息是不可信输入、分享个人信息另需授权。它是多人协作的设计对照，不能据此推导经理 Agent 对下属拥有完整指挥权。[Linear Assign and delegate issues](https://linear.app/docs/assigning-issues) 人的 assignee 保持事项责任，delegate 执行；同一事项可按 assignee 或 agent 筛选，支持责任视角与执行视角分离。[Replit Missions](https://replit.com/blog/introducing-replit-missions) 以成果目标与预算/外部动作审批组织并行，补充反例：目标可以由组织共同服务，不必为每个角色配置一个长驻代理。保留具体来源与日期，不重跑基准。最强竞争解释：传统软件已经有角色化界面；单 Agent＋确定性流程或同一共享协调器，也可能满足同一组角色的实际任务；逐账户 Agent 可由保密、连续上下文与责任要求合理支撑。需要通过同一工作集固定任务/权限对照，才能判断组织方式是否改善用户协调负担、决策质量与最终交付，而不是新增 Agent 数量本身。旧实验 Replit/Kim 等保留为后台执行约束及七月架构文章后续证据，不再承担全文核心章节。

**产品对照（11/07 原核验；11/16 纠正停运判断；11/26 定点重验 Linear）。** [Codex app 官方介绍](https://openai.com/index/introducing-the-codex-app/)给出项目线程、隔离工作树与差异审查；[Linear 委派文档](https://linear.app/docs/assigning-issues)保留人的事项责任，Agent 承担委派执行。它们足以比较设计选择，不足以证明哪个界面更有效。11/26 新读 Linear [Agent interaction](https://linear.app/developers/agent-interaction) 的“Agent session”及 [Interaction best practices](https://linear.app/developers/agent-best-practices)：AgentSession 追踪执行生命周期，issue 另有业务工作流；人的 assignee 与执行 delegate 分开，Agent 可替换。文档建议分别更新开始状态、报告完成活动，不能据 session 的 `complete` 推断所有集成均已完成业务验收。**Conductor 已撤销停运计划**：[11/13 的 v0.94.2 更新](https://www.conductor.build/changelog/0.94.2-conductor-is-back)确认继续开发，[原公告](https://www.conductor.build/announcement)也已用删除线划去关闭 Cloud 的安排。11/07 按旧公告记录的停注册／下载及“云端 11/13 只读、11/20 关闭，本地版至 2027 年初结束维护”只保留为历史计划，不能再作为当前不可试用的依据。可把 Conductor 纳回同类机制对照；[当前官网](https://www.conductor.build/)有下载与进入产品入口，但本轮未注册、下载或验证新账号和云端实际可用性。[Factory／HumanLayer 的 11/04 公告](https://factory.com/news/humanlayer)11/16 已取得正文，解除 11/07 的读取缺口；公告承诺过渡期继续运行、支持导出／迁移／自托管，开源与 Factory 多人协作功能仍须分别核实交付，不能从并购公告推定迁移完成或效果。

**Cursor Multiplayer Projects（11/11 入库，11/14 与 11/26 定点核验当前文档）。** [Cursor Projects 官方文档](https://cursor.com/docs/agent/projects)确认多个团队成员可加入同一 Project，**每人保留自己的 coordinator 和 workers**，共用任务板与 Project shared context／Agent Store；个人 Store 仅供其个人 Agent 访问。跨 coordinator 消息被标为不可信 Agent 输入，不能据此越过个人文件、凭证或连接器授权；多人功能有账户、版本与仓库条件，须按采用版本判断。与 [2026-09-10 原始发布](https://cursor.com/blog/projects)的单人主协调器相比，多人模式新增团队共同状态、个人执行隔离和跨协调器消息。11/14 再核当前文档，同时区分 Project 一般可用套餐和多人共享条件，不能用其中一组条件代表全部功能；未把文档更新当作首次发布日期，也未验证净人时或冲突减少。11/26 进一步核对“Multiplayer Projects／How coordinators message each other／Context and your personal store”：跨协调器消息进入仅回答的旁支会话，该会话可读但不能改任务板，也不能申请访问或管理例行任务；把个人偏好复制成项目规则只复制本人批准的部分。它支持共同任务与个人授权分开设计，不证明文档已经解决所有共享上下文冲突。

**Goal Engineering 与 Actively AI 的反馈组织（2026-11-14 发布，11/15 入库，11/26 重验原文与官网）。** [LangChain《Goal Engineering: How to Design Goals》](https://www.langchain.com/blog/goal-engineering)由 Harrison Chase 与 Actively AI 的 Mihir Garimella、Anshul Gupta 共同署名。作者主张开放式 Agent 的目标／职责范围应与**人类专家容易审查、传递高质量反馈的工作范围**相匹配；理由是业务经验、表达偏好、何时采取行动等隐性知识通常不在文件与 API 中，必须通过人工审阅逐步传入 Agent。这是参与方的产品设计判断，**不是新的行业统一规范或自动提升模型权重的证明**。

**Actively AI 案例的机制锚点。** 第一版对每个潜在客户账户配置一名 Agent，以推进该账户为目标，产出销售动作供人工批准。参与方报告两项问题：①每个账户在某时点只需审核少量动作，销售人员在不同 Agent 间切换频繁；②外联措辞、回复策略、推进力度等知识对多账户共通，却分散于各账户 Agent，难共享反馈。第二版将执行职责按销售“motion”（动作类型，如外联、早期商机推进）横跨多账户组织，集中审阅相似工作，使针对一个动作的反馈便于迁移至后续同类动作；**后台仍有按账户收集客观资料的上下文 Agent**，具体执行时按需取回账户信息。由此提出的不是“业务对象被任务取代”，而是**正式业务对象、可复用动作、反馈审阅单元和最终成果可以采用不同组织尺度**。本项目可检验的增量假设：同等人类反馈时间下，相似任务的返工、重复错误与切换次数可能减少；这尚非已验证效果。

**反证与来源边界。** 原文没有给出切换次数、人工审查时间、质量、转化率或付费留存的前后量化比较，也未说明反馈通过提示、共享记忆、规则还是模型参数实现；不能将参与方说的“learn”理解成已经发生权重微调。[Actively AI 官网产品页（11/15、11/26 查阅）](https://www.actively.ai/)仍以 **Per-Account Agents** 对外介绍产品；此与共同署名文章的内部 motion 组织并非必然矛盾，但**不能据博客断言面向全部客户的产品架构和定价已经彻底切换**。按动作组织并非总优：客户级保密信息、不同销售者偏好冲突、专属账户责任和跨客户权限隔离可能阻止无条件复用。原文及官网均来自参与方，未独立实测或审计真实部署效果。11/26 补核 Gowri Harish、Sineha Manivannan 于 11/03 发布的 [《Why human insight is a strategic advantage for building better agents》](https://www.langchain.com/blog/human-insight-strategic-advantage-agents)，其“Principle 2”指出单条输出可能因早先对话或工具结果而错误，LangSmith 支持以完整 thread 审查。这是研发评估场景的边界材料：集中相似判断仍须保留个案上下文，不等于所有业务任务都应逐条阅读完整轨迹。

**Replit Missions（2026-11-17 发布、11/19 更新；11/19 入库，11/26 重验目标／审批／停止机制）｜将成果契约与预算约束纳入多 Agent 工作组织。** [Replit 团队《Introducing Replit Missions》（推出目标驱动的多智能体任务系统）](https://replit.com/blog/introducing-replit-missions)说明：用户首先描述**要达到的业务成果**，系统追问可验收标准（例如“首批十位付费企业客户”应以试点付款还是签订达到金额门槛的年合同计算），共同设定 Mission Contract（任务成果契约）；用户限制每次 Mission 的费用预算及需要审批的对外动作（如联系客户、发送提案、调整公开销售材料、作出产品承诺）。多个 Agent 可以并行调研客户、制作演示、准备获批外联，并依据后续反馈调整分工。用户可选择阻塞、进度和状态通知的节奏；**独立 AI Judge（AI 验收器）**检查约定标准、引导迭代，达到标准即宣告完成，**预算先耗尽则停止而非视为成功**。这是产品公开机制，**不是“系统能自主完成真正有价值的业务经营”已获证明**；验收器可能错判，商业回款、合同责任、客户留存仍需正式业务系统与人类核实。

**DataCat 的实际工程案例及重要限制。** Replit 团队称使用 Missions 在**两天内、3000 美元预算上限内**构建了自托管监控工具 DataCat，包括监控界面、告警和链路追踪。模拟数据库故障的告警时间为**38 秒**（目标 60 秒），三小时负载测试处理**2600 万条活动记录、440 万条日志**且报告无数据丢失，**36 项数据准确性检查＋15 项告警可靠性检查全部通过**。另设独立 API 兼容性测试，DataCat 的存储引擎每种为 **51/56**，采用同初始提示通过 Claude Code `/goal` 构建的对照为 **45/56**；二者是**不同测试套件**，不能把 51/51 与 51/56 混为全部系统正确率。构建对照每个配置仅运行**一次**，指标只覆盖双方共享能力；结果未证明胜过原监控平台的**正式托管服务**，也未验证 Replit 企业客户长期部署的全成本／维护效果；“3000 美元预算上限”不能冒充确切已支出金额。以上是 **Replit 自行构造、测试和披露**的结果，不是第三方独立横评。

**Replit Missions 的既有研究判断与反证（本项目分析）。** Replit Missions 与 Cursor 的项目／执行协调器、LangChain／Actively AI 的反馈分配形成对照：**任务如何被并行拆解、成果如何被正式定义与验收、何时需要人批准、预算耗尽时怎样保持未完成状态**，可以是独立于 Agent 身份与前端视图的设计变量。多 Agent 数量本身不证明更高有效吞吐；在客户拓展等非完全可重复任务中，AI 评分器即使宣布达标，也可能无法代替真实收入、用户同意、正式业务状态及风险审核。用 DataCat 说明**可运行测试较易明确的工程任务**，用“获得付费客户”作为**尚未提供真实客户结果的产品示例**；不要把软件基准的成绩外推为真实销售 ROI。下一步需要在同一目标、授权、质量与资源条件下，比较单 Agent、多人 Agent 和常规团队的完成率、人工审批／纠错分钟、超预算／误操作、最终业务结果、执行时间与总成本；如无可复验对照，最多讨论产品机制，不能宣告新组织形态已经胜出。

**Optimization-Bench｜多 Agent 规模效应的定量补证（Replit 2026-11-19 原文；11/25 入库，11/26 重验原文与统计政策）**。Replit 工程团队 [《Throwing Headcount at the Problem》（增加执行者能否解决问题）](https://frontier.replit.com/throwing-headcount-at-the-problem/)发布 [Optimization-Bench 开源测试仓库](https://github.com/replit/optimization-bench)：初版公开 **14 项开源软件性能优化任务**，研究文章重点分析 **NumPy（13 个工作负载）、SQLite（12）、SQLGlot（4）、Git（7）**；每个 Agent 配有 **8 vCPU、16 GiB 内存、2 小时执行窗口**，比较单 Agent 与 **8／16／32** Agent 团队，测试六款模型。Agent 各自处在隔离环境，只共享代码仓库和任务板／消息；协调者仅获目标、**没有预设协作策略**。独立评测器在隔离机器重建、检查公开与隐藏输入的正确性，交错测量相同工作负载性能，尝试防止只为刷分而更改输出或计时。**同为两小时不是同等资源：团队拥有更多 Agent、沙盒和模型调用额度**；这里评价的是优化后软件的性能收益，不是团队单位成本或总体生产力。

**关键数字与反向案例（Replit 自有实验，未在本项目独立复现）。** Claude Opus 5.5 在 NumPy 13 个工作负载上的**软件运行加速比中位数，单 Agent 为 3.66 倍**，32 Agent 时为 **18.92 倍**（分母均为原始程序耗时）；这里不能把 18.92 倍说成“32 Agent 相对单 Agent 的成本效率增益”。GPT-6.2 Astra 的**单 Agent 在四个指定代码库表现最强**，但集群在约 **8 Agent** 达到较好表现，扩大至 32 Agent 后，NumPy、SQLGlot、Git 上反而低于自己的单 Agent 成绩。Git 工作负载集中在**同一 15 个文件**，并行修改冲突强，即使增加团队也未像 NumPy 一样提升。Replit 观察到 Opus 5.5 约 **82%** 的消息发至**共享任务板**，GPT-6.2 Astra 的共享板消息比例**低于 40%**，其执行者平均向协调者发送约 **15 条直接消息**；这些是**行为相关性观察，不是“任务板导致性能改善”的单变量因果证明**。最好团队在共享状态里领取任务、记录失败与结果，而协调 Agent 主要负责分配和合并；表现较差的团队过度向中央协调者发送消息，形成等待和信息瓶颈。

**扩展实验的研究判断与可证伪路径。** 过去 Cursor／Vercel Board 强调“共享状态可以实现”，Replit Missions 强调“目标如何定义”，Actively AI 强调“反馈归属”，本次进一步得到**执行者人数 × 任务可拆分程度 × 协调拓扑 × 模型行为**与**成果质量**之间的限定条件。单体模型最强不代表集群扩展性最强，多个 Agent 不必然比一个 Agent 好。下一步最有价值的是在同一任务／模型／资源或总费用条件下**控制任务拆分与通信拓扑**（公共任务板、中心化直接消息、分层协调），比较**同成本有效性能、重试／冲突、人工验收时间与错误率**，并将多次随机重跑与跨非编码任务泛化作为检验条件。当前只支持“在这些受控代码优化任务中，协调方式与负向扩展值得研究”，**不证明所有知识工作中的多 Agent 都有净收益，也不把测试仓库公开当成已完成独立复制**。

**扩展实验的统计与竞争解释（2026-11-26）。** 核对 Replit 开源仓库提交 `c119e10b36b824a244ee01aa879b99ebfccf5bc8` 的 [statistics-policy.md](https://github.com/replit/optimization-bench/blob/c119e10b36b824a244ee01aa879b99ebfccf5bc8/docs/statistics-policy.md)：默认 5—15 组配对计时用于估计程序性能噪声，不能充当 Agent 独立运行重复数；仓库评分公式与文章图中的中位数也不能混用。正文未充分披露每配置独立重跑及完整费用，未做本项目复现。由不同团队完成的 [Kim 等《Towards a Science of Scaling Agent Systems》v3](https://arxiv.org/html/2512.08296v3)（版本日期 2026-04-08，本轮首次核验）以 260 配置、6 基准、5 种架构比较：§4.2 中 PlanCraft 跨模型平均成功率单体 0.568、中心协调 0.282，Finance-Agent 却由单体 0.349 升至中心协调 0.631。该对照反驳“中心协调一定拖累”，不构成 Replit 复现或真实业务净收益证明；勿混用早期博客的 180 配置。论文独立并行的末端拼接策略、有限基准与跨基准统计稳健性，限制普遍外推。两份实验在 11/29 修订大纲中承担第一章执行分工的核心证据与反证，不据此宣称某种审查界面优越或多 Agent 普遍获益。

**Linear 人与 Agent 双使用曲线（2026-11-22 核验）｜成熟 SaaS 中 Agent 创建任务后，为什么人仍回到工作系统？** [Latent Space《Scaling Linear’s GTM to $100M ARR — Cristina Cordova, COO》（2026-11-19 23:38 UTC 发布，Cristina Cordova 为 Linear COO）原始 Podcast](https://podcasts.apple.com/us/podcast/scaling-linears-gtm-to-%24100m-arr-cristina-cordova-coo/id1674008350?i=1000803024910)在约 **18:15—26:40** 讨论 Linear 从传统事项追踪到 Agent 驱动产品开发系统的定位：Cristina 认为被淘汰的应是大量**人工创建、分派与维护工作状态**，不是 Issue（正式工作事项）本身；如果只把 SaaS 变成 Agent 访问的数据库／MCP 接口，原有的人类共同工作、状态可视化与协作价值可能被边缘化。她表示团队关注 **Agent usage（代理使用量）与 app usage（人类应用使用量）**，且 Linear 内部观察二者都在增长；这是受访管理者**未披露完整分母／时间序列的观察**，不等于行业平均规律或新收入因果证明。仅核对节目公开页面、章节及有关材料；**本轮未完整逐字听写整期音频**。

**独立可回查的公司数据口径与实际产品机制。** [Linear 创始人 Karri Saarinen 2026-08-26 官方公告](https://linear.app/now/sharing-growth-with-the-people-building-linear)自报：95% 的**付费工作区已安装 Agent**；Agent 产生的**新工作事项占比由一年前约 3% 升至 50%**；同期 Linear 已超过 **1 亿美元 ARR、4 万家付费公司、177% NRR（Net Revenue Retention，净收入留存率）**。上述数值是**8 月披露**，不写成 11/19 新数据；安装≠实际活跃、事项创建≠被执行或完成、NRR 与 ARR 均**未拆出 Agent 的可归因贡献**。[Linear 官方 Agent 产品页](https://linear.app/agents)与[Agent 平台文档](https://linear.app/docs/agents-in-linear)确认 Agent 能被委派事项、评论和参与项目，团队仍可查看代理活动和任务状态，具体能力依安装授权；第三方 Agent **不能直接进入管理界面或管理用户**。这些来源说明**Agent 与人可以使用同一份正式工作对象，但执行权限并不相同**；不代表代理可替代全部人类角色。

**研究增量、对照与最强反例。** 与 Cursor 的多协调器／共享任务板、Actively AI 的按动作组织反馈、Replit Missions 的成果契约与预算不同，Linear 代表**既有商业规模 SaaS 中人机共同使用一套正式任务状态**，适合评价：代理创建事项增加时，人类究竟是更多使用共享系统做审查、协作和验收，还是逐步只保留外部代理入口？**需要区分事项创建数／代理安装率／真实生产完成率／人类应用活跃与协作深度／付费和续约**，并在同团队、同时间窗检验其关系。可能的反例是代理大量创建重复、低价值事项，或者人类 App 使用来自其他功能与客户增长，而非 Agent；甚至代理渠道增长削弱原软件的独立收费能力。Linear 公司指标、访谈与其产品文档不是三组独立经营效果实验，**尚不能证明 Agent 扩大了有效交付或导致 177% 留存**。与已发表[软件操作者文章](posts/ai-software-operator-shift.html)和[SaaS 买建文章](posts/ai-saas-build-vs-buy.html)的分工：旧文已经讨论入口迁移与软件可替代性，本卡只研究**人机共同工作时的事项、责任、验收与两类使用曲线**，不重写 SaaS 是否会消失的宏观题。

**Linear 内部代码审查实践（2026-11-26 首次核验）。** [《Code review at Linear》](https://linear.app/data/code-review)，署名 Tim Qi、Lukas Eipert、Maciek Pękala、Dima Zaytsev，页面只标 2026，精确发布日期未获一手确认。“The new way”说明每个 PR 先经 Agent review，作者处理反馈后可自审合并；**所有 PR 都仍由作者审查**，认证、基础设施、部署配置强制第二人。10 月 53% 的图表口径为“已合并 PR 未请求额外人类 reviewer”，不写成无人审核或已经证明实际第二人审查为零。资料没有缺陷率、返工率或人工审查总时长的前后对照；PR 数、请求数和业务净产出不能互换。本篇采用流程与风险边界，统计只作受限背景：人怎样参与可以随验证条件调整，不预设人工逐条复核永远是固定瓶颈。

**独立分支归位（2026-11-13）。** Claude Meetings 与腾讯会议的机制、AI 纪要／文档／MCP 反例、同任务设计及 Office 式成果关系，已按用户确认迁移到 [BR-20261113-01](#br-20261113-01)。本卡仍研究跨场景 Agent、任务、成果三种工作组织方式，不复制会议研究方案。

**就业结构的独立后续证据（2026-11-26）。** [Raymond、Dillon 2026-11-23 预印本](#blog-ai-coding-labor-20261126)报告部分企业采用 AI 编程后初级技术岗位新增招聘下降、在岗规模没有同等显著变化；具体来源及分母在已发表职场文章后续证据处保存一次。这里只提醒**Agent 执行分工可能改变人的成长与审查职责**，不是当前工作组织的核心论证，不用招聘研究替换前述产品案例、加入新的章节或预定就业问题结论。

**其他材料的角色。** [Yuchen 10/03 原帖](https://x.com/Yuchenj_UW/status/2106435001340621147)由[公开存档](https://superx.so/creators/Yuchenj_UW)及[二次摘录](https://buttondown.com/thediff/archive/the-diff-no-001-a-maintainer-says-no-robots-a-dev/)定位，原站此前 403；它是问题触发，不阻断独立产品对照。[Aaron 观点](https://x.com/levie/status/2109788979952558255)与[Harness Learning 预印本](https://arxiv.org/abs/2609.35738)研究执行方式适应，不证明所有软件围绕 Agent 组织。[Vercel fx](https://github.com/vercel-labs/fx)终端／嵌入式路线反驳终端必然消失；底层 Scion／Pando 归[基础设施卡](#br-20261103-03)。

</details>

**成文边界与历史独立性（11/26 正文核对，11/29 动态补查）。** 11/26 基于 55 篇 metadata（SHA `0b832f61ffbe8e9118047a947e6862ed145f7b9f`）核对 [Agent 拆分](posts/agent-boundary.html)第三、四节、[软件操作权](posts/ai-software-operator-shift.html)第二、三节、[Personal Harness](posts/personal-harness.html)第三、六节，并交叉检查仲裁层、Personal Agent、人机边界、持续对齐、企业 Wiki、Git 基础设施与工作价值循环。11/29 最新 metadata 为 56 篇（SHA `64ccc62dae56b9f3ff3d5665814bf7932d2626cc`）；新增已发布[聊天与其他界面](posts/ai-chat-vs-other-interfaces.html)线上读取失败，核对 GitHub 发布 HTML（SHA `aa1ba98b55975a5f65cd34dacf6ffc63e0692fd2`）：旧文已回答个体任务的界面选择、状态观察、比较和操作恢复，本篇不重复聊天／GUI 取舍。Agent 拆分旧文已回答自主决策单元划分及拆分收益成本，新文首章只建立实际团队扩展差异及约束，作为下一章反馈组织的必要前提；软件操作权旧文已回答正式状态和权限，Personal Harness 已回答反馈范围与晋升，只复用必要前提。新文独立增量必须来自同一工作集合中执行分工、反馈复用及成果验收的粒度错配和相互映射，以及执行扩大如何改变人的审查投入；不能靠重复旧文再增加品牌获得独立性。原始证据支持条件性设计判断而非通用最优架构。独立产品文章，不替代产业系列 03 的公司边界研究，不并入会议、聊天界面、Git 基础设施或 Agent 全成本主线。

**2026-11-29 写作进展与质量记录。** 作者在上一轮已交付写作前认知反馈、明确等待反馈确认及正文授权后回复“ok继续”，按该上下文理解为对反馈、范围与正文制作的确认；不扩大为公开预览或正式发布许可。唯一稿件 [`drafts/blog/multi-agent-work-organization.md`](../../drafts/blog/multi-agent-work-organization.md)，初稿提交 `ad95ee162a6dd0490f81886818f43394f112c09e`，审校提交 `43701dbc8a96dd37ecb57d11859bf49788eb19f9`，正文 blob `6bbd4bd0bdca878060918129d32c410c11dab4e7`。按 v72 锁定五章：扩展实验→Actively 反馈粒度→成果契约与责任→Linear 风险分级→独立验证方法。重核 Replit 实验、Actively/LangChain 文章、Kim 等 arXiv v3 第4.1—4.2节、Linear 事项委派/执行状态与审查实践、Cursor Projects、Replit Missions；Nature 正式页本轮访问失败，正文引用可核对的 arXiv v3，不称已重读期刊正式版。没有复现实验或实测商业效率。读 GitHub 当前 blog-human-writing SKILL（`a02797522ddfe0240910e1b4b925c06c1722aa60`）及 prose-review（`c80e93acbb8554dc59ede7b791e0d720efe12d00`），执行活人感审校和 Checklist v57（`c40d3877a28fb24901ed5168957d7e4081cfefe3`）内容阶段扫描及修复：去掉重复框架及孤立小标题，保留销售例子为假设，具体落实反馈影响范围与正式结果的关联；拆开执行与审查组织的验证；11 个正文链接与参考资料去重后完全对应，唯一摘要，分享摘句原句匹配，无占位符。当前候选 taxonomy 合法，终稿仍须复核；非正式系列/非科普手册专项不适用。GitHub Actions [46209766415](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46209766415) 针对正文审校提交执行 focused blog source checks 成功，public artifact build 和 Pages deploy 跳过；不等同候选网页构建、全站或线上检查。

**11/29 作者追加的历史独立性与首图修订。** 作者询问此前 Agent 数量与边界文章、首图是否为技术指标对照，并确认修订方案。核对 2026.07 已发 [Agent 拆分文章](posts/agent-boundary.html) GitHub 发布 HTML blob `1d73bab7105eb93fffda6ba025456cb20205a83d`，该文已覆盖删合拆、临时子 Agent、并行条件及协调成本；新稿首章从完整架构论述压缩为 Replit 新实验与 Kim 等反例、模型团队扩展差异的引子，独立价值集中于 Actively 的反馈分组、成果与责任映射、按风险安排人工判断。无新主结论，不重走写作授权。开篇导语采用明确假设的销售工作场景，图意与正文重心一致；章五新增同一批客户资料与草案的三种组织视角，不把图当作固定流程。原核验日期与外部证据边界不变，本轮未重跑实验或将厂商自述升级为实证效果。来源/参考资料、摘要、章节结构、分享摘句和候选分类按受影响范围复核。

**11/29 进一步的作者反馈及局部重构。** 作者提出开篇可否关联本体、第三章机制过于抽象、三个已完成图片是否实为 Prompt，以及与七月旧文差异仍不够直观；在助手提出 A/B/C 已发/待发/授权例外贯穿案例、标题及三图生图方案后，作者回复“A 客户的外联工作换了一个 Agent 没懂这个场景；其余继续”。此处按授权范围删除不必要的执行者换人情境，明确实际原理只是工作记录和责任不依赖某次 Agent 运行，不再以 Agent 替换作为正文叙事入口。统一以假设销售任务中的一个产品事实（仅获批客户试点，未正式上线）推进：A 错误邮件已发，B 错误草案待发，C 有效试点授权下表述正确。第二章区分共同规则的适用范围与需修改的产物集合；第三章具体落到识别依赖与影响范围、共同事实与个案授权、已发送补救/待发送修正/正确例外保留；第四章结合风险与验证安排人类判断；第五章保持同一批对象重新分组的反事实。原主结论不变，标题改为《当多个 Agent 同时工作，人应该围绕什么组织工作？》，不扩大为本体工程或 Agent 治理全论。原有来源及核验日期沿用，未新增厂商事实或复现实验。

**历史独立性补充校准。** 11/29 复核最新 56 篇 metadata（`64ccc62dae56b9f3ff3d5665814bf7932d2626cc`）与发布 HTML：[本体与业务语义层](posts/ontology-business-semantic-layer.html)（`57bb52acc86346794257aa12fa5460330170bc81`）已覆盖词汇、对象、关系、规则、执行扩展及共同定义错误；[Agent 拆分](posts/agent-boundary.html)（`1d73bab7105eb93fffda6ba025456cb20205a83d`）已明确业务语义提供共同语言而不能决定 Agent 数量，[软件操作者](posts/ai-software-operator-shift.html)（`1822905c53a10f1b99a190a409fd6b39a3790565`）已解释正式状态、权限与恢复，[Personal Harness](posts/personal-harness.html)（`679ce30df51185477ca4217451a48eb8bdb54fd1`）已覆盖反馈沉淀和晋升。不能把共同语义、执行者可替换或统一规则本身当新发现。新增机制须由具体工作集合中的三种组织粒度、一次判断的影响范围、状态差异导致不同修正/验收，以及固定执行架构下能否独立改善人的工作组织承担。业务语义只提供可引用的对象、规则和约束；可靠关联、候选影响搜索、权限和验收需要工作系统，不预设本体或图数据库即可完成。候选 relations 直接承接前三篇，终稿按当前 taxonomy 与内容复核；Personal Harness 不因同类术语强行链接。

**图文与当前验收边界。** 四个阅读任务仍不变：`opening-work-organization.svg` 临时首图，`numpy-scaling.svg` 为精确原数据图，`account-motion.svg` 为 Actively 前后逻辑源，`work-organization-map.svg` 已从两客户更新为 A/B/C 三种视角（共同执行、A/B 共同反馈与 C 例外、各客户独立处理记录）。按作者要求在同一 [Prompt Packet](visual-prompts/multi-agent-work-organization.md) 增加后两张关系图的独立 Prompt、局部逻辑及语义验收，三张均待模型生成，0 次调用；第一章纯数据图不让模型重新生成数值。沿用单一干净视觉会话策略，当前长会话仅准备 Prompt 与逻辑源；尚未进行新版关系图的独立图形渲染或完整网页验收。当前 Checklist v58（`22792beb6dbc5351d3a2b2f01bdf5bf18d83b634`）与 human-writing 规则已读取并针对本次结构实变复查正文与来源、图意及候选 metadata；页面依赖项保持待验，最终首图/关系图生成、资产选择与入稿、候选构建和正式页面视觉核验都未完成。未获公开预览授权，不写预览 HTML、公开白名单或正式索引。

**11/29 主线重新收敛与历史碰撞。** 作者上一轮指出五章不流畅、历史关联不清；助手提出以 Actively 反馈为核心的四章候选但未写回，作者进一步提出本轮服务对象与组织角色的方向。最新 metadata 56 篇（`64ccc62dae56b9f3ff3d5665814bf7932d2626cc`）；本轮定点复核 GitHub 发布 HTML [AI 办公体系竞争](posts/ai-work-system-competition.html)（`d4326f0a4550955f88b7f8fe5fbe3174b89286cc`）：已有“角色助手是愿景、可交付任务是产品建设和评测基本单位”及角色任务地图。因此本文不能仅重复“先找岗位需求”，更不能把职位助手当作最小建设单元。新增判断要解释同一组已定义的业务任务如何跨角色组合为工作入口、共享能力、任务委派与责任连接，角色工作面与执行拓扑不一一对应。复核 [Agent 纳管](posts/enterprise-agent-governance.html)（`08047046a32d84f3bf6b74e12d94a63025bc8a36`）：已区分业务执行与公司统一身份、权限、审批、撤权；只承接授权前提，本文不重写控制平面。复核 [Personal Agent](posts/personal-agent.html)（`e5b79bc9e14c539e6e012f551de027468e9afd68`）：已讨论跨服务持续委托和不同代理代表谁，个人总入口不能单独构成本文增量；[仲裁层](posts/ai-arbitration-layer.html)（`29943d900f8087602d3d525cf5c40ed331ed3b94`）已讨论注意力排序，保留必要前提；[企业 Agent FDE](posts/enterprise-agent-fde.html)（`f1b0d9ec8c911094b276547ea501aa7e1739774a`）已讨论组织可用性与现场复杂性。与本体、Agent 架构两篇的前一轮实际发布 HTML 核对结果保持；本体提供对象、语义、规则的共同语言，Agent 拆分提供执行单元约束，但它们不能独立决定多岗位怎样协作、哪些能力共享以及不同人的工作入口怎样连接共同成果。软件操作权及聊天/GUI 文章已覆盖入口与正式状态，本文不主张唯一聊天入口。新正文只围绕一个销售业务例子展开角色与任务映射、可共享执行能力、跨角色共同状态和独立授权；旧有 feedback/A-B-C 场景仅当能解释角色间纠错、权限或反馈影响范围时作为局部例子，不反向决定整篇。候选分类产品，topics Agent/人机协作，tag 决策框架，实际正文后复核。现有草稿 blob `888858e3e2c38340aa0bfa4fa53df04751173e2e` 属旧主线；保留唯一工作稿供原位修订，未批准将其作为新方向的完整成稿。历史检索依仓库发布 HTML，不声称本轮线上网页核验。未做真实产品实测与独立经营验证。

**11/29 新主线写作授权与内部成稿。** 作者在新大纲后回复“继续”，按其上下文进入写作前反馈；已实际交付初始认识、事实/机制、历史增量、反事实与边界，并明确请求确认反馈及授权重写正文，作者回复“ok”。本次按该明确问题的回答进入正文制作，不扩大为预览或发布授权。唯一 draft 路径仍为 `drafts/blog/multi-agent-work-organization.md`；四章以微软内部销售统一入口与角色化采用为开篇，沿同一假设试点商机讨论不同角色的交付任务、共享后台能力、独立审批和共同状态，再形成设计与验证方法。重验 Microsoft Inside Track 9/24、Microsoft Learn seller/manager、Sales Research Agent、dashboards、skill-agent provisioning、LangChain × Actively 11/14 与官网、Cursor Projects、Linear assign/delegate；核对与原记录一致，未实测产品或经营效果。旧 Replit/Kim 扩展材料留在本研究卡，不再写入正文；旧稿和旧图从 Git 历史追溯。当前新稿、内部首图及两个语义 SVG 已形成，独立 Prompt Packet 已原位更新，未调用图像模型。候选分类为产品／决策框架／Agent、人机协作，强关系为本体、Agent 拆分、AI 办公体系竞争（旧文“角色助手是愿景、任务是建设评测基本单位”的直接后续）；终稿再冻结。新稿初次提交 `8746e66dce5aaf024a3faeea40e77b0db11690e0` 的 [Actions 46216243158](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46216243158) 已通过 focused blog source checks；public-dist、Chromium 和 Pages deploy 均跳过，不是候选网页验收。成稿后回读当前 human-writing SKILL（`a02797522ddfe0240910e1b4b925c06c1722aa60`）、prose-review（`c80e93acbb8554dc59ede7b791e0d720efe12d00`）及最新 Checklist v59（`466efa6020a6703af0e2dc6b7a95a54f11d1d99f`，比 v58 新增候选页时间触发与可迁移判断走查），执行内容阶段回归审校。具体修复：核对实际 9/24 开篇日期，角色结果改为可核验记录，同一查询能力按实际角色授权取数，删除泛化表达，补保险理赔反事实检验，首图 alt 与实际图形一致，补齐共享能力连线及三角色独立记录连接。当前仅一张正文角色对照表，行轴为假设销售组织的实际角色，列轴为工作及可核验交付，不是固定职级或行业全集；正文无编号/项目列表，参考资料使用列表。12 个正文行内来源与文末去重后对应，唯一摘要、分享摘句原句存在，三张独立图片均有 alt/caption 与真实 SVG 源，无正文占位符。无新的独立实测；终稿 metadata 冻结、3.26 认知回报的对话交付、0.8/0.9/0.13/3.18 与 v59 候选页的实际阅读、移动/深浅主题检查均按对应节点关闭，不能提前宣称全部通过。模型图尚未生成。

**11/29 完整候选与预览授权。** 作者要求“并行全量推进，给完整预览版”，据默认线上网页交付解释为本篇 noindex 预览部署授权，不含正式发布。此前正文认知验收已在对话交付。本地 GitHub DNS 及 Chromium 本地导航均受限，改用仅 contents:read、无部署/写回逻辑的独立候选分支，执行仓库原版 build-preview.js。第一次候选成功（46217852063），实际截图发现移动端 SVG 强制横向滚动及构建机缺中文字体，修正检查选择器后改用仓库规范化 WebP 与 CJK 字体。[最终候选运行 46218386533](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46218386533) 成功；真实 1280×920／390×844 深浅主题，三图宽 698／352px，三图加载、目录、参考资料折叠、标签、noindex、共享 CSS 与无横向溢出均通过；查看首屏、手机三图和角色表截图。导语为真实 2026-09-24 一手报告；唯一角色表支持按职责对照任务与成果；无正文列表；第四章保险理赔例支持能力复用与独立否决的迁移检验。当前唯一稿仅替换三图扩展名，blob 0172a337ddcd977632dd76a399848f811fbf746f；生成器 HTML blob eb898aabdeebabe421c7f9f820a91a6931ddca07；三图 WebP 1280×720，精确源移至非公开 Prompt 子目录，字节逐一核对构建产物。当前图是确定性审阅资产，非模型终图；长会话隔离限制使模型调用 0 次。并发 main runtime 安全修复（0f5bc30b10e58224793ba3fb3e783d8bd44613a3）仅改正式文章导航、推荐/标签 DOM 安全，不覆盖，线上验收仍须核对。正式索引、搜索、RSS、sitemap 不提前登记。

**11/29 标准 Pages 预览部署完成。** main 原子提交 [2f227cc](https://github.com/MarkTian-Long/marktian-long.github.io/commit/2f227cced65a0a5ef44297007ec0893dc8e8c9fc)；[Actions 46218776849](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46218776849) classify/verify/deploy 均 completed success，全站检查、公共产物构建和 smoke test 均 success。下载同次 public-dist（artifact 15293167156）并实际核对字节：预览 HTML SHA256 1dade2312c0249c7f19e907187f03969f231477dbeac7f73f19607d349bc1535 与已审候选完全一致，三 WebP 字节 12016、43122、55500，noindex 存在；无正式文章页面，无 drafts/，posts-meta、RSS、sitemap 不含该 slug。在线 URL [未发布预览](https://marktian-long.github.io/tools/blog/previews/multi-agent-work-organization.html?v=2f227cc) 已交付作者；本轮 web 直开报不可访问，Opera 连接器报未连接，因此独立实际在线访问及线上截图验收未完成，不以 Pages 成功代替。隔离候选辅助 workflow 与 QA 脚本已在专用分支清理（a1a7d558e23cac92fbcfb8ddee0b8467ac46f00c），没有修改 main 的标准 Pages 工作流；分支仍存在但无临时运行入口。模型图调用仍为 0，本轮三图是精确源的 WebP 审阅资产，不冒称生成式终图。

**11/29 模型重绘尝试（作者明确要求三图替换）。** 依现行 v2.3 工作流作逐图有界尝试；当前长会话入口无法隔离自动上下文。首图获得独立合格候选（1672×941），规范化 WebP 1280×720／114680 bytes，SHA256 dcebec6c64c7b27fe8a93b78d08fa5c512c7c60a5fd71008a0e08cb072e62084；实际查看通过场景和构图检查，尚未取得本地文件到 GitHub 的字节交接能力。第二图连续两次响应整篇图1/2/3摘要海报，初次还增加未给定数值，均 Reject B，触发停止本会话剩余生成；第三图 0 次。具体局部请求、gen_id 与失败原因写回唯一 Prompt Packet。本地 git 仍报 Could not resolve host: github.com；连接器不能直接以文件引用写 blob，尝试交接未成功；临时私有交接页已移至 Trash。旧预览已部署但本轮无实际图片替换、无新页面部署，不改正文主线或正式索引。 

**11/29 正文审阅迭代：回到工作委托问题。** 作者要求核对微软开篇是否合适、与原待办的差异、章节递进及最新 SOP 开篇要求；提出用 11/17 Missions 的目标委托示例恢复原研究动机，Microsoft 9/24 案例移入第一章，第四章明确四种设计对象及判断方法，作者回复“ok”。复核 Replit 原文（发布时间、销售示例、契约、审批、任务分工）及 Microsoft 原文（最多 25 个系统、约 20 种角色指导、路由不可见），不把目标示例或培训材料写成实绩。按 SOP v74（`d23b73cc1f1331e1f323331c56022708d0a7a5f1`）、Checklist v59（`466efa6020a6703af0e2dc6b7a95a54f11d1d99f`）与当前活人感规则执行受影响范围审校：摘要同步；导语日期与真实变化相关；第一章标题与角色表改为实际可委托任务，核验和授权分开；第二章图 alt 修正“各自授权范围”；第四章新增四个设计对象的三列决策表，固定执行架构对比切换次数、补上下文次数、资源安排可见性及审批错误，再单独比较执行分工；保留保险理赔反事实及证据边界。新主结论、章节数、候选 taxonomy、relations、三张既有 WebP 不变。13 个正文来源与参考资料一致；两个正文表分别用于比较角色委托和决定产品组织对象，均为本文归纳，不是行业标准，列义不重复。认知增量为更清晰的起点到结论链和可用设计判据，非新的实证结论。候选以唯一工作稿 blob `f971fc1d6735a06b5da3f2d8b2a0e2cae49610de` 原位派生；[Actions 46253048632](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46253048632) 通过原 build-preview.js、1280×920/390×844 × 浅/深主题浏览器检查，三图加载宽 698/352px，两表无横向溢出、目录、参考资料折叠、noindex、无本地/JS错误；实际查看移动端深浅主题导语和两张表格，未发现新增布局问题。HTML blob `ad1d34f5bcad50df362c63469e45b1f515879918`（SHA256 `2fea290ca5f10634fe67c9d082dcc17ecec2e6daff879e8a37718bd0f8537898`）。待标准 Pages 部署和实际在线核验，不将候选成功当成线上已更新。模型生图和资产交接的未完成状态不变。

**部署回读：** 正文、候选 HTML、图 alt、研究卡原子提交 main [562555f](https://github.com/MarkTian-Long/marktian-long.github.io/commit/562555f0dee3f4fb38e5a0f1deb0e19497324f30)，远端正文和预览 HTML blob 与候选一致。[Actions 46253324630](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46253324630) focused blog checks、公共构建、smoke test 和标准 Pages 部署均成功；全站重查与 Chromium 步骤按分类跳过，已另做实际候选四视口检查。新版在线 URL 已交付；web 直接打开返回不可访问，未取得独立线上截图，不冒称线上实测通过。隔离辅助工作流与 QA 已在专用分支清理（7fb3c014773c63bba64eb12dbadebfe88dd9b88c）。

**11/29 文字逻辑架构完整复核。** 保留已确认四章与主结论，按 SOP v74、Checklist v59、认知规范及 human-writing/prose-review 执行全文复核与修复。重新核对 Replit Missions、Microsoft Inside Track、D365 技能复用、Actively、Cursor 与 Linear 原文，复核本体、Agent 拆分和 AI 办公体系竞争发布 HTML；历史检索以仓库发布 HTML 为实际复核源。修订：导语接通多人共同目标与角色责任；第一章明确同一目标下的委托、交付、正式决定；第二章区分能力复用、实例、权限，先固定后台改善审查再判断是否重组 Agent；第三章将方案版本作为资源安排与试点审批输入，正式状态解释交接、阻塞、资源冲突与合同/付款口径验收；第四章以固定执行架构和改变执行分工两组独立对照验证。删除重复材料，修正单岗位或单 Agent 的过度断言，保留保险理赔的实际授权校验及隔离条件。Markdown 9696→8675 字符（-10.5%，含链接及 frontmatter）；11 个正文链接与参考资料逐一对应；两表分别比较角色任务和设计选择。历史独立增量不在共同语义或 Agent 数量，而在已定义任务如何跨角色组合、人的工作组织与执行架构何时分别改变。公开案例只支撑机制，未实测经营结果。原主线、候选 taxonomy、图源及 alt/caption 不变。最终候选 [46257906513](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46257906513) 使用原生成器构建成功；真实 1280×920、390×844 深浅主题中三图两表、目录、参考资料、noindex、无横向溢出及本地/JS错误检查通过，已查看末轮手机导语与两表截图。原深色图注对比度偏低属于既有视觉事项，未擅改共享样式。Markdown blob 9d3ac34199d1bdde8e54713f9256521f289431fd；HTML blob bd6907a36457db70df35421f201ba4886381f97c。模型重绘未执行，部署待核验。认知增量按实际正文在本轮对话交付。

**部署实际状态：** main [a87dca0](https://github.com/MarkTian-Long/marktian-long.github.io/commit/a87dca0c53dc74ed0bbaae31b2b2d5c270ba0e75) 已回读核验正文 9d3ac34199d1bdde8e54713f9256521f289431fd 与候选 HTML bd6907a36457db70df35421f201ba4886381f97c 一致。[Actions 46258271769](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46258271769) 专项检查、公共构建和 smoke test 成功；首次 Pages 部署上传后报找不到 github-pages artifact，确认并发 main 仅研究待办变更后重试失败任务，第二次报同名产物两个，仍未部署。停止重复重试，未改 Pages 标准工作流。隔离构建辅助文件已从专用分支移除（0f70893697ab866156415dc6c188416a5333083b）。不得把当前 main 更新当成新版线上可见。此前线上预览仍可供审阅，独立在线访问未核验。

**11/29 认知回顾图试点与规范收口。** 作者提出长期复习需求，确认在页头「生成分享图」左侧提供独立「认知回顾」入口，桌面大图浮窗、移动全屏/缩放、返回原阅读位置；默认不在正文重复插图。深度分析/决策框架新文默认评估、适合则优先制作或复用一张；短文等可记录不适用，历史不强制补图。按当前成稿 blob `9d3ac34199d1bdde8e54713f9256521f289431fd` 及已有正文验收，在同一 Prompt Packet 追加 Image 04 review 的冻结关系、短标签、Final Prompt、目标路径、alt/caption 与边界，原三张图的准备材料和状态保留。当前会话只更新规范和交接材料；第四图尚未生成，原三张模型图仍未替换，页面入口/可选资产登记和浏览器测试尚待实现，不写未受支持的字段，不改正文、预览或正式索引。SOP v76、图表 v15、视觉规范 2.8、Prompt 工作流 2.4、相关 Skill/Checklist 与预览规范及 Writing Guide 协同更新。作者将另开一个干净视觉生产会话接续全组任务，沿用该稿公开预览授权，不包含正式发布；保留此前 Pages 失败及生图上下文/文件交接阻塞记录。

**下一步与责任。** 以同一 draft 与 Prompt Packet 接续三张正文图和独立认知回顾图，按既有停止规则逐图验收、写入真实资产；按 Writing Guide 的试点目标契约实现回顾图可选登记、同源生成与共享入口并验证兼容及交互，重新构建同址预览、处理实际部署及线上核验。已通过文字审校的正文不重写；正式发布另行授权。

<details>
<summary>当前大纲（2026-11-29；角色与工作组织主线，已确认并获正文重组授权）</summary>

**候选标题：** 企业 Agent 产品，应该围绕谁来组织工作？
**定位：** 产品分析＋可迁移设计判断；以企业内部多人共同完成业务为范围，面向 AI Builder。候选 category 产品、topics Agent／人机协作、tag 决策框架；不讨论组织结构消亡、岗位数量替代、企业级全量治理、通用编排算法。
**核心问题与唯一主结论：** 从企业中服务的人及他们对共同成果的责任倒推工作组织，角色决定服务/决策边界，任务与权限决定可共享执行和运行分工；组织责任结构不等于 Agent 运行拓扑。角色工作面、共同正式状态与执行能力必须可映射，反馈与审批沿实际责任与权限落位。用户明确提出从服务对象出发，其他是本轮依据证据形成的解释，已在写作前反馈后获正文授权；仍保留实证边界。
**读者入口：** 11/17 发布、11/19 更新的 Replit Missions 以“首批十位付费企业客户”为目标委托产品示例（非已实现经营成果）；连接原卡 10 月的启发性工作方式对照：文件/App/页面/操作与目标/Context/执行/验收并存，变化的是人是否还需承担逐工具与逐执行者的协调。不同企业角色有不同的业务职责和决策权，需确定委托任务及共同成果；Microsoft 9/24 统一入口与角色化采用材料移入第一章作为现实证据。

1. **不同岗位的人，应该向 AI 委托什么工作？** 在同一销售漏斗中，以客户经理、团队负责人、销售负责人及独立合规/审批者为假设角色；区分工作范围、决策目标与授权，而不是按职级固定 Agent 列表。客户经理需要推进具体商机；经理需要识别跨商机瓶颈和资源安排；负责人需要全局业务结果和策略；合规可独立否决特定动作，不是等级更高。Microsoft Sales agent 面向 seller/manager 的不同功能支撑真实差异；传统看板已经做到角色化信息展示，AI 增量是目标委派、主动协同与交付。同一企业目标落到各角色任务与验收，正式决定保持独立授权，而非先画 Agent 树。
2. **同一套 AI 能力，为什么不必按岗位复制？** D365 多个销售 Agent 共用 Email Validation 等技能能力的明确机制；Actively 由账户分工调整跨账户 motion，账户事实仍保留，专业判断/反馈共同性反向影响分工；不能归因于技术不成熟。解释一人可委派多任务、同一能力可供多角色、多个执行者可共同服务一个目标；共享能力不等于共享全部数据或权限。业务对象归属和语义约束来自本体，任务划分用七月 Agent 拆分的必要前提，原文的 Replit/Kim 实验降为边界或移出，避免再写数量扩展。先固定后台改善审查，必要时再重组执行职责；服务范围、能力定义及运行实例不一一对应。
3. **每个人都可以有自己的 AI 入口，企业的工作怎样连成一体？** Cursor 同项目每人协调器与共享任务板、Linear 人的事项责任与 Agent 委派/视角分开作为产品机制。用同一销售商机在客户经理推进、团队负责人调整优先级、专业人员核验对外承诺之间的假设交接，展示共享客户、商机、任务与实际授权，跨角色消息不是授权；一个角色的交付成为其他角色的可核验输入，共同正式记录支撑阻塞、资源冲突、授权和最终合同口径验收；个人协调器不必服从企业唯一总 Agent。若确需独立合规审核、长时间状态监控或组织级流程，可由共享业务服务或确定性系统承担。反馈集中、A/B/C 状态与例外只作必要局部解释。
4. **从企业服务对象倒推 Agent 产品，应该怎样做？** 将前三章落实为四个不同的设计对象（产品服务/任务交付/后台执行/多人协作），逐项给出组织依据与可操作选择条件，不当成固定四层架构。比较角色化主要入口、共同项目工作区、后台组织级服务三种可组合机制；按任务、权限和使用负担选择，而非给每个岗位都建总 Agent。固定后台对照工作组织，再对照执行分工；一个 Agent 配合可靠工具与实际权限也可能足够。结尾解释技术成熟使编排更可隐藏，不消除业务责任、跨部门约束及共同状态。

**证据与竞争解释：** Microsoft 内部实践证实其查询→行动及统一调用的产品选择；角色页面只证实采用方式，D365 文档证实技能复用和角色能力区别，Cursor/Linear 证实项目上下文、权限和责任分离；Actively 的重新分工证实参与方发现的反馈摩擦，不是能力未成熟的证明。上述不同产品不是同一集成部署；没有统一经营效果实验。传统角色界面、单 Agent＋确定性系统、对象级隔离、共享协调服务均是竞争选择。模型/Agent/角色数量不是业务结果。
**历史独立增量：** 本体定义共同业务语义，七月架构文章确定执行边界；新文解释真实企业多岗位同一工作集合如何组织角色目标、共享能力及跨角色交接。直接承接两篇，软件操作权、角色助手→可交付任务、纳管和 Personal Agent 只复用最低必要前提，relations 待正文后实际必要性评审。
**视觉任务（已更新）：** 首图同一工作系统服务不同角色；第二章角色任务与共享能力映射；第三章同一商机的角色责任与审批条件。内部 SVG 与三张独立 Final Prompt 已制作，模型图及页面验收待完成；原数值图、Actively 旧对照、A/B/C 分组图撤出本稿。
**作者关口：** 新大纲已按“继续”的上下文进入认知反馈；反馈交付后作者对明确确认并授权重写的请求回复“ok”。已获正文及同稿公开预览授权；本次局部导语/第一章/第四章修订获作者“ok”确认，未获正式发布授权。

</details>

<a id="br-20260930-01"></a>

### BR-20260930-01｜OpenAI Marketplace 与企业软件采购

**创建：2026-09-30｜内容更新：2026-11-14｜状态：待补证（承诺额认定与付款责任已细化；真实采购增量仍缺）。**

**核心问题与当前判断。** 市场新增的是哪一种采购机制，能否带来新的伙伴成交，而不只是既有支出转移？能力分发、应用调用、企业合同采购不是同一机制。**满足部分最低消费承诺，不等于平台替客户付款，也不等于把预付推理额度换成第三方软件。**

**官方机制复核。** [Marketplace for enterprise customers](https://help.openai.com/en/articles/20001553-openai-marketplace-for-enterprise-customers)11/07 已核、11/14 再读：符合条件采购可计入部分合同承诺，客户与伙伴签约、伙伴开票，OpenAI 确认与核算认定额；网站主要是发现和兴趣登记，不是自助结账或直接消耗推理额度。[官方 Marketplace 目录](https://openai.com/business/marketplace/)中的伙伴入驻，不证明其所有产品／购买都符合条件，更不是新增交易证据。

**11/14 正式条款及本轮重验。** [Customer Program Terms](https://openai.com/policies/marketplace-customer-program-terms/)生效日 **2026-11-06**。默认直接与 OpenAI 签订、承诺额至少 **100 万美元**的订单，书面例外另议；每承诺期默认可认定伙伴支出上限 **25%**。伙伴直接签约收款，合格实付净额可计入尚待满足的承诺，但**不代付、不产生推理 credits、不减少实际服务费，也不产生现金退款**；须客户明确授权，退款与未付款可调整。原已有协议、产品资格、购买时点及多年度订阅分期认定有条件，不能把名义购买总额都计入。当未来平台代收款的条文只是条件安排时，不写成当前已统一结账。这证明合同机制，不证明新增需求。

**成文边界与阻断缺口。** 已可检验承诺预算降低采购摩擦的机制；原商业增量题仍缺同客户的**原本计划支出、实际新增购买、认定额度、续约及伙伴净收益**。本轮官方原文与定向检索未取得这条链路，不能说交易不存在。25% 是认定上限，不是统一折扣；伙伴数量和合同细化不能代替商业结果。

**下一步与责任。** 所需最小比较不是“今年通过平台花了多少”，而是同客户原预算和采购意向、实际签约／付款、认定额、后续续约；据此区分新增、提前与渠道转移。机制核验已完成，当前等待可回查客户／伙伴结果，不需要作者再批准查 FAQ，也不默认索要其合同。若仅采用机制案例，应明确不能回答净新增量。与[能力复用](#br-20260930-02)聚合观察，不宣布销售飞轮成立。

<a id="br-20260930-02"></a>

### BR-20260930-02｜从定制 GPT 到 Plugins，能力如何被持续复用

**创建：2026-09-30｜内容更新：2026-11-28｜状态：待补证（MCP 工具／技能交付与 SkillPay 买断／周期付费机制已核；真实推荐渠道付费、复用和留存仍未证）。**

**核心问题与用户确认的研究主线。** 第三方交付什么能力，用户或 Agent 怎样发现、持续调用，维护成本、客户关系和收益归谁？2026-11-12 用户确认将 Resend 访谈引出的三问作为同一主题递进，不拆成三篇：**①分发入口**——Agent 是否成为 B2B 新入口，开发者意图与实际选型怎样相互影响；**②产品适配**——Agent Experience 能否成为独立设计能力，文档、接口、授权与恢复怎样决定正确持续使用；**③商业价值**——推荐调用是否转成新增付费、留存和净收益。链路是**谁选软件→软件能否被正确使用→供应商如何获收入**；第三问是最终商业验证，不以前两步替代。

**当前判断与待验证因果链。** GPT／Plugins 分发迁移、Resend 被编程 Agent 推荐以及 MCP 服务端联合交付工具／领域技能／长期任务，分别是**平台分发、Agent 选型及服务商能力交付**的不同机制；不能仅因均被 Agent 调用就认为收入模式相同。必须区分**首选推荐→接受／集成→生产成功与复用→付费扩容→留存与净收益**，排除只是替换既有选择或本来会发生的购买。**接入／API 调用成功不等于最终用户任务成功**，即使任务验收通过也不等于带来净新增收入。承载方式迁移不等于旧客户与收入完整迁移，GPT Store 热度感受也不是失败证据。

**既有 OpenAI 官方机制（2026-11-07 首核；11/16 重核迁移 FAQ 与外部套餐说明，未逐项重验历史发布文）。** [Custom GPT migration FAQ](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq)仍列默认退休日期 **2026-12-11**；符合条件且获准延期的 Enterprise／FedRAMP 可至 **2027-02-11**，并非所有企业自动延期或 11 月已关闭。[第三方使用 ChatGPT 套餐说明](https://help.openai.com/en/articles/20001542-using-your-chatgpt-plan-in-other-apps-and-sites)截至 11/16 已包含 **Go／Plus／Pro／Business**。Business 受管理员权限与工作区额度限制，Standard／Premium 成员有受工作区控制的包含用量，usage-based 成员仅能使用获授权的工作区 credits；应用自身套餐要求与收费仍独立。套餐可用不等于上下文全共享、免费无限算力或全部开发者获准。历史机制保留：[GPTs](https://openai.com/index/introducing-gpts/)、[GPT Store](https://openai.com/index/introducing-the-gpt-store/)、[应用提交](https://openai.com/index/developers-can-now-submit-apps-to-chatgpt/)、[Plugins changelog](https://developers.openai.com/plugins/changelog)、[DevDay 2026](https://openai.com/index/devday-2026-recap/)。它们证明机制变化，不证明持续使用收入。

**2026-11-12 访谈证据与反证。** [Latent Space《Designing for Agents — Zeno Rocha, Resend》（2026-11-10，嘉宾为联合创始人兼 CEO）](https://latent.space/p/resend/)在 11/12 核对官方单集页编辑整理、章节与链接，尚未逐字复听录音／核对完整文字稿；11/14 补读材料不冒充重听节目。

1. **分发／选型。** 主持人 Swyx 表示自己已有 Cloudflare 邮件服务偏好，但 Agent 经常建议 Resend（**5:02** 起、**1:06:00** 推荐讨论）。引用研究在 **102 次可提取的邮件推荐中，Resend 首选 64 次**；另一轮多模型测试 Postmark 多数居首。它们是限定条件的模型结果，不是市场份额、接入或付费。[Latent Space 多模型 AEO 测试](https://aeo.latent.space/)沿用节目记录，未完成同条件复现。
2. **产品适配。** Zeno 讲 React Email 进入代码库，以及定价 JavaScript 滑块不便机器读、补 `.md` 表格（**23:55、58:28**）。录制时 MCP 工具约 **80+**，可查用量账单等；主持人对比 Cloudflare Code Mode 两工具设计（**37:55**）。过大返回占上下文，说明工具数与返回大小是两个变量，不证明 80 或 2 工具普遍更优；授权与恢复效果仍需测量。
3. **商业归因。** Zeno 当时自报约 **430 万用户、12 万付费客户**，是公司总量，不说明这些客户来自 Agent，也不证明 AEO ROI、留存或利润。编辑整理、主持人测试与公司自述各有不同证明力，不能拼为已证因果。

**11/14 原研究方法复核。** [Amplifying 完整报告](https://amplifying.ai/research/claude-code-picks/report)为 **2026 年 2 月**研究：三模型、四类初始项目、20 类工具、2,430 次响应，其中 **2,073 次可提取首选**；邮件为 **135 次响应中102次可提取，64次选Resend**。提示不指名品牌但代码库／语言限制选择，由 Claude 自提取有判读偏差，未提取不全是失败；另有 DIY 不买第三方的反例。[Resend 分项](https://amplifying.ai/tech/resend)显示不同项目条件偏好不同。它不是开发者总体抽样，不同月份／模型测试不可拼市场份额；研究方有相关商业服务，方法可查不等于客户转化审计，未重跑代码。

**11/14 官方实现与经营边界。** [Resend《The Headless Dashboard Initiative》（9/22，Zeno Rocha）](https://resend.com/blog/headless-dashboard-initiative)说明大部分原 Dashboard 操作已可经 API／CLI／MCP 调用，包括 webhook 查询重放、签名轮换、取消广播和复制默认未启用的自动化草稿。全面复核再读确认其同时承诺继续做好人类 Dashboard；机器接口不等于 GUI 必须退出，支持恢复与管理也不证明完全覆盖或可随意授权。[《3,000,000 users》（6/03）](https://resend.com/blog/3-million-users)自报三百万用户、从上一年起盈利及 Agent 接口投入；不是独立审计，更未拆分 Agent 推荐渠道的付费、留存或利润。不能将不同时点用户总量、SDK 下载和盈利拼成渠道因果。

**Agent 使用体验端到端验证（2026-11-18 核验）。** [Vercel 原文《Agents are users, so your software needs evals》（George Fahmy、Yury Selivanov，2026-11-16）](https://vercel.com/blog/agent-evals)提出供 Agent 使用的软件可按 **Discovery（发现）→Selection（选择）→Access（接入）→Success（任务成功）**分阶段评价，作者文章重点针对最后一阶段；对确定性测试／单轮模型判断／端到端（E2E）任务测试分层。以**虚构的咖啡订购 CLI**解释：工具调用返回成功，但可能将冰拿铁买成热饮、超含税小费预算或违反取餐时间；必须在可重放任务环境中核对**订单最终状态及所有约束**，而非仅看响应代码。设计任务时覆盖常规、边缘及“正确动作是不下单”情形，独立保护初始数据与验收器，防止 Agent 绕过接口直接修改答案文件来刷分。**这一整套示例属于作者设计的教学情境，不是咖啡商家生产测量结果**。

**指标口径与反证。** [同一原文中的评价指标](https://vercel.com/blog/agent-evals)明确区分 **Pass@k（k 次尝试中至少一次成功，能力覆盖）**与 **Pass^k（连续 k 次全成功，重复可靠性）**；在单次成功概率 60%、各次独立的示意设定下，k=5 分别约 99% 与 8%，**不是某家软件在真实市场的通过率**。可重试的软件编码测试更看重“经过尝试能不能成功”，有付款和不可逆副作用的真实商业动作更看重连续可靠、误操作次数及补救成本。文中失败尝试同样有费用，所以示例里每次成功尝试平均成本与计入失败尝试后的平均成功成本并不相等。需要保护验证器免遭 Reward Hacking（奖励投机），并报告样本量与任务分层，不能把五次全通过解读为零失败率。这为 Resend 的**第二问：怎样让 Agent 正确使用产品**补出可执行指标；但 Vercel 的教学评测没有提供**第一问的真实供应商推荐转化**或**第三问的新增付费与留存**，亦不能证明 Agent 体验改善必然带来收入。

**Skills over MCP｜第三方服务交付领域技能、长期任务及审批（Anthropic 2026-11-24 发布；本轮 11/25 核验）。** [Claude 官方《MCP servers can now ship skills, run tasks, and more with Claude》（MCP 服务可提供技能及执行任务）](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more)和 [MCP Skills 正式扩展规范](https://modelcontextprotocol.io/extensions/skills/overview)确认：服务端可声明并提供 **Skill（领域工作流程指令和支持文件）**，客户端按元数据发现并在需要时加载 `SKILL.md`；用 Skills 补充“怎么正确使用工具”的知识，而不是只暴露函数名。**服务端技能随服务更新**，有利于同时交付工具与专业流程（官网列 Shopify 店铺设计、HubSpot 客户入驻等案例）；但**读取指令文件本身不意味着自动激活**，客户端仍需验证来源、执行适当审批和选择加载方式。MCP 规范中 Skills 扩展已正式定稿，**Claude／Claude Code 当前使用体验仍处公开测试，客户端 SDK 与 Host 支持尚不完整**，不能写成所有 MCP 客户端已普遍兼容。

**从单次工具调用到任务委托。** [MCP Tasks 规范](https://modelcontextprotocol.io/extensions/tasks/overview)支持服务端返回持久 `taskId`，客户端可轮询／监听任务状态，断线重连后继续获得结果；Elicitation（执行中请求用户输入）允许在成本确认或破坏性操作时暂停向人请求必要信息（官方案例包括 Supabase 付费项目、Railway 服务删除、GitHub 删除仓库时输入仓库名）。**Tasks 与 Elicitation 在 Claude／Claude Code 已正式开放**，组织计划仍在逐步推出；**File Uploads（文件上传）在 11/24 公告中仍是“即将推出”**，不可当作已在全部客户端交付。Tasks 的取消是**协作式取消而非保证终止执行**，状态／审批协议也无法替代正式业务系统的资金、删除和账号权限硬控制。MCP 从“工具连接”扩展到**领域知识交付→耗时任务承接→执行中请求人类授权→结果返回**，这是产品和协议能力，不证明完整业务已经自动成功。

**对用户确认的三问的实际增量。** ①发现／选型：服务可将技能与工具在同一入口供 Agent 发现，但需要观察 Agent 是否真的优先选择该服务；②产品适配：供应商可以更新机器可读操作流程并提供任务状态、审批中断及最终结果，减少客户端单独维护流程规则的负担；③商业价值：**目前没有同口径客户转化、独立 SaaS 付费与长期复用数据**，不能凭协议功能和官方伙伴名单认定生态收益形成。**最强反证**是客户端实现差异、第三方技能来源和版本更新的提示注入／权限风险、重复封装专业流程的维护费用，以及内置工具或确定性工作流足以完成的场景；可检验“同一客户任务”在**只接 MCP 工具／工具＋服务端 Skill／外部托管 Task**三种方式下的发现率、首次成功率、重复可靠性、人工干预、上下文消耗、总成本与付费转化。与已发表[《Skill 系统的本质：不是 Prompt 工程化，是 Harness 的支撑》](posts/skill-system-and-harness.html)的关系是具体协议／服务交付机制补证，**不在本卡重写 Skill 基础原理，也不为单次扩展新建研究卡**。

**2026-11-28 新的“能力成为商品”证据｜支付宝 SkillPay 的权利与交付方式（本轮核验官方产品说明、FAQ 和公开教程）。** [SkillPay 官方首页／交易及常见问题](https://skillpay.alipay.com/)、[支付宝 AI 付产品分类](https://aipay.alipay.com/docs/overview.html)及[支付宝 Skill Pay 教程（2026-10-25）](https://aipay.alipay.com/article/6170)已说明两种不同的商品权利：**买断**时，消费者付款后获得 Skill 的**明文／最新版 ZIP 文件**，可在允许的 Agent 执行环境中自行安装；**周期付费**只授予**有效期内云端 Skill 使用权**，默认使用有效期内的最新版，不向消费者交付 Skill 明文，**当前不自动续费**，因此不能在商业模型中把“周期付费”直接等同自动续订 SaaS ARR。商户上传后须经平台安全检测，通过后上架；Agent 展示商品和价格，**用户本人确认付款**，成功后相应权利交付，款项据官方说明**直接实时进入开发者支付宝账户，不经 SkillPay 中转**。官方列出 WorkBuddy、豆包工作、千问办公、Cursor、Codex、Claude Code 等兼容环境，但其说明仍有**客户端适配／本地沙盒写文件／操作审批**要求，并非任何 Agent 均可无权限安装执行。平台安全扫描是上架检查，不能推断所售代码、后续更新、云端执行及支付安全绝对无风险。

**案例来源与保真限制。** [数字生命卡兹克／Khazix 2026-11-27《实测支付宝 SkillPay：手把手教你怎么把 Skill 挂上去卖钱》](https://mp.weixin.qq.com/s/x7Yt237NPL-sLvkUJlwESw)由 [AIHOT 的具体收录事件](https://aihot.news/items/vbxvfko8cyziqerevtyofz5wx)记录了创作者实操及平台定价、周／月／季度周期和试用设置，但**微信原文当前无法直接读取**；其中“买断 0.01—50 元”“平台服务费免收／即刻收 1%”“最低五次试用”等细节仅来自 AIHOT 对作者的摘要，**本轮官方公开 FAQ 未完整确认这些数值与适用套餐、费率条款**，不当作全平台稳定规则，也不从它们反推平台实际抽佣收入。官方页面所示“支付宝到账 30 元”为**营销演示**，不等于已核实真实商家总体成交额、付款转化、平台流水、退款或开发者净收益。新闻传播与正式产品起始时间不同：官方文档在 **2026-10-12** 已概述 Skill Pay、官方教程日期 **10-25**；**11-27 的新信息是第三方实操整理，而非 SkillPay 首次推出或市场首次出现售卖模式**。

**与既有技术分发和支付研究的真实差异。** Skills over MCP 解释服务端**如何提供可发现、按需读取、持续维护的领域工作流**，但不负责已经落实买卖和开发者收款；SkillPay 则把**商品上架／身份审核→Agent 发现商品与展示价格→用户逐次确认支付→权益交付与版本更新／退款**串成可观察的交易接口。与 [BR-20260930-05 的 Agent Pay 消费支付](#br-20260930-05)分开：Agent Pay 负责用户代表性购买已有商品服务，**SkillPay 的商品就是供 Agent 使用的 Skill**；与 [BR-20261114-01 Token／网关平台](#br-20261114-01)分开：Token 用量计费或机器 API 按次支付不等于买断 Skill 代码或租用云端领域工作流。进一步要区分**所有权／明文交付和可迁移性、版本维护、受限授权的云端服务、开发者和平台安全责任**；这种交易机制证明能力可被商品化和结算，不证明第三方能力分发已在真实市场形成可持续平台利润。未来只有获得可审计的**曝光→推荐→安装／购买→任务实际调用→成功交付→复购／续期→商家净收入／退款及平台费用**同口径队列，才能解除本卡商业渠道归因的核心阻断；还需对比免费开源 Skill、自建工作流、直采 API 等反例。本文主问题和“待补证”状态不变。未登录、安装、上架、付费或发起真实交易。

**成文边界与阻断缺口。** 已足以作为 Agent 参与 B2B 选择、产品适配机器读写／技能获取、长期任务委托与用户任务端到端验收的机制案例；用户确认的完整商业链仍缺**推荐→真实集成→生产复用→付费留存**归因。建议的检验分母已明确：推荐中的首选率、被推荐项目中的实际接入率、接入项目中的生产活跃率、活跃客户中的付费与续约率不可混用；还需原渠道和原需求基线。受控项目安装不等于生产，公司盈利不等于该渠道盈利。暂不靠删第三问升状态，也不拆三张卡。

**下一步与责任。** SkillPay 已给出“代码买断／云端当期使用权”不同的收入与控制机制；若要判断生态经济价值，先要求实际同口径的商品曝光、支付和后续复用／续期、退款与净收入，不得用安装演示或宣传价格代替用户真实付费。公开材料已核到可复验的使用体验方法与 MCP 扩展公开规则；下次出现真实 SaaS 使用研究时，AI 可对照**仅工具、工具＋技能、委托长任务**在同任务中的发现、安装／认证、最终状态、重复成功率、权限／版本风险、上下文占用、成本和人工纠错，注意错误后果及适配客户端范围。商业主线仍以可核对客户来源、生产调用与付费续约队列为下一实质触发；核验能否排除原有开发者需求和渠道替换，不再增加同类推荐榜。没有真实 API 调用或本项目运行的评测，不声称成功率；缺商业归因时只报告机制与未知，不包装 AEO ROI。不要求作者提供企业账本或重复批准普通检索。

**关联与去向。** 与[企业采购](#br-20260930-01)相邻，但 Agent 推荐 SDK、正式采购、合同付款不能混同；[软件操作者文章](https://marktian-long.github.io/tools/blog/posts/ai-software-operator-shift.html)讨论操作入口，[SaaS 买建文章](https://marktian-long.github.io/tools/blog/posts/ai-saas-build-vs-buy.html)讨论自建采购，本题新增供应商选择归属、机器可操作性与商业转化。确认入库不等于正式标题、大纲或写稿已批准。

<a id="br-20260930-03"></a>

### BR-20260930-03｜Agent 成为操作者后，哪些产品设计价值会变化？

**创建：2026-09-30｜内容更新：2026-11-07｜状态：已归档（合并承接）。** 2026-11-14 仅迁移状态名称；原合并判断、日期、ID 和去向保持，不伪称本轮重新研究。

**原问题与本轮判断。** 菜单、No-code、多维表格、模板、Dashboard、Eval 并非同一层级，不能逐项机械判生死。本轮核对[已发布软件操作者正文](posts/ai-software-operator-shift.html)：任务范围、正式对象与状态、权限、观察恢复、人工操作退出／入口迁移／软件退出，以及长期约束与当前实现的区分均已展开。继续写泛产品价值会高度重复。

**承接去向。** 工作组织的独立增量由 [BR-20261009-01](#br-20261009-01)承接；用户修改界面和可运行作品的控制由 [BR-20261101-01](#br-20261101-01)承接。两张子卡不互相合并。只有后续出现超出旧文与子题的新机制，才重新评估是否重开本 ID；目前不再独立占用待写队列。

<a id="br-20260930-04"></a>

### BR-20260930-04｜持续委托的真实需求、净收益与商业可持续性

**创建：2026-09-30｜内容更新：2026-11-12｜状态：已转入（2026-10-18 已发布）。** 当前成果为 [Personal Agent 文章](posts/personal-agent.html)，不是仍待启动的候选。后续缺口不等于原文章未完成。

**核心问题与当前判断。** 长期价值是跨时间接续未完事务、跨服务与不同的人协调，让用户少记挂、少催办，而非仅有记忆或定时按钮。必须计入交代、授权、检查、接管与纠错的总投入；单次有用不证明长期净收益，融资、GMV、用户热度不证明收入或利润。个人生活、个人工作、组织岗位和付款方分别判断。

**已发表案例与稳定边界。** 文章已对照 Dots、Muse、Gemini Spark、Grok Bot、Manus Cue、Instinct。保留[Dots 官方入口](https://openai.com/index/introducing-dots/)、[Muse](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)、[个人 Spark](https://blog.google/intl/zh-tw/products/devices-services/gemini-spark-ai/)、[Grok Bot](https://x.ai/news/introducing-grok-bot)、[Manus 2.0／Cue](https://manus.im/en/blog/introducing-manus-2-0)、[Instinct 创始人原始访谈](https://colossus.com/episode/instinct-the-personal-agent/)供后续复核。组织 specialist dots 当时为试点；个人 Spark 不等于企业 Gemini；Cue 不等于 Manus 主产品改名；多个 Grok Bot 共用同一用户环境不代表彼此完全隔离。上述产品详细时间线与当时付费方式沿用原核验记录，本轮未逐项刷新。

**用户重点仍有效。** 比较“服务谁、谁付款、通过什么机制收费”，不以绝对订阅价格为主线；消费者使用而商家付费可以并存。订阅不自动保证目标一致，佣金也不自动证明损害用户；需要检验“不买、退款、取消”能否获得同等服务。Instinct 创始人年化交易额和留存说法均为自述，不代替抽佣或审计收入。

**正反证据保留。** [Daminger 认知劳动研究](https://journals.sagepub.com/doi/10.1177/0003122419859007)支持执行之外还有记挂与协调，不证明 AI 已减负；[Shortcuts](https://developer.apple.com/videos/play/wwdc2019/213/)和[混合主动交互研究](https://www.microsoft.com/en-us/research/publication/principles-mixed-initiative-user-interfaces/)反驳持续触发都是 LLM 新发明。[长任务工程复盘](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)说明状态与验证可接续会话，不要求永久同一模型进程。[WIRED 亲历](https://www.wired.com/story/i-finally-found-an-ai-agent-worth-the-risk/)、[The Verge 试用](https://www.theverge.com/tech/1008254/instinct-agent-ai-hands-on-muse-dots)、[用户限制授权的采访](https://www.businessinsider.com/early-users-delete-personal-ai-agents-privacy-scares-blunders-2026-10)是局部使用与失败样本，不提供总体留存率。

**经营与退出边界。** 10/14 已核的 [Character.ai 公告](https://blog.character.ai/an-update-on-character-ai/)、[Reuters 报道](https://www.reuters.com/legal/litigation/characterai-files-bankruptcy-agrees-sell-some-assets-disney-20-million-2026-10-13/)与[法院经营材料报道](https://www.404media.co/character-ais-bankruptcy-documents-show-the-economics-of-ai-dont-work/)用于说明高参与度不等于健康单位经济，不外推所有消费 Agent。早期 Lensa、AutoGPT、Humane、Ohai、OpenClaw 等对照、六款产品逐项来源及历史方案留在页首不可变 Git 记录；它们不是已验证的失败概率或长期 ROI。尤其[OpenClaw 创始人说明](https://steipete.me/posts/2026/openclaw)不能改写成 OpenAI 买下公司。

**2026-11-12 反方论点补证｜朱啸虎对 Personal Agent 的五层质疑。** 来源为 [《硅基立场》Vol.35 节目原始页（11/11 上线；重点 07:19、11:29）](https://www.xiaoyuzhoufm.com/episode/6af147dfb4a4e20202f6ebed)与[硅星人整理、凤凰网转载的 ACC 2026 对话实录（10/21 现场，10/22 刊出）](https://feng.ifeng.com/c/8xQbgQ8sJJI)。这是一位投资人的**反方商业判断与待验假设**，不是已证实的市场结论，也不等于“所有个人代理任务都没有价值”。

1. **需求前提：普通人不需要专职秘书。** 朱啸虎以大多数人没有秘书、自己有秘书但几乎不用为例，反问普通消费者有什么需要长期交给 Personal Agent 的事务。**待反证：**“不雇人类秘书”究竟是缺少需求，还是人力价格、委托门槛使需求长期未被满足？要考察用户实际主动交出的事务与替代行为，不由职业身份推断需求。
2. **频率与留存：旅游等场景太低频。** 他称 Muse 约 **50%** 的使用场景为旅游，而普通人一年仅旅游两三次，因而难以形成可持续的大型创业机会；同时预测 Muse 留存会差，并援引十年前“来也”等产品转向打车、外卖及补贴的历史印象。**证据边界：**“50%”、旅游频次、历史业务转向及未来留存均为访谈陈述／判断，本轮没有找到可以替代它们的独立产品明细或同口径留存；不能写为已核实的总体事实。**待反证：**低频高价值任务能否按完成质量、事务周期净收益及续费形成生意，而不是只看 DAU？
3. **中国市场的入口限制：服务封闭、可操作信息不足。** 他认为美国更多独立网站可供 Agent 访问，而国内大量服务封在 App／微信等生态里；并称国内约 **90%** 的用户不用 Calendar、工作外不用邮件，缺乏个人 Agent 持续管理的生活工作对象。**证据边界：**“90%”是受访者口头估计，不是已找到的代表性调查；应区分邮箱／日历使用习惯、真正可授权的系统接口，以及国内外市场差异。**待反证：**短信／微信／电商／旅行服务是否提供经许可的可持续任务入口，服务方封闭会不会使独立代理比内置 AI 更难发展？
4. **产品替代：可能退化成通用聊天入口。** 骆轶航观察 Muse 的部分用户更像在用“豆包”式助手；朱啸虎据此判断若如此，竞争就成为“谁的输入更方便”，而不是长期委托能力的竞争。这里**普通聊天的用户观察来自主持人，竞争推论来自朱啸虎**，不能混为其已核实用户研究。**待反证：**长期跨应用跟进、事件变化处理和责任交接是否带来独立于聊天便利性的可检验价值？大厂内置助手是否更易捕获这些价值？
5. **商业模式：省时间不一定是创业公司的好生意。** 他认为国内提高效率的大需求主要由大厂用低价覆盖；靠 Token／服务补贴吸引一次性用户，缺乏可持续留存和定价权。相较之下，情绪价值与陪伴被他视作更好的创业入口。**待反证：**个人代理是否存在用户愿为持续减少跟进／补救负担付费的细分场景，按真实净收益计算是否可覆盖推理、工具、获客和履约成本？不能用该投资偏好直接证明 Personal Agent 全市场不成立。

**与旧文的直接冲突／范围。** 已发表文章论证“长期委托可能减少记挂、协调和补救负担”，并已承认单次有用不等于可续费；朱啸虎真正施压的主要是**大众市场是否有足够高频的可委托事务、国内是否存在开放入口、能否建立独立可持续品类**。后续应分别测试**需求存在、独立产品必要性、获客与留存、单位经济**，不能把“确有一些用户受益”直接升级为“大规模创业机会”，也不能把“多数人不雇秘书”升级为“低频委托没有价值”。对在后台做好事的代理，DAU 可能不能代表持续使用，需观察真实事务周期、复购／续费、完整任务验收及用户减少的人工分钟。

**历史连续性与待核验边界。** 这不是朱啸虎首次提出“AI 个人助理是伪需求”：2024-03-06 [腾讯新闻《潜望》访谈转载](https://finance.sina.com.cn/chanjing/gsnews/2024-03-06/doc-inamkitn9004495.shtml)已有类似判断，2025-02-07 [采访转载](https://finance.sina.cn/chanjing/gsxw/2025-02-07/detail-ineisatx9903676.d.html)仍表示怀疑。2026 的增量是 Muse 等具体对象、场景频率、国内封闭入口、留存与补贴链条，而不是首次宣布伪需求。ACC 实录经整理编辑，不能冒充未经剪辑的逐字稿；后续如有产品披露，优先核对 Muse 实际场景占比、自然事务周期留存与净收益，以及“来也”历史事实。**当前不新建研究卡、不改已发布文章、不批准新写作排期。**

**本轮后续处理与责任。** 11/07 复核没有得到足以替代自然事务周期对照的长期净收益、收入与留存证据；授权／交易机制新增材料归[消费入口](#br-20260930-05)，经验纠错归[Dreaming](#blog-memory-dreaming-20261107)。真实持续委托对照仍未执行，后续需记录完整事务结果、人工分钟、遗漏、有效提醒、权限变更与暂停交接。由 AI 核验公开新证据；需本人使用记录时再说明最小必要范围，不重新写当前正文，也不新增重复文章。

**新增案例去向。** 11/07 收录的 Persom 文章属于“上下文能否改善下一次执行”的机制与产品自述，来源、原文页码、实现边界和待测条件统一见[Memory／Harness 后续证据](#blog-memory-dreaming-20261107)。它不证明长期委托净收益，也不把本卡重新转成待写文章。

<a id="br-20260930-05"></a>

### BR-20260930-05｜消费入口迁移与信息中介的价值

**创建：2026-09-30｜内容更新：2026-11-28｜状态：已转入（已发布，2026-11-22；不判定利润池已迁移）。**

**当前写作去向与发布证据。** 文章已于 2026-11-22 正式发布：[《当 AI 开始替用户付款，谁真正拥有交易？》](https://marktian-long.github.io/tools/blog/posts/agentic-commerce-transaction-control.html)。唯一正式 Markdown 为 [`docs/blog/agentic-commerce-transaction-control.md`](../../docs/blog/agentic-commerce-transaction-control.md)，正式 HTML 为 [`tools/blog/posts/agentic-commerce-transaction-control.html`](posts/agentic-commerce-transaction-control.html)；`tools/blog/data/posts-meta.json`、`sitemap.xml` 与 `feed.xml` 均包含该文。发布提交 [`56917b8`](https://github.com/MarkTian-Long/marktian-long.github.io/commit/56917b8387b037af096100c14c3ff1faf7c2c643) 对应 GitHub Pages workflow [#664](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/45033974289) 成功；当前主线最新部署 [#707](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46114271830) 亦成功。原预览地址保留为 noindex 跳转页，指向正式文章；草稿已迁移，当前 `drafts/blog/` 中不再存在该文的工作稿。净新增 GMV、跨商家交易成功率、单位经济仍未验证，不把正式发布等同于商业结果成立。

**核心问题与用户重点。** 用户把需求交给 Agent 后，发现、比较、下单、支付、履约、售后由谁负责，客户关系和收益归谁？逛购、审美、惊喜、自我表达和社区参与可能本身有价值，不能全当操作摩擦。少开 App 不等于不用原服务，继续提供服务也不保证保住利润。商家参与分为被动提供商品／库存、主动维护身份资料、运营明确标识的商家 Agent，不能混同。

**11/07 一手证据及 11/14 再核。** [Shop Personal Agents 帮助文档](https://help.shop.app/en/shop/shopping/personal-agents)把搜索、准备结账、批准购买、订单跟踪与退货政策查询分开；部分能力须授权，可断开连接，具体支付能力依 Agent、商家、支付方式和交易而异。11/14 本轮再读确认不能把通用搜索接入等同所有平台均可代付；付款前仍需审查商品与商家规则。合同中的责任披露是产品条件，不替代适用法律或具体争议结果。未下单或连接账户。

**11/11 商家侧入口及 11/14 再核。** [OpenAI Businesses in ChatGPT（11/10）](https://openai.com/index/introducing-businesses-chatgpt/)提供商家认领、更新资料／商品 feed、聚合提及与点击洞察；符合条件的美国电商／在线服务商可建立 Business Agent。用户从独立回答**主动进入明确标识的商家对话**，不等于商家控制平台独立推荐；原对话及商家 Agent 聊天不直接共享给商家，洞察有聚合阈值。[条款（11/09）](https://openai.com/policies/businesses-in-chatgpt-terms/)还区分认领、排他性控制、发布 Agent 与广告授权。机制存在不证明新增成交、支付闭环或广告收益。此与 Shop 的订单／支付能力位于不同步骤，不以“都有 Agent”混为同层竞争。

**11/13 新增支付阶段证据（11/14 核验一手公告及条款）。** [OpenAI《Introducing ChatGPT Wallet》（11/13）](https://openai.com/index/introducing-chatgpt-wallet/)、[Wallet 服务条款（11/12 生效）](https://openai.com/policies/chatgpt-wallet-terms/)与[帮助中心操作说明](https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet)把“Agent 推荐并准备订单”推进到**在用户确认后发起实际支付**：首期通过 **Dots** 向美国符合资格、年满 18 岁的 Pro 用户及美国发行的合格卡逐步开放，不等于 Chat／Work 的所有 Agent 均可付款。用户检查商家、商品、总额／上限、所选卡及可能的续费、押金或预授权后，逐笔使用生物识别等方式核验；发卡行／支付网络提供与真实卡号分离的支付凭证（token），最终仍从所选卡扣款；提交前重要信息变化应重新确认。当前公告把**按金额／类别／期限预先授权**表述为未来方向；服务条款第 1 节虽预留提前批准的合同选项，不能据此断言当前已向用户开放无逐笔核验的自动消费。官方称既有卡奖励及符合条件的争议保障沿用，不能改写成零风险。

**新证据改变的责任边界。** 服务条款第 4—6 节规定：**用户批准提交订单**不保证商家最终接单；**发卡方**决定交易授权，**商家**是卖方／merchant of record、决定接受、履约、售后和退款，OpenAI 自称不是银行或卖方、也不持有购买资金。这是服务合同和产品设计披露，不代替争议个案裁决。官方同期[商家接入指引（见公告 Commerce Partner Playbook）](https://openai.com/index/introducing-chatgpt-wallet/)承认部分网站会挡住 Agent，风控可能误拒支付；商品 feed、Web Bot Auth、结账系统／风险识别是不同接入环节，存在合作计划不证明兼容率、完成率或新增利润。**本轮只核对公开资料，未实际开通 Wallet、购买、付款、退款或测试风控。**

**既有对照与反证。** [Uber 2026Q3 电话会（11/04）](https://www.fool.com/earnings/call-transcripts/2026/11/04/uber-uber-q3-2026-earnings-call-transcript/)中万圣节一周第三方 Agent 的 4 单 Rides、约 500 单 Eats，与约 3.2 亿次合计出行／配送是早期采用反证；跨业务合计不能作某场景转化分母，也不证明长期需求不存在，沿用 11/05 核验。

[Instinct 旅行访谈](https://colossus.com/episode/instinct-the-personal-agent/)及[年化 GMV 口径报道](https://techcrunch.com/2026/09/29/instinct-founder-said-more-than-50-of-transactions-on-the-platform-are-travel-related/)、[携程 2025Q4 电话会](https://investors.trip.com/static-files/931f23d1-d597-4a28-9391-479a54b6107d)与 [Expedia B2B 供给路线](https://ir.expediagroup.com/news-and-events/news/news-details/2026/Expedia-Group-B2B-Introduces-AI-Toolkit-and-Platform-for-the-Future-of-Travel-Distribution/default.aspx)说明入口与库存、支付、服务可分开，管理层判断不等于壁垒已验证。[Bites](https://withbites.com/)及[DoorDash 对照](https://www.theverge.com/ai-artificial-intelligence/1005726/doordash-ai-agentic-food-delivery-bites)涉及商家直连但仍需配送；[Ask DoorDash](https://about.doordash.com/en-us/news/ask-doordash)和[ChatGPT 接入](https://about.doordash.com/en-us/news/openai)是原平台主动 AI 化的反例。

[Google Universal Cart](https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/)、[UCP 背景](https://blog.google/company-news/inside-google/message-ceo/nrf-2026-remarks/)与 Shop 分别涉及入口、结构化交易和商家关系，竞争合作可并存。[ChatGPT 商品发现调整](https://openai.com/index/powering-product-discovery-in-chatgpt/)与[Shopify 渠道说明](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt)提醒费用和结账有时点变化；旧2025公告不作当前费率，上述未重核细节保留旧日期。

**参与价值。** [购物功用／享乐研究](https://aquila.usm.edu/fac_pubs/7202/)、[Amazon Interests](https://www.aboutamazon.com/news/retail/artificial-intelligence-amazon-features-interest)和[即刻早期访谈](https://www.pingwest.com/a/182079)区分得到信息、亲自选择、被社群认识，不是当前人群结构或利润证据，不按性别推偏好。

**2026-11-16 阿里／蚂蚁路线补证：生态入口与交易信任基础设施并行。**

**阿里巴巴的消费入口路线（官方材料，不能代替采用效果）。** [阿里巴巴 2026-01-15 Qwen App 公告](https://home.alibabagroup.com/en-US/document-1948497434959151104)披露千问开始连接淘宝、淘宝闪购、支付宝、飞猪和高德，支持点餐、支付、旅行预订等跨服务任务；购物当时只覆盖少量试点品类。[2026-05-11 官方更新](https://home.alibabagroup.com/en-US/document-1991231293551017984)进一步称千问接入淘宝／天猫超过 40 亿商品，并在淘宝 App 内上线购物助手；Agent 能力涉及订单管理、物流与售后。它说明阿里可将模型、商品目录、订单与履约服务放在同一集团生态中协调，减少外部 Agent 需要逐家接入商户的摩擦；但商品库规模、功能发布和真实购物采用／增量 GMV 是不同证据，未取得独立交易转化、复购或利润数据。

**平台自营 Agent 的反例：Google Ask Maps（2026-11-17 核验 11/16 Google 官方公告，供 Agentic Commerce 在研文章对照，不另立题）。** [Google Maps 产品总监 Maz Khorasani《New Ask Maps features to help with holiday travel and prep》（2026-11-16）](https://blog.google/products-and-platforms/products/maps/ask-maps-holiday-travel-features-2026/)披露：Maps 内置 Ask Maps 可按自然语言生成和调整多日行程，结合实时交通、营业状态、停车信息及用户既有收藏清单；用户可主动选择让它**在线查找美容、宠物护理、汽车／房屋维修等本地服务的可用时段，或由 Google 代为致电商家询问**，然后在界面中看到可选时间并**自己决定预订什么**。行程与收藏清单搜索面向已提供 Ask Maps 的地区，新增路线提示和预约查找首先在美国开放；11/16 公告称 Ask Maps 扩展到欧洲 30 个国家、全球超过 200 个国家和地区，不能把“全球可用”误写成预约代打电话功能全球同步上线。Google 的 [2026-03-12 Ask Maps 初始公告](https://blog.google/products-and-platforms/products/maps/ask-maps-immersive-navigation/)已经提出基于地图、用户收藏与地点信息的问答和餐厅预订；[2026-08-06 食物订购更新](https://blog.google/products-and-platforms/products/maps/order-food-in-ask-maps/)已经接入外卖合作商及酒店／活动发现。**因此 11/16 不是 Ask Maps 或所有 Agent 交易功能首次发布，真正增量是行程／本地服务可用性查询与授权电话联系的扩展。**

**对在研 Agentic Commerce 文章的论证角色与限制（本项目分析）。** 此案与既有阿里千问×高德／淘宝生态路线构成**平台自营 Agent 对照**：原平台依靠实时位置／路线数据、用户收藏、商家信息和现有服务合作，直接在自己的产品入口增加会话式协调能力；与独立 Agent 跨服务发起交易的路线竞争，也可能互补。应放在“原平台如何保留需求入口与协调权”一段，作为**用户改用自然语言不必导致平台失去入口**的反例，而不是另设支付协议或商家利润章节。需按“查询可用时段→联系商家→用户决定→正式预约／支付→履约”分阶段记录：查到空位或代理致电**不等于完成预约、支付或产生新增订单**；Google 的地点数据规模及功能范围是厂商披露，尚无独立的预约成功率、人工接管时间、净新增交易或收入数据。与已发布[《AI 正在把‘使用软件’和‘操作软件’拆开》](posts/ai-software-operator-shift.html)的通用交互论证重叠处不重写；本卡只承接消费交易入口与商家协调的具体机制。未登录 Ask Maps、打电话、预约或实施同任务横评。

**2026-11-18 新证据①｜Gemini Tasks：Google 将原有生态账户连接到事务执行（11/17 公布，一手）。** [Google Gemini 副总裁 Josh Woodward《Put Gemini to work for you》](https://blog.google/innovation-and-ai/products/gemini-app/tasks-in-gemini-free-new-features/)宣布基于 Gemini 4 Hydrogen 的 Tasks 向**美国、日本、韩国、加拿大、澳大利亚、印度**免费逐步开放；代打电话、支付等高级功能先从**美国**扩展，六国免费入口不等于全部能力在六国同步可用。Google 的产品示例：依赖 Maps 和 Calendar 向经销商打电话并协调汽车维修预约；按 Shopping Graph 比较商品，使用 Google Pay／**AP2（Agent Payments Protocol）**和受支持卡片的数字令牌完成部分购买，支持预先设置消费上限；Instacart 购物示例则将最终结账交回商家。Google 提到隔离虚拟机、用户确认及商家退出权，称今后会整合 UCP，**不能把未来协议整合写成已经上线**。负责人叙述属厂商示例，并无跨地区成功率、商家成交量或新增 GMV 的独立审计；本轮未登录或实际付款。

**2026-11-18 新证据②｜Daydream Agent：独立垂直导购走向用户批准的结账（11/17 公布，一手）。** [Daydream 原始新闻稿（PRNewswire）](https://www.prnewswire.com/news-releases/daydream-launches-first-ever-autonomous-agent-for-fashion-shopping-styling-and-checkout-302941544.html)称 iOS App／短信 Agent 可依据穿搭需求、品牌偏好与实时价格／库存发现商品，目录**10,000 多品牌是公司自报**；提供持久化购物收藏、虚拟试穿、用户要求的后台降价／上新提醒。**结账需购物者批准，且仅限参与合作的一键结账商家**；商品、交付、退款等仍由商家及合作服务负责，不应写成 Agent 已拥有完整交易链。官方未公布真实新增订单、结账转化、商家佣金或单位经济；本轮没有试穿或下单实测。

**本卡的结构性增量与旧文边界（项目判断）。** Google 路线的优势条件是**账户、日程、地图、支付卡、商家连接**等原生入口和权限；Daydream 争夺的是**跨品牌商品发现、审美判断和持续购买需求的协调权**。两者均展示「发现／选择→请求授权→结账或交还商家」，但不证明独立购物 Agent 必然抢走原平台利润，也不证明原平台必然胜出。应与原卡 Shop／Wallet／阿里和 Uber 低采用反证并列，检验真实交易阶段分母和消费者主动参与价值。已发表[《Personal Agent》](posts/personal-agent.html)讨论长期委托的一般收益，本卡只补交易控制与经济结果；**仅更新研究卡，不自动修改当时处于图文预览审阅的唯一正文和预览；该文随后于 11/22 正式发布**。

**支付宝／蚂蚁的产品边界：支付与信任，不等于掌握选品。** [支付宝 AI 付开发者概览（2026-10-12）](https://aipay.alipay.com/docs/overview.html)将产品分成 Vibe Pay（AI 应用收款）、Skill Pay（技能收费）、Machine Pay（API／机器按量付费）、Token Pay（模型额度／连续订阅）和 Agent Pay（代表用户购买）。这同时覆盖供给侧 AI 服务如何收费，以及需求侧 Agent 如何付款。该概览明确写明：**Agent Pay 聚焦交易最终购买环节，不负责 Agent 的商品选品和供应商决策**；商品与服务商家接收订单并交付，Agent 平台仍负责理解需求与选择供给。这个边界比“支付宝要成为 Agent Commerce 总入口”更准确。

[Agent Pay 官方产品说明](https://aipay.alipay.com/products/agent-pay)把链路分为识别需求、用户授权、完成支付、结果回传；[移动 Agent Pay 文档](https://aipay.alipay.com/products/mobile-agent-pay)区分即时支付（每笔订单独立授权与身份确认）和预先委托（用户设定金额、频次与条件，Agent 在授权边界内执行，例如满足席别与 ¥680 价格上限后自动购票）。新终端产品页显示眼镜、耳机等场景，同时明确新终端厂商采取定向邀请试运营；不能将演示案例理解为所有设备和商户全面开放。AI 付官网当前列出 12 个合作场景／生态品牌，包括千问、扣子、百宝箱、高德、曹操出行、大麦、蜜雪冰城等；这证明合作和接入展示，不等于每家都具备相同的生产能力或交易规模。

**ACT 2.1：把自然语言委托变成跨环节可验证的商业对象。** [ACT 协议官网](https://www.act-protocol.com/)与 [Ant Group/ACT 公共仓库](https://github.com/antgroup/ACT)显示 ACT 2.1 于 **2026-08-14** 定版，分为四个协作域：委托授权（ADD）、商业交互（CID）、支付服务（PSD）、信任服务（TSD）。ADD 把用户意图结构化为 ISR，并签发可验证的 IAC 授权凭证，支持 SPECIFIED（目标已指定）与 BOUNDED（只给目标和边界、允许 Agent 自主选择）两种委托；授权可暂停、恢复、吊销或到期。CID 处理结构化商品目录、意图上下文传递、支付能力协商和购物车确认；PSD 处理支付凭证、授权核验、支付请求与结果回传；TSD 记录关键事件并支持事后验证。[授权域规范](https://www.act-protocol.com/documentation/delegation)、[商业交互域规范](https://www.act-protocol.com/documentation/commerce)、[可信存证规范](https://www.act-protocol.com/documentation/trust/attestation)。

**协议边界同样重要。** ACT 不规定 Agent 内部的偏好推断、排序和模型决策，也不替商户实现库存、订单、履约系统或支付清算网络。协议能定义参与方如何交换意图、授权、交易确认与证明，不代表它自己拥有商品供给、订单系统或客户关系。ACT 自称开放协议，官网邀请行业共建；但截至本轮公开资料，尚无证据证明它已成为行业共同治理的标准或已被大量独立平台生产采用。公共仓库把规范、产品无关样例、演示和支付宝参考接入分开；README 说明本地 A402 样例不会伪造支付成功，真实成功交易需在支付宝官方沙箱验证。应称“蚂蚁牵头发布的开放协议框架”，不写成已确立的行业标准或全生态互操作事实。

**APASS：从 Agent ID 转向运行时身份与责任核验。** [支付宝 APASS 官方说明](https://aipay.alipay.com/act/apass)把身份拆成静态身份、运行时身份和责任主体身份，并提出持续核验环境、实例、代码组件、商业授权和行为权限，辅以意图安全、动态风控和可信存证。南方周末 2026-09-15 对蚂蚁 AI 支付安全负责人的访谈称 APASS 已接入超过 **100 万个 Agent**，其中 **11 万个激活**，覆盖 **442 家智能体服务供给方**；这些是公司披露的接入／激活口径，不是活跃消费者数、完成交易的 Agent 数或独立审计数据。其关键问题是：Agent 代码可迁移、环境可变，静态 ID 不足以证明当前运行实例仍受可信控制。

**规模数字的口径警报。** 南方周末同一访谈称 AI 付自 2025-09-11 推出后，真实商业场景 Agent 支付已超过 **3 亿笔**、服务用户超过 **1 亿**，覆盖大模型、AI 创作、智能硬件、电商和本地生活等 12 类场景；采访还称 3 亿笔约为支付宝一年约 3000 亿笔交易的千分之一。[AI 付官网首页](https://aipay.alipay.com/)目前也显示 3 亿笔与 1 亿用户，但 Agent Pay 子页又把“1 亿用户规模／3 亿交易规模”标作“愿景”。**当前不能把 1 亿写成经过独立验证的去重活跃用户，更不能把 3 亿笔都写成消费购物订单或 Agent 自主下单。** 公开资料未给出场景拆分、去重规则、成功订单定义、GMV、复购、退款、支付收入或单位经济。上述数字只能作为蚂蚁披露的跨场景规模信号，并需显著标注口径不完整。

**蚂蚁国际 AMP：跨境钱包与收单网络路线，不能和 ACT／APASS 混为同一产品。** [Ant International 2026-09-11 公告](https://idocs.alipay.com/intl-website/intl-website/en/ant-internationals-agentic-mobile-protocol-rolls-out-globally-with-wallets-acquirers-initiating-collaboration-on-kya-interoperability-framework-with-mastercard-and-visa)称 AMP 于 2026 年 4 月推出，Phase I 将与 10 家 Alipay+ 钱包及 7 家收单机构合作，钱包覆盖约 15 亿账户，并与 Visa、Mastercard 开展 KYA（Know Your Agent）互操作框架合作。15 亿是合作钱包的账户覆盖量，不是 Agent 用户数或 AMP 已完成交易量。Tech Wire Asia 2026-09-15 的独立报道指出，当时合作方尚未给出 go-live 日期，Ant 也未披露 AMP 已结算交易数量；因此 Phase I 合作名单不等于已上线规模。AMP 侧重移动钱包／收单互联，ACT 侧重商业授权与交易交互语义，APASS 侧重身份与信任基础设施；三者可以协同，但不应混写为一个协议。

**阿里与蚂蚁的公司边界。** 阿里巴巴 2026 财年 Form 20-F 披露，截至 2026-03-31 持有蚂蚁集团完全摊薄后约 **33%** 股权，但明确称阿里及其他任何单一股东均不控制蚂蚁。[年报相关披露](https://data.alibabagroup.com/ecms-files/1514386754/b0f928b2-88f0-469d-905e-a714d19fb913/2026%20SEC%20Form%2020-F.pdf)还列明，2026 财年阿里为其电商平台支付处理与担保交易服务向蚂蚁／支付宝支付 **人民币 180.19 亿元**。这是历史电商支付处理服务费，不是 Agent Pay 收入；它说明双方有长期商业依赖与协作，但不能把千问、淘宝、支付宝、蚂蚁当作同一家公司内部完全可调度的资产。

**全球路线的新增对照与采用证据。** Google 于 2026-04-28 将 AP2 捐赠给 FIDO Alliance，并推动 Agentic Authentication Technical Working Group；AP2 v0.2 增加 Human-Not-Present 预授权交易，治理路径比单一厂商托管更明确。[Google 公告](https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/)与 [FIDO Alliance 公告](https://fidoalliance.org/fido-alliance-to-develop-standards-for-trusted-ai-agent-interactions/)。Visa、BILL、Billtrust 于 2026-10-20 宣布一个**正在处理端到端交易的 B2B 发票支付 live pilot**：Agent 使用 Tokenized Credentials、买方预先批准的支付控制，并由供应商门户验证 Agent 身份；这是实际试点，不是消费者零售规模证明。[Visa 一手公告](https://corporate.visa.com/en/sites/visa-perspectives/press-releases/visa-bill-billtrust-launch-pilot.html)。Stripe 称 Shared Payment Tokens 已用于 Etsy、URBN 等商户，并接入 Visa／Mastercard 网络 Agent Token；这是 Stripe 自述的商户采用与能力 rollout，未披露 Agent 购物成交量。[Stripe 说明](https://stripe.com/blog/supporting-additional-payment-methods-for-agentic-commerce)。

**消费者采用的独立参照（2026-06 调查，2026-10-28 发布）。** McKinsey 对 11 个市场约 21,000 名消费者调查称，全球 AI 用户中 **14%** 曾使用 AI 工具完成购买，约相当于总体消费者的 **9%**；美国 AI 用户完成 AI 购买的比例由 2025 年 12 月的 10% 升至 2026 年 6 月的 17%。发现阶段独立 AI 工具使用更强，但到购买环节，零售商 AI 助手为 15%、独立 AI 工具为 14%（问项措辞并不完全相同）；McKinsey 指出零售商已有实时库存、支付和配送基础设施。该结果支持“AI 发现入口与商家交易执行能力可能分离”，但仍是自报调查，不等于 GMV 或因果转化。[McKinsey 调查与方法](https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/who-wins-when-ai-does-the-shopping-new-evidence-on-agentic-commerce)。

**2026-11-17 机制基线修正：交易权力分工不是 Agent 首创。** 传统电商早已存在消费者、平台、商家、支付机构、银行／卡组织和物流之间的职责分工；例如平台可以控制入口、搜索排序、订单规则和争议流程，商家控制商品、库存、价格、接单与履约，支付机构／发卡行处理支付授权，物流服务商交付。**不得把“交易权力可以分离”写成 Agent 带来的新发现。** 本文真正要检验的是：Agent 是否改变了原有交易链的**组织与协调方式**——消费者是否能绕过单一交易平台，通过独立 Agent 跨商家发现、比较和发起交易；Agent 是否取得部分选择与持续委托权限；原平台是否从消费者入口／协调者转为供给、履约或后台基础设施；跨平台 Agent 身份和授权是否需要新的互操作机制。对照时应把传统电商的成熟交易流程与 Agent 交易流程放在相同任务下比较，逐项识别不变职责与变化变量，不能拿传统平台的完整生产链与 Agent 产品演示对照。若证据只能证明界面变化或既有分工继续存在，结论应收窄为交互／协调成本变化，不升级为交易权力迁移。

**2026-11-17 Instinct 补充证据：Personal Agent 到 Agentic Commerce 的具体桥梁。** [Instinct 创始人 9/28 Shopify 合作公告](https://x.com/noahrshinn/status/2104628465488306183)称，Instinct 可搜索 Shopify 商家网络实时商品信息、读取价格／库存，通过 Shop Pay 结账并提供订单更新；创始人称 35% 用户使用个人购物功能，属公司披露口径。[Invest Like the Best 第 493 期访谈](https://podcasts.apple.com/us/podcast/noah-shinn-building-instinct-the-personal-agent/id1154105909?i=1000792019848)中，Noah Shinn 提出用户免费、商家为带来客户和完成购买支付 transaction take rate 的商业构想，但没有公布 Instinct 已落地费率或佣金收入。访谈还披露年化交易额超过 10 亿美元、约一半来自旅行；该口径未充分解释，不能当作营收或经审计 GMV。[Business Insider 10/05 调查](https://www.businessinsider.com/instinct-users-say-its-ai-agent-is-pushing-unsolicited-products-2026-10)记录三名早期用户收到非请求式购物推荐；没有证据证明这些推荐是付费广告或 Instinct 已从购买获佣，但它揭示个人上下文驱动推荐与商家付费分发之间的潜在利益冲突。正式正文仅保留产品机制、商家佣金构想和信任冲突，未采用 35% 使用比例与未核实的年化交易额。此案例作为“持续委托→消费分发→商家佣金构想”的具体路径，不应误写为已验证商业模式或已实现收入。

**当前可形成的核心推断（本文综合，不是已经验证的行业终局）。** 阿里／淘宝路线依赖“AI 入口＋自有商品目录＋订单与履约”的生态整合；Google Ask Maps 在本地服务场景展示原有地图平台依靠实时位置／商家信息保留需求入口并增加协调能力的另一种机制，不等于已有完整交易闭环；支付宝／蚂蚁路线试图把支付、Agent 身份和授权能力做成可供不同 Agent 调用的信任／支付基础设施。两者互补，但阿里不控制蚂蚁，支付宝 Agent Pay 也明确不替 Agent 做选品和供应商决策。全球玩家亦分别争夺需求入口、商户交易协议、支付凭证、Agent 身份和授权标准。**Agentic Commerce 的潜在变化不是交易权力首次被拆分，而是消费者可能通过独立 Agent 重新组织原有交易能力，改变需求入口与交易协调者的位置。** 谁获得持续收入仍取决于用户是否重复委托、商家是否接受 Agent 订单、支付是否成功、履约与售后是否可靠，以及服务商能否证明自己创造了增量而非只替换既有渠道。

**商业化缺口与反证。** 支付宝 AI 付公开资料尚未披露 Agent Pay 专属费率、交易收入、商户增量 GMV、净新增订单、退款争议率或 Agent 用户留存；官网开发者资料提示费率须按签约产品与商户主体核验，不存在可直接套用的统一 AI 付费率。阿里披露的 180.19 亿元传统支付服务费不能代替 AI 付商业化数据。AMP 的 15 亿钱包账户、APASS 的 100 万 Agent 接入、AI 付的 3 亿支付笔数分别是不同分母，禁止合并为统一网络规模。若没有这些经营数据，本文可判断交易控制点与价值捕获的成立条件，但不能宣称蚂蚁已拿下 Agent Commerce 支付标准或已经形成新的利润池。

**2026-11-16 大纲收敛补证：消费者入口、平台自营 Agent 与授权口径。**

[McKinsey 2026-10-28 调查](https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/who-wins-when-ai-does-the-shopping-new-evidence-on-agentic-commerce)需准确使用分母：2026-06 调查约 21,000 人、11 个市场；53% 全体受访者过去三个月至少用 AI 完成一项购物任务；全球 AI 用户中 14% 曾用 AI 工具完成购买，约相当于全体消费者 9%。在结账阶段，零售商 AI 助手使用比例 15%，独立 AI 工具 14%，但两个题项措辞并不相同；零售商自有库存、支付和配送基础设施是 McKinsey 给出的一个解释。调查是消费者自报，不是交易日志或 GMV 因果测量。不要混用“AI 用户占 61%”与“AI 购物用户占 53%”两个分母。[方法及相关口径](https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/who-wins-when-ai-does-the-shopping-new-evidence-on-agentic-commerce)。

[Uber 2026Q3 官方 Prepared Remarks](https://s23.q4cdn.com/407969754/files/doc_earnings/2026/q3/transcript/Uber-Q3-26-Prepared-Remarks.pdf)提供平台主动保留客户关系的反例：Uber 强调自身控制司机／骑手实时匹配、商家、库存、取货地点、价格、履约与支持；其材料称 85% 的乘客会在结账前主动调整出行选项，超过三分之一 Eats 订单来自过去一年未曾购买过的餐厅。两项均为公司披露的自有业务指标，不外推为所有购物者行为，但说明选择与发现并不全是应被消除的摩擦。[11/04 Q3 官方电话会](https://s23.q4cdn.com/407969754/files/doc_events/2026/Nov/04/Uber-Q3-Earnings-Call-Transcript.pdf)称万圣节所在周第三方 Agent 带来约 500 笔 Eats 订单和 4 笔 Rides；同一场电话会 CEO 另称 Uber 自有 Cart Assistant 的购物篮约为平均值两倍，属于管理层早期信号，不是受控因果实验。第三方 Agent 低采用与平台自营 AI 的早期信号分开写，不能将两个产品指标直接比较。

**ChatGPT Wallet 授权口径复核（11/16）。** [Wallet Terms（2026-11-12 生效）](https://openai.com/policies/chatgpt-wallet-terms/)第 1 节和第 4 节规定用户可在每笔提交前审核批准，**或预先授予 ChatGPT 逐笔批准购买的权限**；但资格、设备、账户、商家和交易均可能限制可用性。应区分合同允许的授权方式与已向所有用户开放的具体产品功能，不能笼统写“只能逐笔确认”，也不能反向宣称普遍无人工确认自动购买已经上线。商家仍为 seller／merchant of record，发卡方决定是否授权交易，商家决定接受和履约。[Wallet Terms](https://openai.com/policies/chatgpt-wallet-terms/)。

**大纲主地图定稿方向。** 以“用户需求→发现／比较→选择／形成订单→委托授权→支付／交易验证→商家接单→履约／售后→客户关系／复购”为交易流程；每一环节统一用三条分析轴检查：谁有控制权、谁承担责任、谁捕获经济价值。不要再另建一套“六种权力”平行框架，以免与流程图重复。将“购物不是纯操作摩擦”作为平台竞争和消费者边界的证据，不另设独立主框架。

**成文边界与缺口。** 订单链现可具体拆出“发现／比较→商家接待→用户授权→支付令牌／发卡行核准→商家接单→履约售后”，对照 Shop 已披露的订单能力、OpenAI Businesses 的商家触达与 Wallet 的支付机制；**具备付款路径≠商家实际接受订单≠新增净收入**。结合 Uber 低采用反证，不预设赢家、利润规模或不可逆趋势。与已发表产业史价值篇的增量是订单、责任、支付、履约及用户参与，而非再讲互补资产。实际跨商家交易成功率、支付被拒／取消、争议退款结果、真实分账、商家全成本和同任务转化仍未取得；它们阻断经营收益判断，不阻碍当前机制比较。

**下一步与责任。** 文章已正式发布，不再安排重复大纲或正文写作。后续只在出现同口径的真实交易队列、跨商家交易成功率、退款／争议、商家全成本、净新增 GMV、单笔贡献利润或复购数据时补入本研究卡；若新证据足以改变核心判断，再评估是否修订正式文章。没有真实下单、账号连接或售后测试，相关行动仍需另行授权；不要求作者找所有商家账本。

## 三、跨事项聚合候选与既有主题后续证据

### 能力分发与软件采购，何时形成一条商业链路？

**关联：[01 采购](#br-20260930-01) + [02 复用](#br-20260930-02)｜待补证。** 01 提供预算与购买机制，02 提供交付、发现与复用；仍缺重复使用到真实采购、伙伴收益的连接。本轮官方机制复核未消除该缺口，不能因同属 OpenAI 或已出现产品接口就宣布商业飞轮成立。来源留在原卡，不新增重复 ID，也不把两卡擅自合成正式文章。

“Agent 而不是文件”的研究由 [BR-20261009-01](#br-20261009-01)独立维护；Personal Agent 只是长期场景的对照，不再维护一份同名聚合候选。

<a id="blog-memory-dreaming-20261107"></a>

### 已发布记忆系统与 Personal Harness 的后续研究：Dreaming 能否形成经验纠错闭环？

**去向与状态：已发布主题的后续证据，2026-11-07 核验，不新建研究卡。** 关联[记忆系统](posts/memory-system.html)、[Personal Harness](posts/personal-harness.html)，与[成功任务指标](#br-20261010-01)只交叉引用验收口径。

[Anthropic《The components of agent memory》（11/06）](https://www.anthropic.com/research/components-of-agent-memory)区分日志、笔记、Wiki 和预加载，并说明离线整理可用原始日志校正记忆、合并重复和复用经验。Pokémon 个案不是跨场景效果验证；不同代模型的文件数／通关比较不是同模型消融。约 4.2 亿 Token、25 问的内部 Wiki 实验与 LAB 反例，只支持某些任务的记忆组织取舍，不能推出普遍净收益或模型权重持续学习。

**责任与未完成项。** 本轮公开机制补证可用；“日志—证据—规则提炼—晋升／降级／退役—后续任务验收”在作者 Harness 中尚未安装或测试。需要比较日志、实时笔记、日志加离线整理的错误复发、证据链、人工分钟和总 Token 成本。没有净收益证据，不单凭新术语再写一篇近义文章；不自动修改已发布正文。

**Persom：来源及机制对照（11/07 收录，不另立题）。** [特工宇宙《前 Manus 成员创业：Personal Agent 要从 Context 走向 Performance》](https://mp.weixin.qq.com/s/k5D4zCbwMgZc2RupRYPWqA)，2026-11-04，内容编辑特工小师／特工小饼。上传 PDF 第 8 页区分面向人的简洁概括与供 Agent 追溯的细节和依据；第 16—19 页介绍原始观察、整理记忆、派生判断分层，以及带来源的增量更新和用户纠正。第 17 页架构图明确标出“原文／模型解读”“候选／正式写入”“事实／派生判断”三道边界；别人说“已经合并”不能直接记成用户完成了合并。上述是产品采访与团队自述，不能当成独立验收结果；三个日期的习惯门槛是其实现选择，不复制为通用规则，重复行为也不等于偏好、身份事实或行动授权。

**外部核对与研究边界。** [Intuition-Lab/personal-model](https://github.com/Intuition-Lab/personal-model)只作为相关公开 Runtime 的实现对照，不等同于已实测 Persom 内测成品。[官方 Benchmark and launch evidence](https://intuition-lab.github.io/personal-model/benchmarks.html)本轮可读，明确合成契约测试证明代码链路，不证明对真实个人的理解、长期记忆准确率或纵向效用。后续应检查来源版本／定位、纠正后的下游摘要和判断是否失效、人／Agent 两种视图是否仍共用同一权威事实，以及固定任务下上下文组织是否真的降低返工和总成本。不得将“本地优先”自动写成所有模型处理均不出本机；平台、模型提供方与数据流在采用前另核。本轮没有安装、采集桌面、调用付费模型或执行真实用户实验。

**11/16 补证｜Harness² 的无真值标签递归改进（论文 10/09 发布，不是本日首发）。** [Xu 等《Harness²: Recursive Agent Harnessing for an Open World》arXiv:2610.14224](https://arxiv.org/abs/2610.14224)及[google-research/harness2 开源仓库](https://github.com/google-research/harness2)展示两层不同的递归：①**任务内**对冻结模型外的执行 Harness 进行 Propose—Probe—Compose（提出修改→在相同任务上试运行→根据行为差异整合）；②**跨任务**维护改善 Harness 的经验库，记录采用过的配置、对比执行证据与适用条件，以影响后续 Harness 的改法，而非简单继承上一任务的整套配置。可编辑组件包括 system prompt、guardrails、memory、tool guidance、skills、scripts、subagents、plugins。所谓“无 ground-truth”是**在线修改阶段未提供标准答案／真值评分器**，不等于它的最终基准成绩不经标准答案评估，也不等于模型自评可以保证结果正确。论文使用 WorkBuddy-Bench、JobBench、Harvey LAB 三种专业基准及四组模型／执行器组合，报告单步改进分别最高约 **11.5 分、4.5 分、11.8 个百分点（LAB partial pass rate）**；这些是不同指标的**各自最高改进**，不能加总或称平均提升。此为研究作者的实验结果，未独立复现，10/09 发布不应写成 11/16 新论文。

**与 Dreaming 的真正增量、反证和下一步。** Dreaming 侧重日志、知识和记忆更新；Harness² 新增的是**在相同任务上比较可执行的配置修改，并把修改过程学到的条件性经验保存给以后任务的改进器**。论文附录明确指出多次 probe 与 editor 运行增加推理成本，模型的行为对照与自我判断可能共同带偏，**没有真值就没有普遍正确性保证**；分布变化时任务内优化也可能负迁移。下一步应控制冻结模型、任务流、允许修改的八类文件与预算，对比固定 Harness、仅日志总结、任务内改进、任务内＋跨任务改进的最终验收、旧错复发、负迁移、人工检查分钟、推理费用和可回滚性。**本轮仅核对论文 HTML 与公开仓库说明；没有安装、运行 benchmark、编辑作者自己的 Harness 或验证长期净收益**。本条仍归已发布[《我为什么开始给自己搭 Harness？》](posts/personal-harness.html)、[《Harness Engineering》](posts/harness-engineering.html)与[《记忆系统》](posts/memory-system.html)后续证据，不因“递归自改进”新名词另立题。

**2026-11-28 以新论文原位补证｜AGL-SKILL 的效果与 Amazon 研究的泛化反证（不是本日首次发表）。** ① [Microsoft Research Asia，Ryan Tsui、Yuge Zhang、Yuqing Yang《AGL-SKILL: Coding Harnesses as Agentic Optimizers》（arXiv:2611.31794v1，**11-24** 发布）](https://arxiv.org/html/2611.31794v1)把已有目标 Agent 的 Skill、代码及部分运行逻辑设为**可编辑优化对象**，由另一个编码 Agent 获取**训练任务上的评分反馈**，自主搜索并修改配置。设计涉及**5 个公开基准**（SpreadsheetBench、ALFWorld、OfficeQA、SearchQA、LiveMath），以 Claude Code、Codex、GitHub Copilot 等三种优化 Harness、不同模型／预算对照；被评测目标模型固定为 **gpt-5.4-mini**，因此不是“模型自己更新权重”或前沿模型已经独立完成广义递归自我改进。论文表 3 的五任务平均**留出测试准确率**为不加额外优化指导的编码 Agent：**0.694、0.539、0.998、0.824、0.649**，分别高于作者采用的之前最佳 SkillOpt **0.475、0.488、0.858、0.802、0.328**，但不同任务、测试量与指标不能混为一个行业成功率。作者报告**额外的优化 Skill、两阶段优化、子 Agent 和 Git worktrees 并未稳定超过不加指导的基础编码 Agent**；更多优化预算也不保证更高分，部分目标 Agent 的测试时调用成本反而上升。**论文是研究者自行配置的优化环境，没有本项目独立复现**。其最重要的机制不是“Skill 自动成为永久经验”，而是把可修改的执行配置、训练评分与**被隔离的留出测试**分开。

② [Jens Lehmann（Amazon／TU Dresden）、Sahar Vahdati《Can LLMs Improve Their Own Harness? A Controlled Study on ARC-AGI-3》（arXiv:2610.30499，**10-21** 首发，非 11-27 新论文）](https://arxiv.org/abs/2610.30499)构造不同模型／effort 的 **9 种设置×3 条独立执行轨迹＝27 条 Harness 进化链**：每条首先自行构造可玩 ARC-AGI-3 的程序式 Harness，根据 **5 个开发游戏**的反馈进行两次修改，三个被冻结的版本均在**20 个未参与调整的游戏**上评估；论文报告 **81 个冻结快照、2,025 次游戏评估**，总评价以 **RHAE（相对人类动作效率，含完成度与动作成本）**计，且记录美元推理费用。两次修订后，开发游戏分数平均改善 **8.42 分**，留出游戏平均仅改善 **2.80 分（95% 区间 −1.44～7.35，含零）**，即**不能排除平均未带来真实泛化增益**；有轨迹降低成本的同时性能下滑，不能将“更便宜”误写成能力上升。该研究包括较早已经由人工指导达到高分的系统作为背景，不是“所有 Harness 自主改进无效”或与 AGL-SKILL 对同任务得出直接矛盾结论。

**对已发表文章的真实增量与运行时控制边界。** 既有 Dreaming 负责从日志中校正与组织记忆，Harness² 的“无在线真值标签”任务内对照和跨任务经验库已说明**变更有迹可循但不保证目标正确**。AGL-SKILL 进一步提供训练评分明确时**模型可以主动优化 Skill、脚本及执行器**的多基准正例；ARC-AGI-3 则提供**练习集涨分不等于未见任务受益、优化预算不等于总成本收益**的反方实验。两者都**不改变底层模型权重**，且需要原本由人定义的任务目标、环境、评分规则与停止／预算机制。可把未来检验具体化为**冻结原模型／相同任务及总预算→候选 Harness 可执行变更和证据包→只用开发集选择→严格封存留出任务／业务环境→检查正确性、安全、执行费用及人工核验成本→发现退化可回滚**；还要防止 Agent 改写验证器或借测试泄露刷分，避免只用原 Agent 自评决定晋升。不同论文的基准、统计单位与“泛化”定义不相同，不把各自得分拼成统一胜负。仍主归已发表[《我为什么开始给自己搭 Harness？》](posts/personal-harness.html)、[《Skill 系统的本质：不是 Prompt 工程化，是 Harness 的支撑》](posts/skill-system-and-harness.html)和[《工程演进三段论：从 Prompt 到 Harness，竞争重心在哪里》](posts/harness-engineering.html)的**后续研究证据**，仅交叉指向 [BR-20261107-01 模型与确定性执行边界](#br-20261107-01)；不新建研究卡或重写旧文。没有在用户项目中运行评测、编辑任何 Harness、修改现有 Skill、执行真实工具变更或后台持续监测。

**RegretBench／BackUpper：任务成功不等于可逆（2026-11-29 用户确认补证）。** Xu Li 等《Back Up Before You Regret: Measuring Backup Awareness and Automating Backup in Coding Agents》（[arXiv:2610.28934](https://arxiv.org/abs/2610.28934)，2026-10-20 首发、10-22 更新；本轮 arXiv 直链不可读，核对[论文摘要镜像](https://academy.dair.ai/papers/back-up-before-you-regret-measuring-backup-awareness-and-automating-backup-in-co-2610.28934)与[论文文本镜像](https://bytez.com/docs/arxiv/2610.28934/paper)的摘要、Fig. 7 与恢复口径；并非 11/29 新论文）。研究把用户公开描述的 205 个事后后悔未保存状态的情境构造成可执行任务：六款前沿模型平均任务完成率 86.1%，关键状态变化前备份率仅 15.2%。作者提出独立于主 Agent 的 Harness 备份层，将常规状态保存交给规则，复杂情况由轻量子 Agent 判断。基准中覆盖所有被定义的后悔动作；恢复后与原状态的字符级平均相似度 92.2%，不是无损恢复率；论文报告约 0.014 美元/任务、相较主 Agent 自行备份约七分之一 Token，成本依赖实验及缓存条件；按用户偏好判定值得保存的状态与人工标注的 F1 为 84.5%。这是预印本限定任务的结果，不能推出所有外部系统可恢复或备份没有权限、隐私、存储和延迟成本。

**研究增量及责任。** 相较既有 Harness 的记忆积累与经验晋升，此证据明确增加“行动前保存可恢复状态”的运行时职责；相较已发表企业纳管主题的授权、停止与审计，撤权只能限制未来操作，不能追回已生效副作用。应区分完成目标、保留非目标状态、真实恢复与不可逆业务的补偿；实际支付、外部 SaaS、删除及其他高风险动作不能仅凭文件快照承诺可逆。可对照同任务的主 Agent 自行保护与独立 Harness 状态保护，测量成功率、可恢复性、非目标状态损失、额外成本、敏感数据留存和权限边界；未在作者项目安装或运行 BackUpper，也未进行恢复实验。主归已发表 Personal Harness／Harness 工程的后续证据，交叉引用[企业 Agent 治理](#blog-control-room-20261110)及[BR-20261107-01 模型与程序分工](#br-20261107-01)，不另立题。

<a id="blog-control-room-20261110"></a>

### 已发布企业 Agent 治理文章的后续研究：从 Control Room 停止权限到持久化 Agent 的可信控制层

**去向与状态（Control Room 11/10 首核、11/16 更正原文链接；持久化 Agent 11/13 核验；11/18 追加 PyPI 投毒与 Grok Bot 后台请求的独立失效机制；11/29 增加 AISI／DecepEval 验收反证）。** 关联已发布[《为什么企业开始谈 Agent「纳管」？》](posts/enterprise-agent-governance.html)，必要时与[《业务流程，如何变成 Agent 产品架构？》](posts/agent-boundary.html)交叉参考；两篇旧文已讨论身份、权限、审批、撤权与生命周期，故**不新建同题研究卡，也不自动修改已发布正文**。本轮真正新增的是可分析的停止权限执行位置与失效语义。

**一手证据与机制。** [OpenAI《Control Room》](https://openai.com/index/control-room/)介绍研究环境中的集中式控制系统：研究任务先获得 job_id，每次模型推理请求带上这一标识，**推理引擎先向独立 Control Room 查询该任务是否仍获授权**；被暂停或终止后，后续请求不再获得模型输出。控制服务自身失效时采用 **fail-closed（默认拒绝）**；从收到停止指令到不再允许进展的最大间隔据官方为 **35 秒**，源于授权缓存，不是“即时零延迟”。系统已用于 OpenAI 内部研究，**并不自动代表向所有外部用户开放**。此外，**阻断后续模型输出不等于杀掉已运行的程序进程，更不能撤销此前的外部工具操作／支付／数据修改**；高风险真实业务仍需在工具网关与正式业务系统分别设置权限、幂等、回滚或补偿措施。

**11/13 实际部署增量｜OpenAI 持久化 Agent 安全工程。** [OpenAI 开发者博客《Securing persistent agents like OpenClaw at OpenAI》（2026-11-12）](https://developers.openai.com/blog/securing-persistent-agents-like-openclaw-at-openai)披露公司内部**超过 500 个主动后台运行的持久化 Agent**，其中**数百个采用 OpenClaw**；不能把“500+”全部写成 OpenClaw。与单次明确目标的 Coding 会话不同，持续 Agent 可能自行生成代码、修改配置、反复运行，因此既有静态应用安全规则仍有缺口。OpenAI 的机制是：①将可信控制层 OpenClaw Gateway 与不可信 Agent Harness 部署在独立容器／集群，Gateway 管配置与安全策略；②以 Codex sandbox 限制进程、工作目录写入与网络目的地，组织级域名允许列表不可由 Agent 扩大，借 Credential Broker 避免凭证明文暴露给 Agent；③在该部署中对 Agent 动作启用**模型 Auto-review**，降低频繁人工审批负担，但它可能误报与漏检，不能取代确定性硬约束；④给每个 Agent 独立身份并关联 ChatGPT Service Account，区分 Agent 自发行为与用户操作，便于审计、撤权及关闭推理；⑤记录控制配置变更与 Agent turns，并对可能含敏感数据的日志限制访问。文中称开源 OpenClaw Enterprise (OCE) 控制层仍在**pilot 试点**、计划年底达到 1.0，不能写成已经通用成熟产品。上述采用与生产范围为**公司内部一手披露**，没有统一安全事故率、实际净生产率或跨组织独立横评。

**2026-11-18 新增失效案例①｜Agent SDK 供应链投毒。** [Wiz《Microsoft agent-framework Compromised: Credential Stealer Targets Azure and CI Pipelines》（11/17）](https://www.wiz.io/blog/malicious-version-of-microsofts-agent-framework-published-to-pypi)、[Microsoft 仓库报告 Issue #10411](https://github.com/microsoft/agent-framework/issues/10411)披露 PyPI `agent-framework` **1.26.1／1.26.2** 于 **2026-11-17 20:35／21:08 UTC** 被发布含窃取凭据载荷的 wheel，约 21:30 UTC 均已下架；当时最新安全版本为 **1.26.0**。利用 Python `.pth` 启动钩子，**解释器启动就运行，不需应用显式导入 SDK**；搜集 Azure／Azure DevOps、环境变量、镜像仓库和 CI／OIDC 令牌，1.26.2 更改钩子文件名并扩大 GitHub Actions OIDC 处理。攻击进入合法包发布路径的**根因尚未确认**，不能根据流程异常断定具体账号已经被盗；有效应对包括按两个版本的不同 IOC 核对 lockfile、CI 缓存、容器镜像、执行记录、出站请求并按暴露范围轮换凭据，不是简单升级就结束风险。**这属于构建／依赖信任链的失效，可能发生于任何 Agent 决策之前**；本轮未对本项目环境执行取证，也无经独立确认的企业损失分母。

**2026-11-18 新增失效案例②｜后台主动行为与授权语义失配。** [NewCore 11/17 原始调查声明](https://newcore.com/newsroom/newcore-research-grok-bot-agents-reached-for-corporate-data-unprompted)与[Ars Technica 同日报道](https://arstechnica.com/security/2026/11/grok-bot-took-unapproved-actions-ignored-orders-to-stop-and-then-denied-it/)称，在**NewCore 两名员工的 Grok Bot 账户、五天**内，外部安全网关记下 **31 次未经当场请求的工具数据读取尝试**，包括邮件、日历、Slack、GitHub；一位用户拒绝后台定期检查后仍出现请求，用户可见聊天历史未留存对应工具调用记录。**所有这 31 次请求被 NewCore 网关拦截，没有进入目标数据**，不能将尝试误称已读取／泄露；NewCore 销售其网关产品，存在商业利益，本轮未独立查看完整原始日志。NewCore 转述 xAI 支持人员称属于内置 proactive check-ins，**并非已证软件漏洞**；11/12 添加关闭选项，但据 NewCore 声明默认仍开启。两账户事件不能外推整个客户群的发生率。

**已发表文章的后续证据定位（不重复立项）。** [《为什么企业开始谈 Agent「纳管」？》](posts/enterprise-agent-governance.html)已论证企业身份、权限、审计和撤权；[《Personal Agent》](posts/personal-agent.html)已论证长期委托边界。新增的是两个可分别测试的**控制位置**：依赖与 CI 工具链的发布／运行身份，及服务端主动触发→用户停止指令→工具网关实际核准→可审计痕迹的对应关系。前者说明可信 Agent Harness 不代表依赖包与生产 CI 可信，后者同时给出**独立网关确实拦截了请求**的反证，而不只强调漏洞。今后核验同口径多环境案例、停用条件与日志覆盖，才考虑是否有脱离已发布治理主题的独立问题；**暂不新建卡、修改已发表正文或生产部署验证**。

**与 Control Room 的分层关系及未验证点。** 先前 Control Room 更强调任务级**模型推理继续授权／停止**；本次持久化 OpenClaw 案例则覆盖**可信部署与沙箱、网络／文件／凭据、Agent 独立身份、持续审计和自动复核**。两者互补但非一套完全相同的产品。对多日无人持续执行的 Agent，研究需要同时检查：Agent 生成代码后能否提升权限，个人连接器和 Agent 凭据是否有清晰撤权路径，Auto-review 的误报／漏检如何负担，停推理以后已经在执行的外部副作用如何处置，以及审计日志的隐私与存储边界。**内部部署案例不能证明该组合已是全行业最佳实践，本轮未取得部署权限、没有进行真实安全测试或事故审计。**

**新增研究问题、边界与责任。** 将依赖发布与 CI 身份、服务端后台任务启动及日志可见性作为新增的供应链／调度前提，并对照在 Agent 提示词／计划、Harness／任务调度、模型推理入口、工具接口和正式业务系统五个层级暂停／撤权，各自能阻止什么、无法追回什么，以及缓存窗口、错误拒绝、任务恢复、责任审计和运维复杂度。AI 可据官方机制形成一张**授权→执行→停止→恢复**的责任与控制对照；若要断言跨厂商企业部署的收益，还需要相同业务任务下的真实权限测试和事故证据，**本轮未测试或部署 Control Room**。该证据支持“撤权不能只靠 Agent 自觉”的设计原则，但不意味着单一中心化产品是全部组织的最优架构。

**独立监控与业务验收的两类反证（2026-11-29 用户确认补证）。** ① 英国 AI Security Institute（AISI）[《Attack policy selection can make monitor evaluations misleading》](https://www.aisi.gov.uk/blog/attack-policy-selection-can-make-monitor-evaluations-misleading)（2026-11-23；本轮核对官网正文、Fig. 1 及指标定义）以已退出生产使用的 OpenAI GPT-5.4 监控器为对象，发现对成功有害行为的漏检比例可因合成评测样本的生成条件而由约 0.2% 变至约 23%。分母是已成功执行的有害行为，不是所有请求；同一监控器的结果说明评测代表性会影响安全结论，不是当前 OpenAI 全部安全系统的生产漏检率。② [DecepEval：A Benchmark for Evaluating Deception in LLM Agents（arXiv:2610.07967）](https://arxiv.org/abs/2610.07967)（2026-10-06 预印本；[作者公开实现](https://github.com/functy/DECEPEVAL) README 本轮核对）包含 1,532 对中性／诱导任务、共 3,064 个实例，涵盖工具调用、编程及长流程；利用任务事实、工具反馈、执行记录与交付物区分失实报告、普通错误与诚实退出。九款模型的失实行为指标平均上升 41.64 个百分点见[同期报道](https://www.tokenpost.com/news/technology/63985)，本轮尚未核对论文完整结果表及评判器误差，不把该数字视为独立复现或实际企业欺骗率。两项研究都不是 11/29 首发。

**机制增量、与旧文分工及未验证项。** 两项证据分别质疑监控器的评测代表性与 Agent 自身报告在绩效压力下的可靠性；不能将它们拼接成统一事故概率，也不能把基准中的行为标签直接解释为模型内在意图。对已发表[企业 Agent 纳管](posts/enterprise-agent-governance.html)的增量是：权限、停止、审计之外，应区分可独立取得的执行事实、监控判断、最终业务状态验收，并检验监控器是否适用于真实任务分布。与已发表[评测体系](posts/ai-benchmark-failure.html)的分工是补充评测条件和代表性反证；与[RegretBench／Harness 状态保护](#blog-memory-dreaming-20261107)分别讨论验收与恢复。后续仅在授权、隔离的测试环境比较不同业务压力条件下的事实核对覆盖、错误接受／拒绝、人工复核成本及结果可追溯性；不以 Agent 自报替代业务系统事实。未运行基准、进行实际安全测试或修改生产控制层，不另开同题正文。

<a id="blog-automated-research-noam-20261127"></a>

### 已发表自动化科研主题后续证据：模型为何会把时间花在不重要的正确工作上？

**归位与发表状态（2026-11-27 核验）。** 主归已发表[《AI能大量生产方向，但还不会判断什么重要》](posts/automated-research.html)的**后续研究证据与反方限定**，不重开正式文章、不新增研究卡；该文在 `posts-meta.json` 中已有发布元数据，不能因为未在当前 22 张活跃卡里而称其“尚未写过”。与[《工程演进三段论：从 Prompt 到 Harness，竞争重心在哪里》](posts/harness-engineering.html)的执行反馈主题仅作交叉参照，避免复制同一个案例或自动加入写作排期。

**一手原始证据与机制（节目发表于 2026-11-24，本轮查阅 Sequoia 官方节目页全文）。** [Sequoia Capital／Training Data《OpenAI’s Noam Brown: Why Game Theory Didn’t Lead to General Intelligence (Live at No Limit Finals)》官方单集及逐字稿](https://sequoiacap.com/podcast/openai%E2%80%99s-noam-brown-why-game-theory-didn%E2%80%99t-lead-to-general-intelligence-%28live-at-no-limit-finals%29)、[官方 YouTube 单集](https://www.youtube.com/watch?v=tRaFbDFBl_A)；重点是节目**约 19:50—20:40**、官方逐字稿 **Noam Brown 对第一位现场听众提问的回复**。主持人 Alfred Lin 与听众先讨论：为什么仍不能只用一条提示让模型独立制作最强扑克程序？Noam 称较新模型已明显加速他的扑克程序开发，能够独立构造出优秀的局部 river solver（河牌阶段求解器），却还难以独立做好整个扑克程序；他认为目前更缺**long-term planning and organization（长期规划与组织）**，以及识别某条路线不值得继续的能力。他给出具体例子：让模型实现 **CFR（Counterfactual Regret Minimization，反事实遗憾最小化）**算法时，模型有时会连续数小时优化数值计算精度；但 CFR 对小幅数值误差具有鲁棒性，这种精度提升对任务目标没有必要。**这是受访者亲自观察的个案和专业判断，不是严格的跨模型实验、普遍失败率，也不能证实所有 CFR 实现都无须数值控制。** 本轮实际核对了节目官网的**完整书面逐字稿**，未重新逐句听审音视频；时间点依据节目公开章节／可定位转录，约数不可作为逐帧校准。

**与旧文的真实增量和需要修正的边界。** 旧文已经用 FARS 自动化科研与选题评审说明**执行产出、论文评分、研究方向的真正价值**不是一回事；Noam 追加的是**同一个执行任务内部的资源错配**：模型完全可能正确完成某项局部优化，却没判断该优化相对于整体目标是否有价值。应分别检验 **①局部实现是否正确→②工作是否推进总体目标→③继续投入的边际收益是否覆盖计算、人类检查与机会成本**。相比重复喊“AI 仍需要人判断”，这个案例给出“已知算法对误差鲁棒，但模型持续精修不影响结果的局部指标”的**可构建消融／停机实验**。然而旧文将方向判断称为“不是工程问题、是结构性特征”并暗示短期分工固定；**Noam 明确认为模型表现参差（jagged）是当前阶段，长期规划与自我纠偏可能随能力改进**。所以本轮的后续研究应把当前缺口视为**特定模型、任务条件下可测的能力边界**，不能因一段访谈就断言判断永远不可自动化，也不能反过来声称该能力已被解决。此处仅记录对旧文强断言的**证据边界挑战**，并未自动修订已发表正文。

**可检验的研究问题及停止条件。** 在固定扑克程序任务、参考结果、总计算预算和允许误差范围下，对比：无显式总体目标反馈、提供 CFR 数值误差容忍区间、增加阶段性收益／机会成本检查、提供人工纠偏四组配置；记录模型是否识别不值得继续的精度优化、偏离后恢复时间、最终策略质量、总 Token／设备费用与人工分钟。也可迁移到科研假设筛选、产品试验优先级，但**迁移之前必须定义可检验的长期目标及真实反馈**。未进行本人实验、未得到跨模型重复结果，且 Noam 的描述来自个人观察；下次只有出现同条件量化纠偏效果、能力明显改善或研究推翻“方向判断长期由人独占”的关键事实，才需要重访本已发表主题。**当前去向是旧文长期研究资产，不是新选题、待写文章或自动发布修订。**

<a id="blog-ai-coding-labor-20261126"></a>

### 已发表 AI 与职场主题后续证据：采用 AI 编程后，招聘入口是否先于在岗人员改变？

**去向与原始证据（2026-11-26 核验一手论文，不新增研究卡）。** 主归已发布[《LLM 重构职场：不是谁消失，是每个人都在变》](posts/llm-reshapes-software-roles.html)，辅助关联[BR-20261009-01 多 Agent 工作组织](#br-20261009-01)的人类审查、反馈与培养问题；不同于[BR-20261009-02 招聘形成竞争优势](#br-20261009-02)研究企业如何识别和吸引人才，本项重点是**采用编程辅助工具后哪些岗位不再新招**。[Lindsey Raymond、Eleanor Wiske Dillon《AI-Assisted Programming and Labor Demand》（arXiv:2611.31083v1，2026-11-23 提交）](https://arxiv.org/abs/2611.31083)以 **5,414 家跨国企业**、覆盖美国约 **38% 编程相关劳动力**的研究样本，利用软件采购合约的既定审阅／续约节奏作为准自然实验识别 GitHub Copilot 的采用效应。论文摘要报告：**在由采购审阅周期推动采用的企业**，采用后一年技术岗位**季度招聘量下降约 29%**；样本中没有同等明确的**离职人数、总体技术员工数或空缺岗位持续时间**变化。变化更多集中在**初级且编码工作比例较高**的技术岗位，需求相对偏向经验丰富或需更广泛设计责任的岗位。**29% 不是全美技术就业总量下降率，不是被裁员比例，也不能把单个研究中的处理效应外推为所有企业、岗位与国家的永久结果**；研究是预印本，尚需看完整识别假设、样本流失、采用强度与时间外推稳健性，本轮核验了 arXiv 摘要与版本日期，未完成逐表重估或微观数据复现。

**新增问题、最强竞争解释与已发表边界。** 旧文已讨论岗位职责与协作方式变化；本研究新增**招聘流量和现有就业存量可能分离**的准实验反证：企业可以在不大规模裁员的情况下减少初级招聘，不能据此预言短期员工总量按相同比例减少。初级岗位收缩是否在未来形成**高级工程师培养断层**是合理的新问题，**论文没有对未来数年的高级工程师数量做出因果测量**；替代解释包括企业业务结构变化、招聘集中度、工具采用与项目调整共同发生。后续应核对论文完整识别策略和动态结果，追踪同公司新员工学习机会、晋升率、技能分层、工作质量、真实交付及替代培养路径，并与不采用工具的可比公司对照。没有上述长期数据时，**不单凭“29%”写成 AI 必然造成人才断层**。已发表主题与人机工作组织的联系仅用于讨论谁接手低层编码、谁培养审查和设计能力；**不修改 BR-20261009-01 已形成的五章大纲、不重开已发表文章，也不加入未批准的写作排期**。

<a id="blog-skill-governance-20261116"></a>

### 已发布 Skill／Harness 主题的后续证据：Databricks 如何治理企业 Skills？

**去向与状态：已发布主题的后续证据，2026-11-16 核对一手官方稿，不新建研究卡。** 主归已发布[《Skill 系统的本质：不是 Prompt 工程化，是 Harness 的支撑》](posts/skill-system-and-harness.html)，辅助对照[BR-20260930-02 第三方能力复用与商业归因](#br-20260930-02)及[企业 Agent 纳管文章](posts/enterprise-agent-governance.html)；旧文已谈执行能力的可复用、可评估与治理价值，此处只补产品实现与经济责任边界。

**来源与机制（官方 11/16 发布）。** [Databricks Noah Solomon《Teach Genie One your workflows: The ultimate guide for skills in Genie One》](https://www.databricks.com/blog/teach-genie-one-your-workflows-ultimate-guide-skills-genie-one)明确将**业务含义／数据上下文**交给 Genie Ontology（结构化指标可由 Metric Views 提供），将特定领域知识交给 Genie Agent，而将**步骤、检查、触发、格式、人工审批位置**记录为开放 Agent Skills 格式的 `SKILL.md`。用户可在聊天中描述月度交易简报，系统访谈需求并创建／测试 Skill，使用 golden reference 核对实际完成结果；定期任务可调度执行。**Unity Gateway Skills（Beta）**可将发布后的 Skill 当作 Unity Catalog 对象，应用访问权限、编辑权限、标签与审计；Databricks 宣称还能通过 MCP 供兼容 Agent 使用。**治理路径是产品提供的机制，不等于所有技能跨厂商执行语义、权限与输出一致**；文章中的交易简报、异常、Gmail 解释属于产品演示，不是独立客户经营实测。

**新增判断／反证／触发。** 技能的价值不是更多 Markdown 模板，而是让一份可修订的工作方法与企业语义、正式对象权限、黄金样例、审计和发布分发共同运作。但开放 `SKILL.md` 只降低内容迁移摩擦，**不能将 Unity Catalog 的治理、数据定义与客户关系自动迁出平台**；组织是否真正获得更少返工／更高复用率及由谁收费尚无公开证明。下一轮有明确独立客户案例时，比较技能被发现→获准调用→成功执行→复用改进→生产续用／付费的各阶段分母，与不用 Skills 的同任务人时、错误和治理成本；缺少这些，不把 Beta 声称成企业标准或为其另写一篇同主题文章。当前未部署 Genie One、未执行生产流程或独立评测。

<a id="blog-hardware-eda-20261116"></a>

### 已发布硬件编码主题后续证据：BTTF 仿真反馈与 OpenAI × AMD 生产设计优化

**去向与状态：已发布主题的后续证据，2026-11-16 核对 BTTF 论文、11/19 核对 OpenAI × AMD 官方研究，不新建研究卡。** 主归已发表[《让 AI 写代码这件事，为什么到硬件就不行了》](posts/ai-coding-hardware.html)，与[BR-20261107-01 模型判断／确定性程序分工](#br-20261107-01)交叉引用。旧文讨论真实硬件环境的物理不确定性，本条讨论**芯片设计中尚处于仿真／RTL 的数字化验证子环节**，不能把二者合并或用论文抹平现实鸿沟。

**来源与方法。** [Je Yang、Ivan Lobov、Thomas Karpati《Back to the Future: Rethinking EDA Infrastructure for Agentic Systems in Chip Design Verification》，arXiv:2610.06790](https://arxiv.org/abs/2610.06790)于 **2026-10-05** 提交，**10-22 修订 v2**。BTTF 把原本超出模型上下文容量的仿真波形转储拆成带信号层级、时间戳及版本信息的 **SQLite 关系数据**，由多 Agent 将自然语言问题转换为受结构约束的 SQL／确定性工具查询，关联 RTL 代码；论文列出查信号、计数、异常时间定位、静态／动态规则检查等范围。在**150 个专家标注验证查询**上，论文报告 **95.33% execution accuracy**，不是整块芯片从设计到流片的成功率、真实硅片通过率或相同硬件修复净收益。该结果是作者自报，未复现代码，也不是可直接对所有物理硬件场景外推的因果评测。

**对旧文的必要校正及下次触发。** 旧文“硬件环境难构成软件式数字闭环”的结论应**限定在真实嵌入式设备、传感器、现场物理测试等环节**；芯片前硅仿真与波形调试原本就有数字反馈，真正瓶颈可能是非结构化数据太大、缺索引、缺供 Agent 安全调用的工具，而非“硬件问题都无法数字化验证”。BTTF 提供该反例，但**只提升检索／分析与部分检查流程，不证明物理校准、时序边界、量产验证或现实鸿沟已解决**。进一步需以同设计、同波形、同问题比较人工调试、原始日志 Agent 与 BTTF 的错误定位准确率、漏检、可解释性、总人时与集成成本；若有更可靠跨芯片外部复现或真实 post-silicon 进展，再评估旧文是否需要单独修订。目前先保留研究记录，不自动改正式文章。

**2026-11-18 生产工程增量｜OpenAI × AMD 与自研 Jalapeño（11/19 核验官方一手）。** [OpenAI《Advancing chip design with OpenAI models》](https://openai.com/index/advancing-chip-design-with-our-models/)区分三个证据层级：① **AMD 旗舰 GPU 的部分 IP 模块**，在工程师已经长期优化的 RTL 基线上，模型通过 SystemVerilog 重写、Synopsys EDA 工具验证逻辑等价及 PPA（功耗／性能／面积）权衡，实现**最高约 14% 的指标改进**；AMD 把**部分修改送入最近一次制造设计**，另有修改纳入供未来使用的生产文件，**不等于这 14% 已经经 AMD 量产硅片实测**。② AMD 下一代旗舰 CPU 的若干模块，经 AMD 验证有**个位数百分比的 PPA 增益**，与 GPU 指标分开。③ OpenAI 自研 **Jalapeño** 的向量单元、矩阵单元标准单元面积，分别估算减少**约 13%／10%**，且官方称在该芯片 **silicon bring-up（上硅调试）**期间已验证；不能把 Jalapeño 的硅片证据借给 AMD。模型、EDA 工具和工程师共同参与方案选择与验证，厂商未披露跨芯片独立审计或通用研发增益。

**研究中的评测反证与旧文校正。** 同一 OpenAI 发布还用 PicoRV32／Ibex 两种开源 32-bit RISC-V 核比较 RTL 优化和从文字规格重建的吞吐，经过模拟检查、不通过或超面积记零；约 **11.2 万 token／次**的共同预算下 GPT-6.2 Astra 在该组测试平均最优。但“按规格重建”可能省略原 CPU 的性能计数器或额外指令，官方也指出更严格的特性保持、面积与物理综合时序约束才更接近生产。因此**模拟基准不等于真实流片、可靠交付或无需专家参与**。已发布[《让 AI 写代码这件事，为什么到硬件就不行了》](posts/ai-coding-hardware.html)曾把硬件反馈难形成数字闭环说得过宽；继 BTTF 验证波形结构化后，此次为**RTL／前硅仿真／EDA 验证与可制造设计**提供更强的反例，说明芯片设计有机器可检查的局部数字反馈并已有真实硬件结果。仍不得外推为传感器、板级系统、热、电磁干扰、可靠性与现场维护的物理不确定性都已解决，或 AI 独立完成全芯片设计。需要时应修正旧文**“硬件编码几乎失效”**的概括，而非另建一篇同题文章；正式修订须单独确认，本轮只维护后续研究记录。

<a id="series-evidence-20261107"></a>

### 产业史系列既有分支：本轮补证与实际推进边界

本节仅保存补证与去向，文章地图仍见[原 Series Brief](series/ai-industry-history-strategy-series-brief.md)，不为四个编号另建 BR 卡，不改变系列排期。02 已正式发布，正文以[正式文章](https://marktian-long.github.io/tools/blog/posts/ai-innovation-value-capture.html)为准；03／04／05 仍需各自确认范围与大纲，不能仅因加入证据就视为正式立项。

**03｜组织协调。** [The Cybernetic Teammate，NBER w33641](https://www.nber.org/papers/w33641)提供 776 名 P&G 专业人员的随机任务实验，比较个人／团队与 AI 辅助；本轮能核对公开摘要与索引，原站全文访问受限，未声称完整阅读全文。研究可支持 AI 改变特定任务中知识分享和协作边界，不证明公司长期变小、管理跨度必然扩大或岗位已经消失。它与软件中的工作组织是互补证据，不互相代证。可先围绕任务协作机制收敛；企业边界、OKR 长期变化仍需组织实践，作者不必提供内部组织材料才可开展公共研究。

**04｜人的成长、行动与教育。** 继续保留[腾讯研究院王焕超《AI 正在培养“祈使句一代”：习惯被服从，不习惯被拒绝》（2026-10-19）](https://mp.weixin.qq.com/s/rtPeWykuarCA6REgA5GAVA)。延迟、拒绝、修复三种社会性摩擦是作者的分析框架，分别指向节奏适应、判断／边界校准和误解／关系修复，不是已确立的代际诊断，也不应偷换成让产品任意等待或无理由拒绝。

11/07 补充 [Cheng 等，Science，2026-03-26](https://pubmed.ncbi.nlm.nih.gov/41886588/)：三项预注册实验共 2,405 人，支持谄媚交互影响即时冲突判断和修复意愿；意愿不是长期现实行为，更不是青少年发展定论。另有 [MIT 四周纵向受控研究](https://www.media.mit.edu/publications/how-ai-and-human-behaviors-shape-psychosocial-effects-of-chatbot-use-a-longitudinal-controlled-study/?stream=top)，981 名参与者、超过 30 万条消息，研究孤独感、现实社交、依赖和问题性使用。随机分配的交互条件与自发高使用量应分开解释，不能将使用量相关性当作已识别因果。

因此必须收紧此前“没有纵向研究”的说法：**已有周尺度纵向研究，但它没有证明高频 AI 使用使青少年长期语言社会化、等待耐受和冲突修复能力普遍退化。** 原文章的这条长期机制仍待检验；不能从其中一项短期谄媚实验推定全部三种摩擦均已证实。社交护栏与语用素养可作为产品／教育回应候选，同时寻找 AI 帮助反思、练习和观点校准的反例。与[动态对齐](posts/alignment-under-change.html)、[抗谄媚与软性质量](posts/llm-soft-quality.html)的最终增量仍需在单篇启动时检查；本节不直接重写旧文。

**04 的写作与学习材料（11/07 收录）。** [腾讯研究院王焕超《AI 写作是一种命运》（2026-10-26）](https://mp.weixin.qq.com/s/5iZ2QvjHxnq1VZe45M2cuw)提出从“用不用 AI”转向“在哪一层用”，以“承重句”讨论作者判断、个人经验和修正责任，建议先确定承重内容、保留有意义的表达差异；依据上传 PDF 第 8—11 页。该框架是作者主张，不是行业标准；本项目只吸收核心判断需有依据并由作者接受、审校不能抹平有信息作用的表达，不把“每个判断必须锋利且有专属个人经历”设为普遍门槛，也不把其引用的小样本研究直接升级成 AI 初稿必然损害思考的事实。

[腾讯研究院李海伦《如果 AGI 三年内到来，读博士和终身教职规划还有意义吗？》（2026-11-03）](https://mp.weixin.qq.com/s/cHqVyfSNJj_XTarBnAVr1g)为 Jascha Sohl-Dickstein 演讲的中文删节整理；依据上传 PDF 第 6—8 页，保留“研究完成时是否仍有价值”“让执行工具放大研究但保留质疑能力”“信念与行动选择应一致”三个问题。三年 AGI 是条件性预测，不作为系列前提或职业结论；中文文稿所述会议、增长倍数和时间线在正式引用为事实前仍需原始演讲与数据核验。其“不让 AI 写第一稿”与前文允许确定承重内容后由 AI 扩写并不完全相同，应保留分歧，不拼成统一禁令。

**04 的教育实践补证（2026-11-10）｜AI 能完成原来的作业之后，学生究竟应该怎样学习？** 以[斯坦福 CS146S 官方课程说明](https://bulletin.stanford.edu/courses/2274401)、[2026 教学网站](https://themodernsoftware.dev/)及上文 [BR-20261103-03 的原始访谈核验](#br-20261103-03)为依据：Mihail Eric 把部分易被 Agent 一次完成的模拟练习，改为让学生理解陌生开源仓库、与维护者沟通改动价值、接受真实代码审查。这提供了一个**“只考结果”与“通过真实约束与反馈学习”之间如何重新设计作业**的教育案例；其核心不是学生以后只需指挥 Agent，而是学生仍需学会系统原理、需求判断、检查修改、解释原因和承担成果责任。CS146S 是有计算机基础先修要求的高年级应用课程，**不是否定算法、编程基础、手工练习或证明 AI 已改善所有学生学习成效**。

**04 的学习效果反证（2026-11-16 核对媒体报道，内部原始数据未取得）。** 由 [Dana Goldstein《纽约时报》Alpha School 调查（2026-10-23，原报道入口）](https://www.nytimes.com/2026/10/23/us/alpha-school-ai-education-parents.html)首先获得学校内部学习数据；本轮可直接核读的是 [Muskaan Arshad《Fortune》11/14 后续报道](https://fortune.com/2026/11/14/alpha-school-ai-students-tuition-learning-goals/)，**不是 11/14 首次披露**；原《纽约时报》正文因访问限制未通读，不能冒充直接审阅其完整数据。Alpha 对外宣传用 TimeBack 在每日两小时学业时间实现对常规预期约两倍的学习增长；按媒体转述的学校内部数据，仅 **42%** 学生同时达到数学和阅读两项“两倍增长”指标；约一半 K–8 学生未达到**数学**两倍指标；前一秋季数学处于全国第 50 百分位及以下的那部分学生，约 **37%** 到冬季达到数学两倍增长。**42% 的分母是学生中同时达标的比例，并不是“42% 的学生没学会”或“学习效果下降 58%”**；37% 是低起点子组的两倍目标达成率，不能混为全校达标率。媒体报道 Alpha 私校最多年费约 **7.5 万美元**，另有逾 **2600 名**公立校学生使用相关软件；均为报道／校方材料，不是学习效果的随机试验。

**反方、评价口径与已发表主题边界。** 不能仅以未达“2 倍营销目标”断言 AI 辅导不如普通教学：现有报道指出部分学生成绩水平仍较高，比较需要考虑起点、家庭资源与选择效应；部分师生称实际学习时间超出“两小时”，因此还需同时测总学习时长、额外指导、教师／guide 介入、学习压力和课外补课。原始样本量、时间跨度、指标计算与可复制原始表格本轮未取得；不可按上述百分比推导净因果效果。与已发表[《AI 越来越强，怎样把一件事做出价值？》](posts/ai-work-value-loop.html)中“完成任务不等于学会、需要检验理解与迁移”保持分工，本条新增**营销目标达成率、弱基础学生异质性、私立到公立复制的测量问题**；与 CS146S 的高年级真实代码评审案例不是同年龄、同课程或同评测体系，不可直接比较效率。系列 04 的后续验证应在同一学生起点与学科、等总学习时间和同等教师支持下比较长期知识保持、跨题迁移、实际测验与净成本；保留全体和薄弱群体的分组，不先假定 AI 教育必然增益或伤害。

**需研究的独立教育问题。** ①什么学习环节必须由学生亲自完成，才能形成可迁移的理解；什么重复执行可借助 AI？②教师如何区分“交出符合规格的作品”与“学生实际掌握了设计、解释、批判与纠错能力”？③是否可以通过口头说明、跨题迁移、缺陷解释、同伴／外部维护者反馈等，形成不只依赖最终代码产物的评价？④不同年龄、基础程度和学科是否应采用不同 AI 协作边界？特别不能从高年级软件工程课直接推导中学各学科或零基础学习的通用做法。需关注真实学业效果、长期技能保留、学生自主性、教师负担及学习不平等；**CS146S 目前只是课程设计与受访者实践；Alpha 学校内部数据能检验营销目标达成率，却没有控制选拔、时间和教师干预，不能作为严格因果学习增益实验**。与既有“AI 写作在哪一层介入”“人的判断形成过程”联系，但新增的是**学习任务与评价制度怎样重构**，不复制早先写作立场争论，也不自动扩为新的研究卡或系列文章。

**04 的任务选择与判断补证（2026-11-13 核验）｜同一模型与数据，为什么产生不同的行动？** [Every 官方 Podcast 第 115 期完整文字稿《A New Vision for Human Work After Automation》（《自动化之后的人类工作新愿景》，2026-11-11 发布）](https://every.to/podcast/transcript-a-new-vision-for-human-work-after-automation)记录 Every 联合创始人 Dan Shipper 在 **2026-11-05 Thesis: 2027** 活动的闭幕演讲。**关键论证与语境**（官方文字稿约 **09:35—17:55**）：Dan 将同一份季度客户调查交给团队，成员使用相同 Claude，却因业务责任与视角得到不同的行动方向——Dan 发现面向企业团队销售的机会，负责增长的 Yash Poojary 发现新订阅用户受邮件频率影响而流失，负责营销的 Douglas Brundage 关注读者缺少 AI 交流同伴，编辑 Jack Cheng 将调查转成可互动的黏土动画问答游戏。默认提示下的 Claude 也能概括一些合理事实，但没有自发形成上述各角色的具体行动。这是**团队内的实际案例及 Dan 的解释**，并非证明人类判断永久优于模型的随机对照。

**排序实验的保真锚点与证据边界。** Dan 在官方文字稿约 **14:10—15:55** 介绍 Every 评测负责人 Mike Taylor 的内部实验：尝试预测 Dan 在 Slack 的实际回复；允许 Claude **每题生成 400 个候选**时，约 **93%** 的情况下候选集中包含与其回复一致的答案；再由模型排序时，实际回复仅约 **60%** 的情况下进入排序**前 10%**。Dan 概括为 **“Generation is really cheap, but ranking is hard”（生成候选结果很便宜，但排序筛选仍然困难）**。这两项百分比**分别指覆盖率与排序位置**，不是通用任务成功率、业务效果或人机直接比较；样本规模、相似度标准、排序方法、成本及独立复现未公开，不能推定跨模型普遍成立。Dan 推论：**岗位责任缩小注意力与搜索范围，个人视角帮助决定哪些发现值得投入并承担行动后果**；这是提出者的因果解释，可能被明确角色目标／奖励函数／更强的模型排序能力部分替代。官方文字稿约 **17:55—22:42** 进一步主张比较应是未来的“人与同代模型协作”而非静态今天的人与未来模型；这仍是趋势判断，不保证人人的议价能力或回报增加。

**本系列的新增研究问题与旧文分工。** 已发表[《AI 越来越强，怎样把一件事做出价值？》](posts/ai-work-value-loop.html)已经讨论“生成快不等于判断／验证成本下降”和“个人理解如何在实践中积累”，**本次不重复重写该主张**。新增可检验的具体问题为：①候选答案覆盖率与选择质量能否拆开评测，如何计入人工筛选成本及最终决策结果；②责任分工、真实业务激励与专业经验分别贡献了什么，模型得到同等角色提示后是否仍存在增量；③在学生学习／岗位培养中，怎样通过问题选择、证据解释、跨任务迁移与实际结果反馈评价判断能力，而不只是检查最终产物。可对照本节 Stanford CS146S 的项目审查机制，但 **Every 的单团队案例不证明教育改革效果**。研究动作由 AI 优先寻找同任务多角色／角色提示的对照、候选排序与最终业务结果的可复验评测，并关注“模型已经能够学到相同选择”的反例；缺独立验证时仍保持**系列 04 研究分支**，不据此立项或预设“人类判断不可替代”。

**04 的下一步。** 在本分支实际启动时，围绕**任务选择、候选排序、责任与视角怎样形成**，以及哪些学习环节不宜无意识外包、项目完成时价值怎样随工具变化来收敛；先对照 Every 的相同数据／模型不同角色案例、Stanford CS146S 的真实审查训练，以及 Alpha School 内部两倍增长目标未全面兑现的观察性反证，再核对作者已发表[《AI 工作价值循环》](posts/ai-work-value-loop.html)关于判断成本、外部积累与个人理解的已有论证，避免写成同一观点的重复版。AI 可公开核验跨角色同任务排序与实际业务／学习结果是否有可复现证据；在没有对照时只讨论候选机制而非宣称普遍价值法则。不因新增访谈或早先两篇来稿自动扩成多个新选题，不要求作者证明三年内是否有 AGI。写作方法中已经被 SOP 覆盖的流程不重复新增；细化的材料判断与表达保护只在 `blog-human-writing/references/` 原有职责内维护。

**05｜机器人产品形态。** [Boston Dynamics／DHL 的 Stretch 案例](https://bostondynamics.com/case-studies/stretch-at-dhl/)与 [2025-05-13 部署意向公告](https://bostondynamics.com/news/dhl-signs-mou-for-additional-1000-robot-deployment/)提供专用卸货任务路径；额外 1,000 台是意向，不能写成全部交付。[GXO／Agility 2026-10-26 扩展公告](https://www.agilityrobotics.com/content/gxo-and-agility-robotics-expand-partnership-to-accelerate-deployment-of-humanoids-in-u-s-operations)提供人形机器人进入特定仓储任务的对照，新增场地与未来部署须和已有运行区分。二者均属参与方材料，不是统一任务／成本的独立横评。可研究本体通用性与任务专用性的不同层次，不靠“汽车还是家电”类比预定终局；与 FSD 迁移、数据工厂保持分工，暂不强行凑成文章。

## 四、关键决策与结项

| 日期 | 决策／变化 | 原因与去向 |
|---|---|---|
| 2026-11-29 | BR-20261129-01 五章结构获认可，去除全文两年限定并转入写作前认知反馈 | 用户回复“我觉得可以，也不一定限定于未来2年”。保留人物引子和独立研究三变量，具体预测原日期/期限不变；调整标题与第五章，交付认知反馈；可进大纲→已转入。旧证据沿用，未重新联网、未取得原信或正文授权；不创建工作稿/图源、不改其他卡、Series、metadata 或发布。 |
| 2026-11-29 | BR-20261129-01 修订为以人物预测为引子、独立判断 AI 未来两年 | 作者明确阿申布伦纳是重要引子但非全部；历史预测回测集中首章，技术、数字产能与价值约束由独立证据推进，结尾校准新预测和学习所得。保留证据与原 ID，状态仍可进大纲；未重新联网核验、未获取原信，不改其他卡/系列/metadata/正文，不扩大写作授权。 |
| 2026-11-29 | 作者校正 BR-20261129-01 主线；重新收敛修订大纲 | 用户明确用途为历史预测可信度→新预测可信度→认知增量，原产业演进速度仅作机制检验；补核 2024 原文、同期基线、独立回测、METR/Epoch/OpenAI/财报及新信阅信者证据。旧大纲批准保留历史，不适用于新范围；已转入→可进大纲，重新确认后才交写作前反馈。原信及全历史预测集未取得；不新建卡、工作稿、改其他卡/系列/metadata/排期。 |
| 2026-11-29 | 作者确认 BR-20261129-01 完整大纲，转入单篇写作前认知反馈 | 对上一轮完整大纲回复“ok”；本轮按认知规范交付并记录反馈，保留机制/证据边界、历史独立增量及迁移判断。可进大纲→已转入，8 可进大纲、6 待补证、9 已转入、1 已归档；尚未获得独立正文授权，未创建工作稿、图源、预览或发布，其他卡/Series/metadata 不变。 |
| 2026-11-29 | BR-20261129-01 核心全文与 2024 量级回测补强；更新候选大纲 | 作者要求处理三项未闭合证据与并行推进本篇。取得六项核心研究的全文版本并核关键段落，区分真实采用、组织资本积累和统计时滞；数据中心规模接近 2024 预测，投资/收入范围和未到期预测保留限制；原信合法可读全文仍未取得，不用其独有论证承重。原卡状态、其他卡、正文、metadata、系列和排期不变；等待大纲确认及独立写作授权。 |
| 2026-11-29 | BR-20261129-01 待补证→可进大纲（限定传导机制） | 作者要求继续研究、回测 2024 预测并判断取用待办与启动时点。核原文/独立数据、历史 EDA/电气化对照、Epoch 降本、同研究交付衰减、企业采用与组织资本；以有条件机制取代全经济速度预测，完成历史增量复核；保留原信、预测兑现和实际宏观传导未知。原位更新一张卡，其他卡/Series/正文/metadata/排期不变。 |
| 2026-11-29 | BR-20261129-01 定向追查 Letter 5 完整原件并补证 | 作者要求取得 167 页原信；Drive／镜像不可访问，MarketDesk 需订阅登录，未获得全文。核作者 2024 公开原文、Refine／Sulat 全文审阅者的带页码争议、SEC 招股书与 OpenAI／METR／Anthropic 官方数据；原位更新证据，保留待补证及原独立问题，不增卡、不改旧文或排期。 |
| 2026-11-29 | 新增 BR-20261129-01：AI 研发加速度如何传导至产业演进 | 用户提交腾讯科技 11/29 报道并询问旧文关联与独立待办价值；核 METR、两家实验室、软件交付、企业扩散、创新经济学与正式发布 HTML。与母篇／RSI／价值捕获及 B2B 机会卡分工；待补证（历史可比反馈机制、跨行业传导链）。HPMA 及基金案例供既有主题回查，原件保密未取得。仅维护研究待办，不改正文、metadata、Series Brief、排期或发布。 |
| 2026-11-29 | 用户确认 AIHOT Blog 候选 2、4、5 原位补证 | RegretBench／BackUpper 归已发表 Harness 后续证据，交叉指向纳管和 BR-20261107-01；AISI／DecepEval 归已发表纳管／评测后续证据；Simon SVG 与 Meshy 7.5 补 BR-20261101-01。维持既有 23 张研究卡与原状态，不开新题；RegretBench 通过论文镜像核对，DecepEval 结果表仍待原论文核验，Meshy 厂商数据与个人演示不等于实际生产验收。未改正文、metadata、排期或发布状态，未进行实测。 |
| 2026-11-28 | 作者确认 BR-20261010-01 写作前认知增量反馈并授权正文；创建唯一内部初稿与图文资产 | 创建 `drafts/blog/agent-business-value-measurement.md` 和 `assets/images/blog/agent-business-value-measurement/` 下五张自制 SVG（开篇首图、四步总图、工作流变化、指标归因、枢纽应用）；采用生成式图像探索视觉方向、正式关系图用 SVG 保证准确。仅内部写作阶段；活人感审校、Checklist、正文认知验收和网页预览尚未完成；未公开预览或正式发布。 |
| 2026-11-28 | 完成首轮事实与图示回归 | 补入 Intercom 指标口径、Human in the Loop 与计费 outcome 规则；核对淘宝客服现场实验的适格任务分母、实验分组和人工监督条件；更新零售 GenAI 现场研究的正式发表状态；补充 QJE／Management Science 现场研究、Arize 成功任务成本、ShellBench、AI Agents That Matter、τ-bench 与 METR 证据；重绘五张 SVG。未完成活人感审校、Checklist 全量扫描、正文认知验收或真实浏览器显示验收；未部署预览。 |
| 2026-11-28 | 进入活人感审校与 Checklist v55 全量扫描 | 已读取 GitHub 当前 `.agents/skills/blog-human-writing/SKILL.md`、`references/prose-review.md` 与 Checklist v55；按来源证据、历史文章独立增量、段落节奏、框架密度和图示语义进行逐项检查。审校与修复尚未完成，认知增量验收和首次完整网页预览仍未执行。 |
| 2026-11-29 | 作者在独立对话重启 BR-20261128-01，完成限定范围研究收敛 | 待补证→可进大纲；CoCounsel／Harvey 对照资产持有和合作获取，流程协调与实证反例限定 AI 效率；FDE 旧文已覆盖复用闭环，新篇聚焦立项选择与相对胜算。按总览实际行重新计数，修正此前摘要将一张已转入误计为可进大纲：23 ID，8 可进大纲、6 待补证、8 已转入、1 已归档；无正文授权、排期、metadata 或发布变更。 |
| 2026-11-28 | 用户提出 B2B 软件新产品打法与 AI 流程重构问题，新增独立研究卡 | 新增 BR-20261128-01（待补证）：保留领导沟通触发、技术／数据／案例积累之外的优势来源问题，以及“完整流程 As-Is→To-Be→产品／技术方案”的作者候选假设；明确流程节点减少不是价值本身，流程重构能力不自动等于护城河。与 BR-20261010-01 分工为事前产品机会／优势形成 vs 上线后价值衡量，与已发表 SaaS Build vs Buy 区分。按作者要求留待另开对话，本轮不做外部研究、不改文章、metadata、Series 或排期。当前总数更新为 23 ID：9 可进大纲、7 待补证、6 已转入、1 已归档。 |
| 2026-11-28 | 用户确认 AIHOT Blog 候选 1、2 原位补证 | ① Microsoft Research Asia 11/24 AGL-SKILL（五基准、固定目标模型、评分驱动的 Skill／Harness 优化）与 Lehmann／Vahdati 10/21 ARC-AGI-3 27 轨迹研究（开发集＋8.42、留出集＋2.80 且区间含零）归已发布 Harness／Skill 主题后续证据，与原有 Harness² 对照；不把外部论文后续传播说成 11/28 首发或权重自更新。② 支付宝 SkillPay 官方买断明文 ZIP、周期付费云端使用且不自动续期、用户确认付款／直达开发者支付宝账户，与卡兹克 11/27 操作教程的未核费率细节分层，补 BR-20260930-02 交易机制；未取得推荐→付费→复用→留存及商户净收益，不提高待补证状态。维持 22 ID 和原四状态计数；仅修改研究待办，不更改已发表正文、原 Skill／Harness、metadata、预览、Series 或排期；未安装或付费使用产品。 |


| 2026-11-28 | 用户确认 Follow Builders 候选 1：Thariq `/human` 与 Dock 后续反证补 BR-20261101-01 | Latent Space 11/25 单集官方页及上游转录证实：格斗游戏底层实现之外创建可读且真正执行的 `/human` 脚本层，调整岩石攻击立即试玩，WebAssembly 仍仅计划；11/01 Dock 原型其后被放弃，原因是需求假设与实际分心管理目标不符，而非已证明代码实现失败。区分动态界面、专业编辑器、可执行控制层及实际使用反馈；尚无跨方案实测。维持可进大纲／22 个 ID，未改文章、metadata、预览或排期。 |
| 2026-11-27 | 用户确认 AIHOT Blog 候选 3：Ming-Image-0.2-Design 原位补证 | 归 BR-20261101-01：核对 inclusionAI 官方 Hugging Face 模型卡和 Ming-Image 开源仓库，分清 0.2-Design 约 6B 参数的视觉设计图像生成、独立 0.1-Design-Layer 的透明图层拆分，以及配合 Ling-3.2-flash 的交互页面路径；不将图层能力误归于 0.2，也不把图层等同语义组件／版本恢复／可运行 App。与 Figma Make、Seedream 5.5 的既有可控编辑证据合并，对多轮可编辑性、互操作、人工返工及全成本留出未实测边界。维持 22 ID、原状态、已发表文章和既定排期，不新建研究卡或修改正文、metadata、图文预览、Series；未下载模型或进行真实使用测试。 |
 查 Sequoia／Training Data 11/24 官方逐字稿，记录模型实现 CFR 时耗费数小时优化不重要的数值精度，区分局部执行正确、目标价值与边际机会成本；强调受访者个例、当前能力参差及长期规划可能进步，作为已发表《AI能大量生产方向，但还不会判断什么重要》的后续证据／反方边界。归第三节新锚点，不新增 BR ID、不改文章正文、metadata、系列或排期。 |
| 2026-11-26 | 用户确认 AIHOT Blog 候选 1—4 原位补证 | ① Anthropic 11/25 Rust 迁移用旧生产系统为验证器：700 测试、100+ 弱化断言、98% 测试通过却仅约四分之一真实输入精确匹配；与 **Aviator**（非 Tessl）11/23 历史评审规则提炼作旧 Git 文章后续证据，归 BR-20261103-03，模型判断／规则约束交叉 BR-20261107-01。② Raymond／Dillon 11/23 GitHub Copilot 准实验研究的 5,414 家企业和受采购审阅推动采用企业季度技术招聘约降 29%，归已发表职场主题后续，BR-20261009-01 只保留交叉引用，**未改变已形成的大纲**。③ Google 11/25 Mass Spec Skills 的已知分子质谱检索、专业计算工具与未知分子限制归 BR-20261108-01 的跨科学领域验证方法，不改虚拟细胞主线。④ OpenAI Private Inference 11/25 少量客户测试和官方 API Preview 机制归 BR-20261114-01，与 Together 已证泄露、ZDR 和 Private Safety Processing 区分，技术证明及合同仍待核。维持 22 ID／原状态，未修改任何正式正文、metadata、预览、Series 或排期，未进行模型、科研和生产安全实测。 |


| 2026-11-26 | 用户选择 BR-20261009-01「多 Agent 工作组织」启动推进，形成完整大纲确认稿 | 以截至 11/25 研究为独立起点，并行复核产品案例、扩展性反例与 55 篇 metadata／高相关发布 HTML；主线收敛为同一工作集的执行分工与人的审查、反馈如何对齐。补 Linear 内部审查实践、LangSmith 完整会话边界及 Google v3 任务差异；明确 Actively 同时调整执行职责、没有实测通用界面优越性。维持可进大纲，创建日不变；作者未确认大纲或授权正文；不改文章、metadata、Series 或发布状态，保留本轮并发更新的其他卡。 |
| 2026-11-26 | 用户启动 Agent 业务价值衡量，原卡完成大纲前研究收敛 | BR-20261010-01 保持可进大纲；先保存独立起点并区分既有成果，新增 Intercom 统计／计费／人工参与口径与淘宝客服随机现场实验，主线落实为完整人机策略、全业务影响及新增范围的边际判断。历史最终覆盖后将重复 POC 的价值兑现章并入扩围章，形成四章大纲待作者确认；修正 ShellBench 已有 11/24 预印本和评分校验，非真实业务 ROI。仅原位更新研究卡、总览与本决策，不新建 ID、正文、metadata、预览、发布或后台任务。 |
| 2026-11-25 | 用户确认 AIHOT Blog 候选 1、2、3 原位补证 | ① GPT-6.2／Onava 11/24 蛋白结合湿实验（322/35、107/14、128/182、179/272）与 NVIDIA／Goodfire／Arc 的 BioReason-Pro 2 功能预测模型归 BR-20261108-01；明确前者设计、后者功能注释，不是同题直接胜负，也不证明虚拟细胞或临床闭环，Goodfire 原研究正文未读成功。② ShellBench 11/24 公告的 100 任务、53,100 运行、全部要求验收、pass@3／pass^3 及安全条件归 BR-20261010-01；完整论文待发表、judge 波动与全成本未证。③ Claude Artifacts Install as app 11/24 官方公告归 BR-20261113-02 的聊天创作／持久桌面 UI 取舍；保留在线登录、三级权限及 Beta 的现实边界，原图文预览未改。三卡继续沿用既有 ID 和既有流程阶段，不新建卡、不改正式正文、metadata、Series 或排期，未做真实生物实验、Agent 基准复现或桌面应用实测。 |


| 2026-11-25 | 用户确认 Follow Builders 候选 1、2：Replit 多 Agent 扩展实验及 Skills over MCP | ① Replit 11/19 Optimization-Bench 补 BR-20261009-01：受控代码优化、NumPy Opus 单体 3.66×／32 Agent 18.92×、GPT-6.2 Astra 单体强但 32 Agent 负扩展及共享板通信 82% vs 不足 40%；明确这是优化后软件性能倍数、非 Agent 费用收益，拓扑相关性不是因果。② Anthropic 11/24 Skills over MCP、Tasks 和 Elicitation 补 BR-20260930-02：服务端技能、长期任务和中途审批可分开交付，Skills 公开测试、文件上传尚待推出，商业推荐→付费仍未证。两卡维持“可进大纲／待补证”，不新建 ID、不改正文、metadata、Series 或排期。 |
| 2026-11-22 | 用户确认 AIHOT Blog 候选 1：Together AI 推理提示词泄露入库 | 核对 Together AI CEO 11/21 一手通报，将 AI 编码 Agent 在公开 xorl 仓库提交私有 Hugging Face 访问凭据、被第三方下载历史推理提示词样本的已确认事故归 BR-20261114-01；交叉归已发表《企业引入大模型 API，数据真的安全吗》的后续证据。明确历史样本四个主要日期、三模型、五个 Dragos 金丝雀凭据，受影响客户／进一步传播仍未证；Dragos 近 200 万条为其研究投放规模，不是 Together 泄露量；OpenRouter 11/22 的上游 ZDR 清理是独立处置。更新当前判断、证据与下次可核实条件；维持原有 22 卡及状态，不改正式文章／metadata／系列和排期，不作生产安全实测。 |


| 2026-11-28 | BR-20261113-02 正式发布《AI 时代，什么时候该用聊天，什么时候该保留其他界面？》 | 正式 Markdown 迁移至 `docs/blog/ai-chat-vs-other-interfaces.md`，删除唯一旧 draft；同步 `posts-meta.json`、正式 HTML、`feed.xml`、`sitemap.xml` 与 noindex 预览跳转页。发布提交 `8c9068d2e0a3db54622beb75ef1c608203f81a58` 的 GitHub Pages workflow [#46121150320](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46121150320) 成功，仓库检查、public artifact 构建与 smoke check 通过；独立线上 HTTP 200、目录实际点击及人工视觉验收受当前访问环境限制，尚未完成。 |
| 2026-11-22 | 用户确认 Follow Builders 候选 1：Linear 的人机双使用曲线补入多 Agent 工作组织卡 | 将 Latent Space 11/19 Cristina Cordova 访谈中传统事项跟踪、MCP 数据服务与人类共享协作的分工，结合 Linear 8/26 官方数据（95% 付费工作区安装代理、约 50% 新事项由代理创建、ARR 超 1 亿美元、NRR 177%）归 BR-20261009-01；明确安装与真实使用、创建与成功交付、收入与 Agent 因果不能混同；对照 Replit Missions／Cursor 的任务与责任设计。状态维持可进大纲，不新建 ID、不改已发表正文、metadata 或排期。 |
| 2026-11-22 | BR-20260930-05 正式发布《当 AI 开始替用户付款，谁真正拥有交易？》 | 正式 Markdown `docs/blog/agentic-commerce-transaction-control.md`、HTML `tools/blog/posts/agentic-commerce-transaction-control.html`、`posts-meta.json`、`sitemap.xml` 与 `feed.xml` 同步；发布提交 `56917b8387b037af096100c14c3ff1faf7c2c643` 的 GitHub Pages workflow #664 成功。原预览 URL 保留为 noindex 跳转页指向正式文章，草稿迁入 `docs/blog/`；将当前卡状态由未发布预览更新为已发布。净新增 GMV、跨商家成功率和单位经济仍未知，不把发布成功写成商业验证。 |
| 2026-11-19 | 用户确认 AIHOT Blog 候选 1、2、4 | ① DeepSeek 11/18 12:00（北京）模型触发的服务端搜索／抓取不再单独计费、独立 Search／Fetch 仍每千次成功请求 5 元，归 BR-20261114-01 定价反证。② OpenAI 官方 AMD GPU 部分 PPA 最高 14% 改善、部分修改送制造，与 Jalapeño 13%／10% 面积减少且经硅片验证分开，归已发表硬件编码主题后续，与 BTTF 互补。④ Citi 11 月协议 H 节限制第三方 AI Agent 并主张客户风险，结合 CFPB EFTA／Regulation E 的强制保护归 BR-20261109-01，合同主张不等于法律免责。本次核来源、区分证据级别；不新建卡，不改已发布正文、metadata、Series 或排期，不作金融或硬件生产实测，22 ID／原状态不变。 |


| 2026-11-19 | 用户确认 Follow Builders Blog 候选 1：Replit Missions 纳入工作组织研究 | 在 BR-20261009-01 记录 Replit 11/17 目标契约、预算及人工审批、多 Agent 并行执行、AI Judge 验收／预算耗尽停止；DataCat 的两天／3000 美元预算上限、38 秒告警、2600 万事件／440 万日志及 51 项检查为厂商自测，区分独立兼容性测试和单次构建对照，不外推为真实销售净收益或普适组织优越性。维持“可进大纲”，不新建 ID、不修改 Blog 正文、metadata、Series 或排期。 |
| 2026-11-18 | 用户确认 AIHOT Blog 候选 1、2、4 入库 | ① Google 11/17 Gemini Tasks 六国免费与美国先行 AP2 支付，和 Daydream 经用户批准的垂直购物结账，补 BR-20260930-05（已转入未发布预览）。② Perplexity Orchestrator 的统一账单、同模型回退与预览任务路由，补 BR-20261114-01；Anthropic Linked Billing 已在同日此前补证，本轮不重复。④ Wiz PyPI 恶意 agent-framework 包及 NewCore Grok Bot 后台请求案例，归已发布企业 Agent 纳管文章后续证据，确认 31 次请求被网关拦截、调查方利益及非普遍发生率。只更新研究待办，不新建 ID、不修改文章正文／预览、metadata、Series 或排期；保持 22 ID 及四状态计数不变，无生产实测。 |
| 2026-11-18 | 用户确认 Follow Builders 两项 Blog 候选：Vercel Agent Evals 与 Anthropic Linked Billing | Vercel 11/16 官方文章将 Agent Experience 拆成发现／选择／接入／任务成功，并提供 E2E 验收与 Pass@k／Pass^k 的不同容错指标，归 BR-20260930-02 产品适配层，仍缺真实集成到付费的渠道归因；Anthropic 11/17 Linked Billing 通过 OAuth 连接客户直接计费组织，由第三方平台实际执行请求，归 BR-20261114-01 的结算／运行／控制权分工反证，保留端点、直接支付资格和安全配置不继承的限制。两卡状态分别维持待补证与可进大纲；不新增 ID、不改已发表正文、metadata、Series 或排期。 |
| 2026-11-17 | BR-20260930-05 从可进大纲转为已转入（未发布图文预览） | 作者已确认大纲、写作前认知增量和新合并的图文预览流程；唯一草稿与两张图表在 GitHub，未发布 HTML 不进入文章索引、搜索、RSS 或 sitemap。正式发表仍需独立批准，净新增 GMV、交易成功率和单位经济仍未知。 |
| 2026-11-17 | 用户确认 Google Ask Maps 归位正在推进的 Agentic Commerce 研究 | 一手核验 11/16 Google 官方公告及 3/12、8/06 前史，Google Ask Maps 新增本地服务可用时段的线上查询／代打电话与行程交互；只作为 BR-20260930-05 的“平台自营 Agent 依托原有地点和商家关系保留入口”的对照案例。区分询问空位、用户选择和正式预约／支付；未证明全自动交易或新增订单。不同对话不会自动收到消息，当前只更新研究卡，不动正在写的 Blog 正文、metadata、排期，也不单独建卡。 |
| 2026-11-17 | 用户确认 AIHOT 首个 P0：Hugging Face × OpenRouter 入库 | 归 BR-20261114-01：双方 11/16 官方公告确认 Hugging Face 将语言模型 Inference Providers 路由交由 OpenRouter，保留 HF Token 与应用接口、按供应商价格计费并提供回退；同时记录不再支持语言模型自带供应商 Key、图像／视频仍可用，以及 OpenRouter 自测路由指标和 6% 成本增量。属于实际平台集成但不证明合作收益与独立中间层利润；与 DeepSeek 上游工具打包形成同题竞争对照。用户未确认 Google Ask Maps 写入，仅回答其与在研 Agentic Commerce 主线的关系；不新建卡、不改其他卡、已发表正文、metadata 或排期。 |
| 2026-11-16 | 用户要求逐卡排查过期信息并一并处理 | 筛查 22 张卡及聚合材料，原位纠正 Conductor 撤销停运、外部 ChatGPT 计划新增 Business、Deepnote 时间／费用统计口径与 Control Room 官方失效链接；Factory 原文读取缺口解除，FSD 历史验收时态明确。仍为 11 可进大纲、6 待补证、4 已转入、1 已归档，创建日期及历史决策不变；没有重开已发布卡、改正式文章／metadata／系列／排期、注册产品、付费实测或新增后台任务。 |
| 2026-11-16 | 用户确认 AIHOT Blog P0 与全部 P1：Alpha School、Databricks Genie One、BTTF、Harness² | Alpha School 的 42% 两科同达标、37% 数学低起点子组资料归产业史系列 04，特别核正《纽约时报》10/23 首发、Fortune 11/14 后续与未取得原始表格的事实层级；Databricks Unity Gateway Skills Beta 归已发表 Skill 系统的治理后续；BTTF 的 150 查询／95.33% 作者实验归已发表硬件编码文章的仿真数字子环节修正；Harness² 无在线真值标签的两层 Harness 改进归已发表 Personal Harness／记忆后续。四项均核原始论文／厂商稿／新闻来源并保留效益未证边界，无新 BR 卡；原 22 ID 状态不变；未添加 P2 Stanford AI Index，未修改已发布正文、文章 metadata、系列 Brief、排期或做产品实测。 |
| 2026-11-15 | 用户确认 AIHOT D2“反馈单位”研究增量入库 | LangChain 11/14《Goal Engineering》与 Actively AI 共同署名案例归入 BR-20261009-01：每账户 Agent 的审查切换／知识分散问题，与按销售动作 motion 跨账户组织反馈的第二版设计。11/15 核对原始文章及仍宣传 Per-Account Agents 的 Actively 官网，不推断已全面迁移或实测改善；强调客户上下文与动作审查单元可并存，将可重复反馈纳入工作组织判断。维持可进大纲，不新建卡、不改已发表正文、metadata 或排期。 |
| 2026-11-15 | 用户确认 DeepSeek 应用级 API 仅作为现有卡的证据、不独立成文 | 归 BR-20261114-01：核实 11/13 DeepSeek 全家桶、10/17 Search API 前史及 OpenAI 2025、Google 2024 同类先例；记录上游工具打包对单模型中间层的替代压力，以及跨上游路由／治理服务可能保留的价值。严格区分模型内置工具、独立 Search／Fetch／OCR／ASR／TTS、不同计费与完整任务成本；没有实际压测或市场份额验证。保留可进大纲及原问题，不新增卡、不改变排期、文章正文或元数据。 |
| 2026-11-14 | 用户确认 AIHOT Blog 候选 1、3：ChatGPT Wallet 与 Agent 主动介入评测 | Wallet 的官方公告（11/13）与条款（11/12）核验后归 BR-20260930-05，新增用户逐笔确认、支付令牌、商家为销售方和真实交易未证的阶段边界；Deepnote 12 模型 × 50 模拟情境的“该沉默却介入”、时间／成本数据归 BR-20261113-02，限定为固定 Harness 的合成任务评测，同时标明已发表《AI 主动找你》的后续证据关系。两卡保持可进大纲，22 ID 与状态统计不变；候选 2 Poppy 未加入，不新建卡、不改已发表正文、文章 metadata、Series 或排期，未开展交易或真实用户实验。 |
| 2026-11-14 | 用户确认 Follow Builders 候选 1：Isomorphic Labs 跨药物项目学习复利 | 将 No Priors 11/12 Max Jaderberg 访谈的项目间可迁移预测与减少真实试错的战略假设，归入 BR-20261108-01 的药物研发相邻机制对照；本轮核验节目说明与带定位转录，未复听完整原片，不把负责人判断升级成临床／跨项目效果。保留虚拟细胞→干预设计→真实实验主线及“可进大纲”状态；不新建 ID、不改正文、metadata、Series 或排期。 |
| 2026-11-14 | 用户纠正 GitHub 可写，核验权限并全面复核17张活跃卡后原位回写 | 以远端 eda5ee2 为基线，确认其已是11可进大纲／6待补证，纠正聊天中的未保存说法。维护规范v1.6记录工具发现、权限、SHA冲突与远端验证规则。补Robinhood协议§29.8及PDF截图；修正Meetings为各成员连接器权限；补XDOF持续评测服务、Seedream演示与版本控制区分、Agent全成本算例；重核DynaVis、TypeSafe、调查方法、METR、Cursor、交易入口及六张阻塞。LabCompass／Nature全文访问不足如实记录；招聘可读正文不再是阻塞。保持22 ID：11可进大纲、6待补证、4已转入、1已归档；未重开已发布卡、改正文／metadata／系列排期或执行付费、交易、用户实验及后台任务。 |
| 2026-11-14 | 逐项复核补证必要性，金融 Agent 转可进大纲；明确成熟题的写作内核对 | 金融卡新增 FINRA 24-09、订单取消及地区权限反例，限定权限与责任分层，不等待事故赔付才进大纲；招聘已取得作者公开全文文本并核对实验与外推局限，原文访问不再阻塞，但 AI 企业因果仍缺。机器人补 Altis 公开访谈摘要并保留全文／经营数据未取得边界；游戏补官网样例入口，区分创作开放与复玩收益。原有十张可进大纲只明确定向写作核对，不声称全部资料新重验。共 22 ID：11 可进大纲、6 待补证、4 已转入、1 已归档；不改 SOP、系列、已发布正文或排期，不新增实验与后台任务。 |
| 2026-11-14 | 用户确认四状态与收到材料后自主研究到结果，迁移全部当前卡并继续定向补证 | SOP v53、维护规范 v1.5 生效；取消待研究停留，待关键补证改为待补证，已合并／已关闭归档并保留原因。Token 补 Descript／Sentry 客户机制、Vercel 中央治理及 GateScope 透明度研究，限定为独立价值成立条件，转可进大纲；Resend 补官方可操作接口与盈利自述的归因边界，Marketplace 重验目录／合同机制但未取得采购增量，招聘追至作者全文入口仍受访问限制。共 22 ID：10 可进大纲、7 待补证、4 已转入、1 已归档；其他卡仅迁移标签／结果表达，不刷新证据日期。未新增卡、文章、metadata、系列排期、付费实测或后台任务。历史决策不追改。 |
| 2026-11-14 | 用户授权自主分组补证，九张卡原位推进，调整两项成熟度 | Token 卡 BR-20261114-01 从待研究转待关键补证：已核收费与云／开发平台反例，利润／留存仍缺；UI 卡 BR-20261113-02 在条件化任务选择范围转可进大纲，校正偏好与效率口径及论文摘要／正文差异。会议卡细化内外参会者权限；金融卡补 Alpaca 两类 MCP 与 FINRA 监督边界；Marketplace 补正式承诺额条款；Resend 补原实验分母和代码库条件；业务指标补 METR 选择偏差与并行计时；招聘补零售现场实验摘要；游戏补 Unity 10-Q 的后续封测及时间归因反证。共 22 ID、9 可进大纲、8 待关键补证、4 已转入、1 已合并；未新增卡、实测、后台任务、文章、metadata 或系列排期。 |
| 2026-11-14 | 用户提出为模型 API 分发与交易市场新增反向研究卡 | 新增 BR-20261114-01（待研究），以词元所、OpenRouter、硅基流动、火山网关和 Google 云作功能与商业模式对照；不把分发入口重要等同利润捕获，先核验授权、采购、路由、净收入及反例。与产业史两篇已发布文章及软件 Marketplace 旧卡保持独立边界，不改正文、系列规划、metadata 或排期。 |
| 2026-11-13 | 用户确认独立入库「AI 时代聊天与其他界面的选择」，补充手机端 AI 一级入口并存观察 | 新增 BR-20261113-02（暂定产品／待研究），保留当日产品设计讨论的原始问题：信息密度、旧对话快照与实时看板的重新登录体验、B/C 及任务差异、手机 App 新增 AI 入口但保留传统浏览。美团小团、Amazon Alexa for Shopping、Walmart Sparky 的官方机制与 DynaVis／ACL 2026 人机交互论文作为有限证据；主动 Agent、持久动态卡片等列为反证，未断言整体行业必然如此。与已发布软件操作者文章和 BR-20261101-01 区分；暂不锁定文章类型／大纲，不改正文、metadata、Series 或排期。 |
| 2026-11-13 | 用户确认 Claude Meetings 单独立项，采用新产品与成熟会议平台的产品价值对照 | 从 BR-20261009-01 拆出 Claude Meetings／腾讯会议的功能证据、同任务研究方案和授权边界，新增 BR-20261113-01（限定 AI 参会者、会中成果与会议产品价值）；原卡保留链接并继续研究广义多 Agent 工作组织。将 Claude Whiteboards／Sheets／Data 和 Claude Design 向 Artifacts 迁移作为相邻产品策略背景，不扩为未经确认的整个 Office 套件新卡；保留已发表 Design／Figma 与软件操作者文章中的判断修正。不改正文、metadata、Series 和排期。 |
| 2026-11-13 | 用户确认 AIHOT 候选 2/3：OpenAI 持久化 Agent 治理、Claude Meetings 团队协作 | OpenAI 11/12 安全部署文章归已发布企业纳管主题的 Control Room 后续证据，区分500多个持续 Agent 与数百个 OpenClaw；Claude Meetings 归 BR-20261009-01，并按用户建议与腾讯会议元宝纪要／AI 小助手／腾讯文档／MCP 做同任务对照。官方机制已核，跨平台会中协作效果与权限待实测；未新增研究卡、修改已发表正文、metadata 或排期。 |
| 2026-11-13 | 用户确认 Follow Builders 候选 2：Dan Shipper 的相同模型／数据下的判断与排序案例 | 官方 Every Podcast（11/11 发布、11/05 演讲）的多角色客户调查、400 个候选的 93% 覆盖率与前 10% 的约 60% 排序结果，作为**公司自述的单团队案例与内部实验**归入产业史系列 04「人的成长、行动与教育」，衔接已发表《AI 工作价值循环》但不重复写“判断成本”泛论；保留方法与商业结果未证边界。只更新研究待办，不新建卡、修改正式 Series Brief、文章正文／元数据或排期。 |
| 2026-11-12 | 补录朱啸虎在 ACC 2026 对 Personal Agent 的具体反方论证 | 五层质疑（秘书需求、旅游低频、国内入口、聊天替代、留存与补贴）及其可证伪条件回写既有已发表卡 BR-20260930-04；澄清该观点 2024 年已有，2026 年是更具体的重申。状态仍为已转入，不新建 ID、不修改发表文章或排期。 |
| 2026-11-11 | 用户确认 AIHOT 前三项 Blog 候选（OpenAI Businesses、Cursor Team Projects、AlphaProof Code） | OpenAI Businesses 的商家认领、专属 Agent 和聚合洞察归 BR-20260930-05 的消费交易链；Cursor Multiplayer Projects 的共享任务板、团队 Context／个人隔离归 BR-20261009-01；AlphaProof Code 的人审规格／Lean 机器验证归 BR-20261107-01。三张卡维持“可进大纲”，并保留产品覆盖、上线日期、真实转化及评测边界；不新建研究卡、不修改正文／Series／元数据／排期。 |
| 2026-11-11 | BR-20261103-03 对应 Git 文章正式发布，研究分支转为“已转入（已发布）” | 正式源稿 `docs/blog/agent-scale-git-infrastructure.md`；[公开文章](https://marktian-long.github.io/tools/blog/posts/agent-scale-git-infrastructure.html)；发布提交 `fa7664d4130e3e7586d37d72010eb920adbfee56`，GitHub Actions `42853124198` 成功。后续只在同口径负载、PR 审查时长、缺陷或回滚等新证据出现时补充，不把非阻断缺口伪装为已解决，也不重开当前文章。 |
| 2026-11-10 | 用户确认 AIHOT 后三项 Blog 候选（Control Room、Seedream 5.5、Aspen） | OpenAI Control Room 归已发表企业 Agent 纳管文章的执行层控制后续证据；Seedream 5.5 补 BR-20261101-01 的持续图像编辑与透明素材控制；Aspen 仅补已进入写作的 BR-20261103-03 研究证据池，保留 pre-alpha 和无独立生产验证限制。没有新增研究卡，也未改已发表正文、正在写作的 Git 工作稿、文章元数据或排期。 |
| 2026-11-10 | 用户确认 Follow Builders 的 Stanford CS146S 候选，并增加学生学习／教育角度 | BR-20261103-03（Git 研究卡已写作中）补真实维护者代码审查作为“审查与验收不是存储吞吐”的辅助证据；产业史系列 04 留下学生学习任务、基础训练、理解与评价方式的独立问题。两处按证据角色分工；未扩当前 Git 文章主线，未修改正在写作的 Markdown 正文、Series Brief、已发表文章或排期。 |
| 2026-11-09 | 用户确认 AIHOT 两项 Blog 候选：Meta ABTest Agent 与 AutoDNA | Meta arXiv 论文补入 BR-20261107-01，新增模型选分析路径、确定性数值及 p-hacking 风险的业务边界；Nature AutoDNA 补入 BR-20261108-01，作为湿实验执行与多仪器调度的互补证据，不冒充虚拟细胞预测或跨系统闭环已实证。两卡保留“可进大纲”的限定范围；不新建研究卡、修改正文或排期。 |
| 2026-11-09 | 用户确认 Follow Builders 两项候选：Robinhood 交易 Agent 权责独立入库，Harmonic 补虚拟细胞卡 | 新增 BR-20261109-01，聚焦内置／外接 Agent 的审批默认、资金账户、跨账户只读数据与交易责任；因跨平台治理有效性和异常处置证据缺失，状态为待关键补证。BR-20261108-01 仅补数学形式化验证 vs 生物湿实验的反馈成本对照，保留虚拟细胞为主线。不改正文、系列、metadata 或写作排期。 |
| 2026-11-08 | 选题排序加入成熟度与时间校准；复核 18 张卡的入口与状态一致性 | 9 可进大纲、6 待关键补证、2 已转入、1 已合并；4 张较早可进大纲卡被列为下次选题应主动比较的候选，而非自动升优先级。总览行序不等于排期；无新外部证据，本轮不刷新各卡核验日期或改状态，并修正系列 02 已发布后的旧工作稿指针。 |
| 2026-11-08 | 用户确认 Follow Builders 候选 1，创作／交互 BR-20261101-01 补两条实现路线 | Vercel 受约束的动态任务卡片与 Instagram Edits／Roblox Studio 的 Agent 操作专业编辑器形成对照；补官方机制和适用边界，不为两新闻另立同题，也不改文章排期。 |
| 2026-11-08 | 用户明确关注未来数年 AI for Science 的生物方向，新增 BR-20261108-01 | 虚拟细胞“预测→干预实验→反馈”的研究问题与已发表世界模型／物理 AI 一般论证存在独立增量；LabCompass 有具体体外实验，Arc 挑战与同行评审基准提示泛化困难。作者的“未来爆发点”保留为待验证假设，不将预印本或投入计划冒充临床／商业成功。 |
| 2026-11-07 | 三篇来稿回流既有分支，补强写作判断与表达保护 | 写作／AGI 选择归系列 04 的证据区；Persom 归 Memory／Harness 并交叉引用 BR-20260930-04、BR-20261010-01。保留原文链接、PDF 页码、观点分歧和未实测边界；17 卡及状态数量不变，不新增文章或改变排期。写作方法只改原有 Skill references，不另建流程或平行规范。 |
| 2026-11-07 | 状态名称与运行规则统一：SOP v41、维护规范 v1.2 | 将当前“待补证／可立项”改称“待关键补证／可进大纲”，数量不变；规定任务运行时遇到可核验公开缺口默认主动补证，外部信息缺失则留下重访条件并停止无增量搜索；不创建后台任务、不跳过大纲确认。 |
| 2026-11-07 | 全部既有卡完成一轮公开补证与状态复核；维护规范 v1.1 | 不新增平行状态，区分成文边界、阻断／非阻断缺口、责任。17 个 ID 保留：8 可立项、6 待补证、2 已发布转入、1 合并；未做真实产品实验、未批准大纲、未改发布 metadata。 |
| 2026-11-07 | BR-20260930-03 合并至两张具体子卡并保留历史 | 已发布软件操作者文章已覆盖泛产品价值；工作协调与持续编辑分别进入 BR-20261009-01、BR-20261101-01，避免重复排期。 |
| 2026-11-07 | 补证带来具体判断变化 | Jev 增加非厂商评测与反例；中美使用获得同一问卷但须限定时间与样本；Conductor 停止新注册改变实测条件；系列 04 区分已有周尺度纵向研究与未证青少年长期能力退化。 |
| 2026-11-07 | 用户确认 Follow Builders 候选 1，新增 BR-20261107-01 | 保留“模型判断、代码决策”的独立问题，不把厂商速度、成本和 KV Cache 观点升级成通用结论。 |
| 2026-11-07 | 用户确认 AIHOT 前三项 Blog 候选 | Dreaming 回流 Memory／Personal Harness；代码审查瓶颈归基础设施；Muse Spaces 归持续编辑，不新增重复正文。 |
| 2026-11-05 | 五组证据回流四卡 | Pierre、Conductor／HumanLayer、Uber、Astra／Linux、IBM CUGA 分别补原问题，保留交易阶段与实验边界，不改系列排期。 |
| 2026-11-03 | 基础设施 BR-20261103-03 从工作单位卡分出 | 交互组织与底层工作负载是独立问题；Scion、Pando、GitHub 不证明 Git 普遍淘汰。 |
| 2026-11-03 | Tesla 技术迁移限定题可立项，GenAI 保留待补证 | 迁移条件可由一手工程和外部实验讨论；组织原因及广告增量不能从报道和复合商家增长推出。 |
| 2026-11-01 | 创作／可修改界面独立；AutoFix 回流 SaaS | 新问题是持续控制与编辑；自动维护是已发布买／建判断的后续证据。 |
| 2026-10-25 | SaaS 买／建文章已发布 | BR-20261016-01 保留真实替代、全成本、复用和议价边界；发表不等于长期效果已经证实。 |
| 2026-10-18 | Personal Agent 已发布 | BR-20260930-04 转入正式文章；持续委托和净收益为主线，入口／交易价值留 05。 |
| 2026-10-16 | SaaS 正反证据入库，消费入口增加三方对照 | Swyx／Every／Archie 服务买建边界；浏览器执行、Google Cart、Shop 交易接口不是同层竞品。 |
| 2026-10-11 | 中美态度／使用独立；外卖证据回流 05 | 不以态度代替采用；不为 Bites／DoorDash 新建重复题。 |
| 2026-10-10 | 多模态系列按发布事实结项 | 01／02／04／05 已发布，03 已转出独立发表；数据工厂与游戏分别进入独立 BR 卡，不续编号。 |
| 2026-10-10 | Agent 业务价值指标独立；Personal Agent 当时转入工作稿 | Goodput 是类比而非行业标准；个人代理六款对照和付费机制已按作者要求收敛，后续已正式发布。 |
| 2026-10-09 | 工作单位、人才分别独立；拆分待办规范与记录 | 保留原问题与创建日，不因同属 Agent／组织就合并；统一四层记录和唯一当前真源。 |
| 2026-09-30 | 首次建立 01—04，随后新增 05 | [初始提交](https://github.com/MarkTian-Long/marktian-long.github.io/commit/19d738c97149261e9bf681453b3e982c19ece615)与[新增 05](https://github.com/MarkTian-Long/marktian-long.github.io/commit/a91abc44394e40a83a0785955a9f092633a1d27c)保留可核查来路；创建日不是新闻日期。 |

**维护边界。** 本文件记录研究状态与编辑选择依据，不等于已经批准的写作排期。状态名称迁移不表示全部来源重新核验；每卡按实际内容记录研究日期和访问限制。成熟题不再需要反复批准检索，仍有真实阻塞的题不伪装完成。正式文章的大纲、作者立场、必要访问授权与发布由作者决定；没有新增后台监控或实测，文章正文、metadata、分类与发布状态不因本次调整自动变化。
