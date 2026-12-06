---
category: 行业
tags: ["市场格局","决策框架"]
topics: []
concepts: ["AI 研发自加速","持久化多 Agent","数字产能","智能供给","价值捕获","竞争优势有效期","预测校准"]
share_quote: "技术进步可以加快优势的形成，也可以加快优势的消失；真正值得判断的是企业能否在不断变化的差异中持续获得足以覆盖投入的回报。"
relations: [{"slug":"ai-innovation-value-capture","type":"builds_on"},{"slug":"ai-rd-self-acceleration-rsi","type":"builds_on"},{"slug":"ai-industry-history-mechanisms","type":"builds_on"}]
review_map: {"src":"assets/images/blog/ai-acceleration-outlook/acceleration-conditions.svg","alt":"两种假设回收窗口：采用均在第 2 个月开始，原预计第 8 个月回收投入；差异在第 10 个月被替代时可以回收，在第 5 个月被替代时不能回收","caption":"假设算例，非实际企业数据。均投入 120、采用后每月增加净现金贡献 20，差异被替代后新增贡献停止；暂不计折现、残值与追加研发。AI 可能加快创新，也可能加快替代；采用、追赶和回收的相对速度决定这次投入能否收回。"}
---

# 当智能开始扩张自身供给，价值会流向哪里？

> AI 参与自身研发，可能同时加快新能力的形成、新需求的出现和旧优势的替代。真正决定产业价值归属的，不只是技术进步有多快，而是各方能否持续创造可付费的差异，以及在这些差异被追赶或替代之前获得足够的回报。

---

![2024 年预测的 2026 年最大训练集群约 100 万 H100 等效算力，与 2026 年 Colossus 2 整个数据中心约 147.5 万 H100 等效算力的量级对照](../../assets/images/blog/ai-acceleration-outlook/opening-forecast.svg "据阿申布伦纳 2024 年预测表及 Epoch AI 2026 年 11 月 23 日设施估算自绘。两者数量级接近，但设施汇总并不等于单一同步训练集群。")

2024 年 6 月，前 OpenAI 研究员利奥波德·阿申布伦纳（Leopold Aschenbrenner）发布了[关于 AI 未来十年的公开推演](https://situational-awareness.ai/from-gpt-4-to-agi/)。他认为，到 2026 年，大型训练集群可能达到百万张 H100 等效算力、约 1 GW 的规模；2027 年左右的模型有可能承担 AI 研究员的工作。两年多后，[Epoch AI 对 Colossus 2 数据中心的估算](https://epoch.ai/data/ai-data-centers/directory/colossus-2)已经来到约 147.5 万张 H100 等效算力。训练集群和整个数据中心并不是同一统计对象，但这一规模的接近，足以让人重新审视当时被视为激进的推演。

2026 年 11 月 24 日，他创办的基金 Situational Awareness LP 向投资者发出第五封股东信。[腾讯科技 11 月 29 日的报道](https://www.huxiu.com/article/4909287.html)显示，基金三季度净亏损 65%，而他对技术和商业发展的预测反而更加激进：2027 年可能集中出现相当于三个 2024 年的 AI 技术进步，2028 年可能进入超级智能阶段；2027 年底，前沿实验室的合计年化收入运行率可能超过一万亿美元。不仅如此，他还预计许多今天的高估值企业会失去原有竞争优势。

这几项判断放在一起，真正有意思的不是某个 AGI 日期。一个人如果能较早判断技术供给的变化，是否也能较早判断新市场的规模和未来的利润分配？尤其当 AI 既能帮助实验室制造下一代智能，又能帮助它的客户和竞争者做原本做不到的事，技术的加速度究竟会加强领先者的地位，还是缩短现有优势的有效期？

下文回测 2024 年的公开原文，并以 2026 年 11 月为主要观察窗口。新信完整 167 页原件尚未取得，对其内容的讨论依据腾讯科技所附图表和[公开阅信者的核查](https://news.sulat.com/2026/11/28/situational-awareness-letter/)，不把转述当成对全部原始模型的独立审计。

## 一、一封激进股东信，为什么值得认真读？

### 从数量级推演到技术时间表

2024 年，阿申布伦纳在 [Counting the OOMs](https://situational-awareness.ai/from-gpt-4-to-agi/) 中使用的不是简单的“AI 会变得更强”，而是分解增长来源。一个 OOM（Order of Magnitude，数量级）表示十倍。他估计训练计算量每年增加约 0.5 个 OOM，算法效率改善也约为每年 0.5 个 OOM。算法改善相当于在计算资源不变的情况下获得更高的有效算力，两部分在这个意义上可以叠加。除此之外，长上下文、推理时计算、工具使用和长期任务执行，会使原来受限制的模型能力得到释放；他把这类变化称为 unhobbling。

据此，他认为 2027 年达到能够承担 AI 研究员或工程师工作的能力相当可信。在 [From AGI to Superintelligence](https://situational-awareness.ai/from-agi-to-superintelligence/) 中，他又提出一个条件性情景：如果大量 AI 研究员可以持续改进算法，原本可能需要十年左右的算法进步，有机会被压缩到一年以内。也就是说，今天的 2028 年超级智能预测，并不是凭空出现的全新叙事。新的部分在于，他尝试为旧假设补上实际研究组织的运行数据，并据此外推商业收入和资产价值。

需要恢复当时的预测基线。[Epoch AI 2022 年的研究](https://epoch.ai/publications/compute-trends)已经记录了深度学习训练算力在历史上的高速增长。把已有趋势延伸到未来并不等于发现了全新的规律。阿申布伦纳的增量，是将训练、算法、能力释放、资本动员和研发反馈组合成一条可讨论、可逐步验证的时间表。

### 两年后，哪些判断得到了支持？

这不是对他全部预测的评分，而是从 2024 年公开文本中选出与新信关联最强、能够核对口径的判断。表中“方向支持”不代表精确兑现，“未到期”也不算预测正确。

| 2024 年预测或假设 | 2026 年 11 月之前的现实对照 | 评价 |
|---|---|---|
| 训练算力、算法效率持续增长，推理和工具释放模型能力 | 训练规模继续扩大；[OpenAI 研发报告](https://openai.com/index/research-acceleration-jagged-frontier/)显示 Agent 已进入真实研究工作 | 方向有支持，算法效率的精确倍数尚不能独立回测 |
| 2026 年百万 H100 等效训练集群、约 1 GW、数百亿美元 | [2024 年原始预测表](https://situational-awareness.ai/racing-to-the-trillion-dollar-cluster/)；[Epoch 设施估算](https://epoch.ai/data/ai-data-centers/directory/colossus-2)约 147.5 万 H100e、1.246 GW IT 功率、472 亿美元估算成本 | 量级接近；整个设施不等于同步训练集群，估算成本不等于审计开支 |
| 2026 年全球年度 AI 投资约 5000 亿美元 | [IEA 2026 年报告](https://www.iea.org/reports/powering-artificial-intelligence/executive-summary)预计大型云与数据中心运营商当年资本开支超过 7000 亿美元 | 资本动员方向有较强支持，统计范围和全年实绩未闭合 |
| OpenAI 2024 年末至 2025 年初约 100 亿美元年化收入 | [Reuters](https://www.reuters.com/business/media-telecom/openais-annualized-revenue-hits-10-billion-up-55-billion-december-2024-2025-06-09/)报道 2024 年 12 月约 55 亿美元，2025 年 6 月达到 100 亿美元 | 数量级兑现较晚 |
| 2026 年前后 Google 或 Microsoft 的 AI 产品年化收入达千亿美元 | [Alphabet 三季度业绩会](https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/)提供云业务及 AI 收入线索，云业务总收入不能换算为同口径 AI 产品年化收入 | 仍无法确认 |
| 开放模型将更难与前沿竞争 | [Epoch 2026 年 5 月研究](https://epoch.ai/data-insights/open-closed-eci-gap)观察到最强开放权重模型平均落后约四个月 | 持久、巨大的技术鸿沟这一推论受到挑战；不代表原文较弱的措辞已被完全证伪 |
| 2025—2026 年超过许多大学毕业生、2027 年达到 AI 研究员级能力，随后出现智能爆炸 | [Epoch 的真实工作评估](https://epoch.ai/publications/how-good-are-fable-5-2-and-gpt-6-2-astra-at-real-work)所测模型并未普遍达到员工直接发表的标准；[METR](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/)及实验室数据支持研发辅助加速 | 部分前置条件成立；完整岗位能力与核心时间表尚未兑现 |

国家级动员也是其 2024 年判断的一部分。[美国能源部 Genesis Mission 一周年材料](https://www.energy.gov/undersecretaryforscience/genesis-mission/genesis-mission-one-year)显示，国家科研平台与计算资源合作已经推进，但这和国家接管或独占 AGI 研发并不是一回事。同样，2028 年和 2030 年的巨型集群还没有到原预测期限。

到这里，历史记录给出的信号并不平均。他在算力、Agent 和研发组织变化这些与技术供给直接相关的问题上，判断有较强的现实支持；商业规模的兑现进度则更复杂，对技术终局的核心预测还没有走到检验期限。基金盈亏属于另一种结果，不能给这些不同预测统一打分。

**可信度应当沿着已经验证的机制向后传递，而不是从一个人的历史成绩直接传递到所有新结论。** 新信最值得检验的地方，正是他从技术供给出发，跨过工作市场、企业收入、竞争优势和资产价格的几段推导。

## 二、智能正在参与扩张智能的供给

### 两条研发反馈为什么会改变生产能力

新信将反馈分成软件和物理两部分。按[报道及所附两条 RSI 循环图](https://www.huxiu.com/article/4909287.html)，第一部分通过写训练代码、设计和运行实验、优化算法与训练流程，使同样的硬件产生更强的模型。更强的模型再进入下一轮研发。第二部分从 2028 年起设想 AI 参与芯片设计、半导体工厂及数据中心建设，机器人进入建设和维护，从而进一步改善实际算力供给。前者已有一定现实依据；后者需要跨越设备、材料、现场反馈、施工和资本等约束，仍主要是预测。

这种反馈不是 AI 首次创造的机制。[计算机历史博物馆的 EDA 史料](https://www.computerhistory.org/siliconengine/computer-aided-design-tools-developed-for-ics/)记录了用计算机辅助集成电路设计、检查和仿真的历史，[Google DeepMind 的 AlphaEvolve](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/)也给出了较近的例子：AI 在可评价的算法和工程任务中寻找改进，包括芯片设计与 AI 训练相关优化。区别在于，如果同一种可扩展的智能不仅提供工具，还能参与假设、实验、分析和系统重构，它就有机会同时改变更多研发投入的效率。但有反馈不等于反馈会无限增强。[Bloom 等人对研究生产率的研究](https://jenni.uchicago.edu/econ341/readings/Bloom_Jones_VanReenen_etal_2020_AER_v110_n4.pdf)估计，1971 至 2014 年维持摩尔定律所需的研究投入不断增加，相应研究生产率明显下降。技术成果持续增长，可以和寻找新成果越来越困难同时存在。

现阶段更有说服力的证据来自[METR 2026 年 11 月的高访问度评估](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/)。研究者估计，Anthropic 自 2025 年 10 月以来特定能力指数 AECI 的进步速率约是此前的 1.9 倍，95% 置信区间为 1.5—2.8 倍。他们认为当前加速的重要来源可能是广泛使用 AI 开展研发，不过归因不确定，关键内部证据有相当部分被删节。这里衡量的是同一能力量尺上单位时间内的进步，不是模型“聪明程度”翻倍，更不是整个研发组织生产率的统一倍率。

不同研发投入的变化也不一样。[Anthropic 11 月 2 日的 S-1/A](https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/anthropicpbc-sx1ax1.htm)披露三季度工程师人均每日代码贡献量已达到 2024 年平均日水平的 45 倍以上；[OpenAI 11 月 18 日的报告](https://openai.com/index/research-acceleration-jagged-frontier/)称截至 10 月 18 日的四周，活跃实验者人均记录的实验量约为 2025 年基线的 1.68 倍。前者是代码、后者是实验，且来自不同机构，不能据此计算一个转化比例。阿申布伦纳自己也考虑了这一点，认为写出约 50 倍代码可能只增加约两倍实验，因为实验仍受 GPU 和研究判断制约。他据此估计算法进步已加速到约 2—3 倍，综合硬件扩张后总体技术进步约为 1.5—2 倍；这是投资者的模型估计，不是由上述两组数据直接算出的实测结论。

一个规模较小的[METR 固定研发任务试验](https://metr.org/notes/2026-11-30-measuring-ai-uplift-on-a-fixed-research-task/)让这个区别更具体。研究者将开发者分为两组，优化同一个模型微调脚本，每组有效样本各 7 人。较新模型辅助组达到旧模型辅助组八小时成果所需的主动人类时间，点估计对应约 1.81 倍速度优势，但置信区间 0.98—3.70，未达到统计显著。两组计算支出也不同；在相近计算支出下估计结果差距较小，计入人工时间后，经济比较又发生变化。这项试验并不是整个实验室的生产率测量，却很好地说明，研究提速、减少人类时间和降低计算费用不一定是同一件事。

新信据此给出 2027 年技术进步的情景范围：以 2024 年的能力进步为一单位，第 20、第 50 和第 80 百分位分别约为 1.8、3.0 和 6.2。它还外推 2027 年 11 月约 95% 的模型研发任务达到完全自动化水平。[Anthropic 的研发自动化指数](https://www.anthropic.com/institute/measuring-pace-of-ai-development)截至 2026 年 8 月显示，约 26% 的被测任务达到 AI 主导、人在监督的 AL4，尚无被评为完全自主 AL5 的任务；报道中的 AL5 曲线也注明是一个假设，而非对已有 AL5 观测的拟合。OpenAI 在 3—10 月内部研究任务中的 2—4 小时自主成功率从约 23% 上升到 46%，4—8 小时任务从约 13% 到 35%，这支持能力边界正在移动，但并没有证明全年研究任务会以同样斜率达到 95%。关于方向、结果和评价标准的判断权，[此前的 RSI 文章](https://marktian-long.github.io/tools/blog/posts/ai-rd-self-acceleration-rsi.html)已经讨论过，这里不再将自加速误作完整自治的证据。

### 行业整体进步更快，领先者就一定领先更久吗？

研发提速还留下了一个商业问题：实验室的相对优势也会扩大吗？产业整体的能力进步，并不直接回答两家企业之间的差距。

设想两家实验室原本每半年分别取得 10 和 8 个单位的能力进步。AI 研发工具让它们都增加同样的绝对进步量，行业增长更快，差距的变化却没有改变；如果领先者依靠独占的内部研究工具、算力和反馈获得更大增益，差距可能扩大；如果落后者更容易借助公开研究和成熟方法追赶，差距也可能缩小。这个算例仅说明比较关系，不代表模型能力可以按这样的数字直接测量。

要让领先持续，企业需要把当前领先转化为下一轮研发中难以复制的投入，或者以比竞争者更低的成本获得相近的研究结果。研发循环不是只有代码和模型：大量真实使用会暴露新的失败场景，产品团队可能积累工具环境、验证方式和任务反馈，企业订单可能帮助获得资本和算力，研究成果又能改善下一代产品。[Anthropic 的申报文件](https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/anthropicpbc-sx1ax1.htm)描述了类似的研发与企业部署反馈，并将多芯片、多云策略和计算效率视为竞争条件。这些是公司对经营机制的陈述，尚不足以证明整个循环的每一条因果边已经成立，更不代表客户数据都可以用于训练。

这是一种不同于只维持一代模型性能领先的假说：如果每次取得的新能力都可以更快商业化，并反过来改善下一轮研究，那么某代产品的领先时间即使很短，企业仍有可能通过持续更新保留竞争优势。

不过，[OECD 2026 年 AI 市场报告](https://www.oecd.org/en/publications/artificial-intelligence-markets_d531d73f-en/full-report.html)给出了反向信号：以模型质量和价格共同定义的经济前沿存在明显轮换，领先位置往往只持续数月；市场虽然面临集中风险，技术前沿竞争依然活跃。单一模型领先的时间，和企业在实际任务中拥有更好的性能成本比、继续取得付费客户的时间，并不是同一个量尺；企业客户也不一定随榜单变化立即更换供应商。它提示我们应该分别观察：单代产品差距、追赶成本、研究成果扩散，以及企业把新能力转成客户关系和下一轮研发资源的速度。

**研发自加速能够推动整个行业变强；只有相对改进、能力扩散和商业反馈的条件持续有利于一家企业时，它才可能成为该企业的动态创新优势。** 下一步的问题是，每次模型变强，到底能为这套循环增加多少市场需求和经济回报？

## 三、当智能可以持续工作，市场会如何扩张？

### 需求不再只是增加用户数

阿申布伦纳对万亿美元收入的推演很大程度上依赖技术能力与商业需求之间的关系。按[股东信报道第 7—10 页](https://www.huxiu.com/article/4909287.html)，他认为当时买方对 Anthropic 2027 年末收入的估计约为 1200 亿—2000 亿美元，只相当于计入了 0.3—0.6 个常规年份的 AI 技术进步；如果真实进步是三个 2024 等效年，历史上的能力—收入关系就可能指向大得多的市场。这个推算有两条路径。

第一条是需求的广度。编程之外，法律、金融、咨询、研究、设计和管理等工作也可能进入可自动化范围。信中以约 30 万亿美元的全球白领工资总额作为参照。如果其中一小部分支出转向 AI，就可能形成极大的市场。但工资池是一种潜在价值参照，不是模型公司的可直接占有收入。它隐含了任务可用、组织采用、责任转移及付款比例等多个条件。

第二条是需求的深度。高度持久化多智能体系统（Highly Persistent Multi-Agent，HPMA）并不是一个员工多开几个聊天窗口，而是由管理 Agent 协调大量执行 Agent，跨越数日乃至数周，持续推动一个目标。阿申布伦纳设想市场研究、开发、数据分析和运营等部门持续工作、交换信息。购买对象有机会从短时间的软件使用权变成可调度的数字工作能力。他用约 5 万名高强度使用者、每名每年约 2000 万美元的用量，推得一万亿美元的年化收入。

为什么这一设想值得认真看？[OpenAI 的内部研发观察](https://openai.com/index/research-acceleration-jagged-frontier/)已经出现高强度使用：其研究组织平均每人每日约使用 5.7 个 Agent-days，预训练与后训练团队约 8 个，一个 Agent-day 按八小时运行时间计算。这不是同等产出的员工数量。10 月内部研究人员每日 Agent 使用的公开 API 标价折算中位数约 2400 美元，90 百分位约 23000 美元，仍是标价折算而非实际外部客户付款。报道所附基金 Claude 支出图则是另一种数据：过去 30 天支出折年在 10 月 30 日约达 2300 万美元、11 月 18 日约 1800 万美元；这是基金整体的实际短期用量折算，不是其中某个人已支付整年的账单。

这里可以用一组更接近真实交易的证据校准：[Anthropic S-1/A](https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/anthropicpbc-sx1ax1.htm)显示，截至 2026 年 9 月末，过去十二个月为公司贡献至少 10 万美元收入的客户超过 11,900 家，一年前超过 950 家；其中约 250 家客户的十二个月收入贡献达到至少 1000 万美元。高用量客户已经存在，但这里的统计单位是公司申报口径下的客户，不是独立研究者，不能直接与 5 万名个人各自消耗 2000 万美元的情景相除。公司同期未经审计的九个月收入中，按量收入约 263.06 亿美元，订阅收入约 69.36 亿美元，说明按量和订阅可以同时构成真实商业收入。

从一个人发出指令到一组 Agent 持续推进工作，还有一个重要变量：可委托的任务是否能够真正被组织起来。[OECD 的 25 个组织访谈](https://www.oecd.org/en/publications/agentic-ai-in-organisations_1257a26f-en.html)没有观察到受访组织让 Agent 完全不受限制地自主运行，较常见的应用仍是可验证、可逆、或有监督检查点的工作。比如企业并不能因为采购了更强的模型，就直接赋予它支付、对客签约或生产系统写入的权限。[此前关于企业 Agent 工作组织的讨论](https://marktian-long.github.io/tools/blog/posts/multi-agent-work-organization.html)已区分服务对象、任务与执行能力；在此更重要的是，权限、协调和专业责任最终决定有多少数字工作能力可以长期购买和使用。

供给变强会使更多工作进入候选，但市场真正扩大，要看客户有没有新增的合格产出、是否愿意为它付费。[Agent 业务价值测量](https://marktian-long.github.io/tools/blog/posts/agent-business-value-measurement.html)所讨论的真实交付和归因，在这里不只是产品评价问题，也是市场收入外推的前提。

### 单位智能更便宜，为什么总支出还可能增长？

前沿实验室可以让不同代际、不同任务承担不同的商业角色。[报道](https://www.huxiu.com/article/4909287.html)中，阿申布伦纳将前沿实验室比作持续改进发动机的制造商，而不是购买发动机经营航线的航空公司：上一代模型可以逐渐廉价，但下一代能力可能不断打开新任务和新市场。因此，他认为领先实验室可能不断创造新的付费差异，而不是随着上一代产品商品化一起失去价值。

这项判断需要区分两个同时发生的过程。[Epoch AI 2026 年 9 月研究](https://epoch.ai/publications/the-plunging-price-of-thought)在选定的五类评测上估计，自 2023 年以来达到同等表现的最低推理价格平均每季度下降约 47%。[OECD 的文本模型质量调整价格研究](https://www.oecd.org/en/publications/artificial-intelligence-markets_d531d73f-en/full-report.html)也显示，2024 年 1 月至 2026 年 4 月价格指数下降近 80%。这些数据衡量已有能力的取得成本，不代表复杂任务的全流程成本按照同一比例下降。新能力如果释放了更长任务、更大工作量和更高价值的需求，客户仍可能增加总预算。

反过来，已有工作的价格降低，也可能把效率收益留给客户，而不变成供应商新增收入。一个非常直观的对照来自[OpenRouter 11 月 26 日的付费使用报告](https://openrouter.ai/blog/insights/is-jevons-paradox-holding/)：以 2026 年 1 月初一周为基期，Token 量约为年初的 44 倍，总支出约为 7.6 倍，平均 Token 价格下降约 83%；从 10 月初到报告时点，支出增长已明显放缓。三者存在算术关系：44 倍的用量乘约 17% 的平均价格，得到约 7.5 倍支出，和报告的近似数值一致。

如果客户过去每月花 100 元做工作，现在单价降低一半、用量增加两倍，总支出不变；如果用量增加四倍，总支出则翻倍。如果每单位用量获得的合格结果相同，前一种情况中客户获得了更多工作而供应商收入不变，后一种情况才扩大供应商的收入池。客户是否真正获得更多经济剩余，还要比较这些工作的支付意愿、完整成本和使用价值。若每单位工作还需要更多推理、更长上下文或更多审核，同样的 Token 又可能对应不同的合格产出。

OpenRouter 报告还按季度计算了用量和平均价格的对数变化之比，从年初约 5.4—5.5 降至三季度约 1.6、四季度截至 11 月 16 日约 1.2。报告本身也提示，历史上曾在模型更新之间出现类似放缓。样本只包含该平台付费流量，排除免费模型、使用自有密钥等用量，而且模型组合和需求同时改变。这不构成因果意义上的全行业需求价格弹性，却足以否定一种机械外推：Token 越多，模型公司收入就必然按同一倍数增长。

因此，万亿美元预测不仅需要“技术进步三倍”这一个假设，还要验证需求广度和深度的增加是否足以抵消已有能力的降价，以及新增任务的商业化是否足够快。据[Refine 对原信的页码级审阅](https://www.refine.ink/blog/situational-awareness-lp-q3-2026-letter)转述，无采用滞后的简单模型得到约 6.3 万亿美元收入，而加入约半年的采用滞后后约为 2 万亿美元，信中基准预测又进一步下调。由于完整公式未取得，不能独立复算这些数字；它们提示的敏感性值得注意：即使采用完全相同的技术速度假设，商业实现的时间不同，收入外推也可能相差很大。

### 万亿美元收入又不等于万亿美元价值

即使模型公司的收入如预测增长，还需要再问它获得的回报。新信对 Anthropic 的盈利能力很乐观，据[媒体转述](https://www.huxiu.com/article/4909287.html)，信中估算推理业务毛利率约 86%，计入训练算力成本后的利润率约 42%，并认为其已经实现正自由现金流。这些口径的完整计算未能独立检查。

相比之下，[同年 11 月的 SEC 申报文件](https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/anthropicpbc-sx1ax1.htm)给出了可直接对照的公司中期经营口径：前九个月收入为 332.42 亿美元，GAAP 经营亏损为 12.60 亿美元，调整后经营利润约 40.81 亿美元。公司并非只有推理服务成本，还包括训练与研发、算力及基础设施承诺、销售和其他经营费用。不同期间、成本定义、调整项和现金流口径会产生不同结果，不能拿一项推理毛利率直接代替公司整体利润。前述[价值捕获文章](https://marktian-long.github.io/tools/blog/posts/ai-innovation-value-capture.html)已区分客户收益、企业经营回报和市场估值；在智能快速进步时，新增的难题是每一代模型创造收入的同时，也需要投入下一代研发，并面对上一代能力降价。

**智能供给扩大既可能解锁新需求，也可能加快旧产品价格和优势的折旧。** 两条路径同时存在，所以使用量、收入和利润可以分别变化。接下来才有条件判断：新增需求究竟由谁承接，谁又能从中获得超过竞争性成本的回报？

## 四、供给扩大之后，谁掌握新的稀缺性？

### 为什么同一轮技术进步会产生相反的竞争结果

不妨先把“稀缺”与“能够获得收益”分开。某种资源很重要，并不意味着某家公司拥有定价权；某家公司获得收入，也不意味着收入足以覆盖持续投入。互补资产、替代选择与资源承诺的基本机制，[此前的文章](https://marktian-long.github.io/tools/blog/posts/ai-innovation-value-capture.html)已经建立。这里要进一步看，AI 会不会同时改变一项优势的形成速度和它被替代的速度。

| 竞争位置 | 能留下回报的机制 | AI 同时可能怎样改变条件 |
|---|---|---|
| 前沿模型实验室 | 持续创造客户愿意付费的新能力，利用研究与产品反馈改善下一轮创新 | 也让其他实验室获得更好的研发工具；已有能力降价，持续训练及部署支出仍可能很高 |
| 芯片、存储、云、能源与数据中心 | 供给一时无法快速增加，客户为可用容量、性能和交付时间付款 | 能效提高、替代硬件、扩产或更快建设会缓解稀缺，也可能被新负载反向抵消 |
| Agent 与分发平台 | 控制任务协调、记忆、权限、接入和交易入口，降低完成工作或搜索交易的成本 | 跨模型调用、互操作、数据可携带性使切换更容易；新 Agent 也可能成为新的中介 |
| 行业应用和在位企业 | 在真实客户关系、系统状态、知识、验证、责任和分发中实现有效结果 | 通用智能能削弱既有实现的难度，也能帮助原企业强化互补资产；客户可能自行承接部分工作 |

这些并不是互斥的公司分类。一家模型公司可以经营 Agent 平台，一家应用企业也可以掌握独占工作反馈。更重要的是，四种机制都是生产者可能保留回报的条件，而客户因为价格下降或选择增加获得的收益属于另一层价值分配，不应与生产者的经济租金混在一起。

### 基础设施的稀缺性，也会被智能的供给改变

这正好能够解释股东信里看似矛盾的投资叙事：一方面看好存储、能源和算力服务，另一方面又认为包括芯片设计和制造巨头在内的传统企业可能失去现有优势。

按[报道第 10—14 页](https://www.huxiu.com/article/4909287.html)，阿申布伦纳对 SK 海力士、铠侠和闪迪的关注来自工作负载结构的变化。更多推理和持续 Agent 工作可能需要更多上下文、状态、中间数据，增加内存容量、带宽与存储需求。高带宽内存（HBM）、DRAM 与 NAND 闪存承担的工作并不相同；将中间状态移到较低成本的存储是否划算，还取决于访问频率、延迟、吞吐和系统架构。不能从存储需求变大直接推出任何一种芯片的价格长期上涨。对 Bloom Energy 现场供电以及 Fluidstack、Nebius、IREN 等计算服务的兴趣，则与电网接入和数据中心的建设周期相联系。[IEA 的研究](https://www.iea.org/reports/powering-artificial-intelligence/executive-summary)支持电力接入、设备等存在现实供给约束，但未来约束在哪个地区、哪类硬件持续多久，需要看实际扩建和需求。

信中的定价逻辑更激进：据报道，他把计算资源所支撑的收入从过去每千瓦时约 1—2 美元，推到虚拟实习生工作阶段的 5—10 美元，再推演高水平专业工作可能产生数百美元，并给出 2029 年现货算力价格约 26 美元/千瓦时、对比其估计市场约 1.66 美元/千瓦时的情景。这是按耗电量折算的计算服务价格，不是电价。计算服务能够支撑多少经济价值，与客户会支付多少算力价格，也不是同一变量。若每单位计算的产出价值增加，而供给增长得更快，客户仍可能拥有更多替代选择，算力供应商的回报不一定同步增加。

这使前文的两条研发反馈具有了商业意义。算法改进可能减少完成同一任务所需的计算量，也可能创造消耗更多计算的新任务；物理层的改进可能最终降低芯片设计、制造和设施建设的成本。假如两类反馈都发生，今天的上游瓶颈可能被明天的技术进步削弱。决定基础设施机会的不是“算力永远重要”，而是当前需求增长、可替代供给以及资产的有效使用期之间的关系。

[产业史母篇](https://marktian-long.github.io/tools/blog/posts/ai-industry-history-mechanisms.html)已经讨论过瓶颈迁移和资源消耗反弹。这里再往前一步：当需求和供给都受同一种技术进步影响时，不能只在需求侧假设超级智能发生，却把供应商的成本、竞争者和产能扩张能力冻结在今天。

### 产业的进入门槛下降，为什么规模化优势仍可能存在？

持久 Agent 也会影响交易与工作入口。一个可以持续代表客户完成任务的系统，可能不再要求用户亲自打开原来每个软件产品；它能按目标选择模型、工具、服务商和交易渠道。但这个变化并没有消除工作所需的数据、授权、权威业务状态、验证和责任。

[OECD 的 Agent 竞争研究](https://www.oecd.org/en/publications/competition-and-agentic-ai_d1a3ee15-en/full-report/component-6.html)指出，使用第三方模型可以降低开发 Agent 的初始门槛，不过规模化还依赖客户触达、分发、关键数据与系统接口。持续服务产生的用户偏好、历史和配置，如果难以导出和迁移，可能提高切换成本；如果能被其他供应商复用，同样的信息积累就未必成为原平台的排他优势。[此前关于 Agent 交易协调权的文章](https://marktian-long.github.io/tools/blog/posts/agentic-commerce-transaction-control.html)已经讨论过入口、交易和收益不必归同一主体。此处新增的是速度问题：通用智能越容易获得，独立平台越容易利用它进入市场，同时原平台也可能利用 AI 更快补齐能力。谁先发布一项功能，不足以判断客户关系将留在哪里。

在位企业面临的也是这种双向变化。阿申布伦纳举 NVIDIA 的芯片设计和 CUDA 生态、ASML 的光刻技术、微软的办公与操作系统、苹果的硬件与应用商店、药企专利等为例，认为智能提升可能逐步削弱这些企业的原有优势；台积电则可能在近端获利而在更长期受到 AI 参与工厂建设的冲击。把这些例子归在一起是因为它们共享一个假设：当原来昂贵、难以复制的技术和知识可以更便宜地获得时，原拥有者的超额回报可能受到影响。但代码实现、设备工艺、药物发现、临床验证和客户关系的复制成本显然不能用同一个速度描述。即使智能可以复制设计知识，也需要独立检验制造能力、材料、真实反馈与法律责任；即使 Agent 绕过一个界面，底层仍可能需要该企业提供的服务。

而且，在位企业也可以买到和部署智能。[NBER《Firm Data on AI》2026 年 10 月修订摘要](https://www.nber.org/papers/w34836)显示，七国近 9,000 名高管的调查中，78% 的企业使用 AI，支出却高度集中，约 2% 的企业贡献超过一半总支出。受访高管报告过去三年 AI 对劳动生产率增长的贡献相对有限，并期待之后更大。这是自报调查，不是竞争优势或生产率的独立因果测量，但能看见不同企业使用强度的差异。

[关于 AI 与组织资本的工作论文](https://www.nber.org/papers/w35684)使用上市公司的 AI 技能就业结构与组织资本代理指标，提供了企业吸收 AI 的能力可能不同的证据。结合[软件交付研究](https://doi.org/10.3386/w35275)中代码提交量增幅远大于发布量增幅的结果，可以更准确地理解这种差异：技术上能够做出软件，与组织能够连续交付、获得客户和积累业务反馈，是不同生产条件。后者并非永远无法加速；新一代 Agent 也可能直接帮助改善审查、测试和部署，[两家实验室重构 Git 基础设施的案例](https://marktian-long.github.io/tools/blog/posts/agent-scale-git-infrastructure.html)说明 AI 可以同时增加旧系统负载和降低部分重构成本。相反，假如组织知识、真实用户需求、责任、市场反馈的积累更慢，功能复刻门槛下降也不必然带来实际竞争优势。

在[软件买与建的讨论](https://marktian-long.github.io/tools/blog/posts/ai-saas-build-vs-buy.html)中，客户和供应商都可以使用 AI。这一点同样适用于整个产业：智能不是天然只属于挑战者的工具。它究竟削弱还是强化一家在位企业，要看哪些资产被变得容易复制，哪些资产因此能更高效地使用，以及竞争者能否获得相近条件。不能简单预定新进入者或老企业获胜。

### 从优势的强度，转向优势能够持续多久

信中最极端的推演是标普 500 许多公司可能失去很大一部分现有价值，并进一步讨论债券、房地产与黄金。其理由分别涉及真实利率变化、机器人降低建造成本，以及远端小行星采矿改变物质稀缺性的情景。阿申布伦纳还以《蒙娜丽莎》为例，认为其价值来自独特的文化历史和社会共识，无法仅靠更强的生产能力复制。这不是对这些资产当前价值的实证回测，更不是认定它们中的某类一定能保值；但它提供了一个把“能生产相似东西”与“能复制真实价值”区分开的视角。

他的资产选择原则由此变得连贯：在某种稀缺性消失之前收回资本，或寻找不容易被未来技术替代的独特资产。问题是，能够发现稀缺性不等于有机会收回投入。

把这条原则放到企业创新上，可以用一个简单的回收窗口说明。假设一家公司投入 120 开发一项差异化能力，客户在第 2 个月开始采用，采用后每月多产生 20 的净现金贡献。若暂不计折现、残值与追加研发，则第 8 个月累计新增贡献达到 120。如果竞争者在第 10 个月才提供可信替代，这一次创新可能回收投入；如果第 5 个月原有差异便被竞争消除，且新增净贡献从此停止，则只能收回 60。这里的贡献指相对于替代方案的新增净现金，不是公司的总收入或总利润。

![两种假设回收窗口：采用均在第 2 个月开始，原预计第 8 个月回收投入；差异在第 10 个月被替代时可以回收，在第 5 个月被替代时不能回收](../../assets/images/blog/ai-acceleration-outlook/acceleration-conditions.svg "假设算例，非实际企业数据。均投入 120、采用后每月增加净现金贡献 20，差异被替代后新增贡献停止；暂不计折现、残值与追加研发。AI 可能加快创新，也可能加快替代；采用、追赶和回收的相对速度决定这次投入能否收回。")

这不是要求每次产品更新必须单独完成财务回收，基础研发和共享平台往往能在多个后续产品中复用，企业也可能在旧差异消失前推出新的差异。它说明的是一个更具体的比较：技术形成新差异的速度、竞争者提供可信替代的速度、客户采用与付费的速度，以及投入回收的时间，相互影响但并不相同。

如果 AI 同时加快创新和客户采用，回收可能提前；如果它主要加快模仿，而客户的采购、验收及回款周期没有变化，实际可赚取差异化回报的窗口反而缩短。模型厂商可能通过一代接一代的新能力续上窗口，也可能因为训练和基础设施承诺越来越重，在收入增长中承担更高风险。对于算力企业，类似的比较则发生在建设周期、需求保持期、产能利用率和设备经济寿命之间。

历史上的产业扩散也没有固定的等待常数。[Fiszbein 等对美国电气化的研究](https://www.nber.org/papers/w28076)显示，具备较有利供电条件的地区能够较早获得生产率收益。AI 可能比过去更快建设配套工具和流程，但这种能力是否有效地缩短了客户的采用期，仍需要在具体任务和组织中观察。不能从模型研发的速度直接推断整个产业的利润窗口也同样移动。

**技术进步可以加快优势的形成，也可以加快优势的消失；真正值得判断的是企业能否在不断变化的差异中持续获得足以覆盖投入的回报。**

## 五、怎样判断价值会留在哪里？

回到股东信，研发加速、新需求、稀缺资产和企业优势变化并不是一组可以同时成立或同时失败的赌注。它们依赖的前提各不相同。一个具体预测获得支持时，要问它究竟让后续哪一段推理更可信，又有哪些新的前提没有随之得到验证。

| 新信中的判断 | 截至本文观察窗口的判断 | 未来真正改变判断的证据 |
|---|---|---|
| AI 研发继续自加速 | 有较强现实依据，但能否持续复利尚未证明 | 固定量尺的能力进步速率、有效实验与自主研究贡献 |
| 2027 年约三个 2024 等效年 | 较继续加速的方向判断更不确定 | 可比能力量尺、研究资源、实验瓶颈与实际速率 |
| 2027 年研发任务大面积完全自动化，2028 年出现超级智能 | 高影响情景，尚无足够依据确定时间表 | 完整研究闭环、研究方向与结果判断、持续可靠性和实际计算投入 |
| HPMA 扩大可委托任务与使用强度 | 内部研发使用与高支出客户提供信号，广泛组织采用未证 | 真实任务验收、权限与协调成本、外部客户续用及实付金额 |
| 2027 年底前沿实验室合计年化收入超万亿美元 | 需要额外的大规模需求、采用和价格假设；置信度低于技术方向 | 同口径收入运行率、客户扩张、单位价格、盈利与资本承诺 |
| 2028 年起物理层反馈明显加速 | 设计优化有先例，整体建设与供给提速仍是远端情景 | 芯片验证、量产、实际工厂与设施工期、资本和电力接入 |
| 2029 年现货算力约 26 美元/kWh | 具体价格路径可信度低于供给约束的方向 | 同口径现货成交价格、有效产能、负载结构与替代技术 |
| 大量既有企业优势及资产价值折旧 | 值得压力测试，无法从技术预测直接确定终局 | 实际替代成本、客户选择、在位企业反向适应与持续净回报 |

这里不提供个人命中率或假定模型精确的主观概率。真正可以带走的判断，是把企业优势放进技术持续变化的时间里，看四种不同速度怎样影响结果。

例如，假设一个面向金融机构的 AI 质检服务目前依靠较复杂的提示词、规则与多轮调用提升某类判定的准确率。下一代模型可能让其中部分实现变得更简单。若产品价值主要来自弥补当前模型缺陷，竞争者也能用新模型获得类似质量，原有功能的差异可能很快缩小。若它能够将真实业务对象、合规口径、授权、权威数据、人工裁决、异常复核及历史反馈组织起来，使模型升级后更经济地满足相同验收要求，它才有机会在能力普及后继续创造价值。客户自建与其他供应商都必须按同样的任务范围、质量和责任比较；沉淀的数据如果属于客户且容易迁移，也不能直接算作服务商自己的壁垒。

实际产品判断因此可以比“哪个模型更强”多做几步。先核对技术改善是不是确实打开了高价值的任务；再判断竞争者或客户的可信替代何时出现，客户组织能否在这之前完成采用和验收；最后核算可复用的投入、持续调用和维护成本，比较在不同追赶速度下能否取得足够的净收益。如果新模型能够减少原有交付成本，却同时让客户更易自建，那么究竟该扩张产品范围、降低收费、还是投资更长期的业务能力，答案要看实际的净贡献与替代变化，不是单凭模型升级决定。

基金自身的经历也给这套分析提供了一个路径上的反例。按[报道](https://www.huxiu.com/article/4909287.html)，Situational Awareness 在 2026 年 7 月出现 67% 的月度回撤、三季度净亏损 65%；此前约 1.6 倍多头与 1 倍空头的安排未能提供预期保护，迫使基金平掉空头、出售部分多头并重建风险管理。技术方向可能最终正确，参与者却可能在达到预想结果之前承受不住融资、承诺和流动性风险。这不是预测失败的充分证据，也不是任何具体资产配置建议；它提醒我们，结果和到达结果的路径必须分别检验。建设产品时同样需要区分可随证据调整的实验，与一旦启动就必须长期承担的资源承诺。

2024 年的公开预测已有一部分现实对照，2026 年的新信又提供了值得持续检验的技术、需求和价值假说。但更长期的认知并不依赖某一个人给出正确年份。AI 的特殊之处，是它既可能改变生产下一代技术的过程，又可能改变生产者和购买者所面对的选择。如果供给、需求与替代同时移动，今天的稀缺性就只能作为阶段性的起点，不能提前决定终局。

面对这种变化，与其只寻找一个永远不会被 AI 替代的东西，不如判断怎样随着能力提升持续创造真实的差异，哪些必要条件仍然需要积累，以及能否在它们发生下一次变化以前取得足够回报。这才是从技术加速推到价值分配时，值得持续验证的问题。

## 参考资料

### 2024 年原始预测

- [Leopold Aschenbrenner：From GPT-4 to AGI: Counting the OOMs](https://situational-awareness.ai/from-gpt-4-to-agi/)
- [Leopold Aschenbrenner：From AGI to Superintelligence](https://situational-awareness.ai/from-agi-to-superintelligence/)
- [Leopold Aschenbrenner：Racing to the Trillion-Dollar Cluster](https://situational-awareness.ai/racing-to-the-trillion-dollar-cluster/)

### 2026 年股东信公开转述与媒体报道

- [腾讯科技，2026-11-29：爆仓的“AI股神”写了一封167页的长信（虎嗅转载）](https://www.huxiu.com/article/4909287.html)
- [JP Caparas，2026-11-28：股东信核查（阅信者分析，非原信）](https://news.sulat.com/2026/11/28/situational-awareness-letter/)
- [Refine：Situational Awareness LP Q3 2026 Letter（产品方的审阅案例，非同行评审）](https://www.refine.ink/blog/situational-awareness-lp-q3-2026-letter)
- [Reuters，2025-06-09：OpenAI annualized revenue hits $10 billion](https://www.reuters.com/business/media-telecom/openais-annualized-revenue-hits-10-billion-up-55-billion-december-2024-2025-06-09/)

### 独立研究与行业数据

- [Epoch AI：Compute Trends Across Three Eras of Machine Learning，2022](https://epoch.ai/publications/compute-trends)
- [Epoch AI：Colossus 2 数据中心估算（2026 年 11 月快照）](https://epoch.ai/data/ai-data-centers/directory/colossus-2)
- [Epoch AI：开放权重与闭源前沿的能力差距，2026-05](https://epoch.ai/data-insights/open-closed-eci-gap)
- [Epoch AI：How good are Fable 5.2 and GPT-6.2 Astra at real work?，2026-11-17](https://epoch.ai/publications/how-good-are-fable-5-2-and-gpt-6-2-astra-at-real-work)
- [METR：Independent Assessment of AI R&D Acceleration at Anthropic in October 2026，2026-11-05](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/)
- [METR：Measuring AI Uplift on a Fixed Research Task，2026-11-30（研究笔记）](https://metr.org/notes/2026-11-30-measuring-ai-uplift-on-a-fixed-research-task/)
- [OECD：Artificial Intelligence markets，2026](https://www.oecd.org/en/publications/artificial-intelligence-markets_d531d73f-en/full-report.html)
- [Epoch AI：The plunging price of thought，2026-09-22](https://epoch.ai/publications/the-plunging-price-of-thought)
- [OECD：Competition and agentic AI，2026，Competition in the supply of agentic AI systems](https://www.oecd.org/en/publications/competition-and-agentic-ai_d1a3ee15-en/full-report/component-6.html)
- [OECD：Agentic AI in organisations，2026（探索性组织访谈）](https://www.oecd.org/en/publications/agentic-ai-in-organisations_1257a26f-en.html)
- [IEA：Powering Artificial Intelligence，2026](https://www.iea.org/reports/powering-artificial-intelligence/executive-summary)

### 厂商与平台披露

- [OpenRouter：Is Jevons Paradox holding?，2026-11-26（平台付费流量观察）](https://openrouter.ai/blog/insights/is-jevons-paradox-holding/)
- [Anthropic S-1/A，2026-11-02（申报资料，含未经审计中期数据）](https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/anthropicpbc-sx1ax1.htm)
- [OpenAI：Research acceleration: The jagged frontier，2026-11-18](https://openai.com/index/research-acceleration-jagged-frontier/)
- [Anthropic：Measurements for understanding the pace of AI development inside frontier labs](https://www.anthropic.com/institute/measuring-pace-of-ai-development)
- [Alphabet Q3 2026 Earnings Call](https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/)
- [Google DeepMind：AlphaEvolve（厂商公开系统及案例）](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/)

### 官方与历史资料

- [美国能源部：Genesis Mission One Year](https://www.energy.gov/undersecretaryforscience/genesis-mission/genesis-mission-one-year)
- [Computer History Museum：Computer-Aided Design Tools Developed for ICs](https://www.computerhistory.org/siliconengine/computer-aided-design-tools-developed-for-ics/)

### 已发表研究

- [Bloom 等：Are Ideas Getting Harder to Find?，AER 2020](https://jenni.uchicago.edu/econ341/readings/Bloom_Jones_VanReenen_etal_2020_AER_v110_n4.pdf)

### 学术工作论文（非正式发表结果）
- [Demirer, Musolff, Yang：Writing Code vs. Shipping Code，NBER w35275，2026-09 修订（工作论文）](https://doi.org/10.3386/w35275)
- [Yotzov 等：Firm Data on AI，NBER w34836，2026-10 修订（工作论文）](https://www.nber.org/papers/w34836)
- [Babina 等：NBER w35684，2026（组织资本工作论文）](https://www.nber.org/papers/w35684)
- [Fiszbein 等：NBER w28076，2024 修订（美国电气化与生产率工作论文）](https://www.nber.org/papers/w28076)

### 本站前文

- [看 AI，不要只问它像历史上的哪一年](https://marktian-long.github.io/tools/blog/posts/ai-industry-history-mechanisms.html)
- [AI 研发已经开始自我加速，但这还不是 RSI](https://marktian-long.github.io/tools/blog/posts/ai-rd-self-acceleration-rsi.html)
- [技术最领先的人，为什么不一定拿走最大的价值？](https://marktian-long.github.io/tools/blog/posts/ai-innovation-value-capture.html)
- [当 AI 能替你造软件，哪些服务仍值得买？](https://marktian-long.github.io/tools/blog/posts/ai-saas-build-vs-buy.html)
- [Agent 上线后，怎样量出真实业务价值？](https://marktian-long.github.io/tools/blog/posts/agent-business-value-measurement.html)
- [当 AI Agent 开始大规模写代码，Git 还够用吗？](https://marktian-long.github.io/tools/blog/posts/agent-scale-git-infrastructure.html)
- [当 AI 开始替用户付款，谁真正拥有交易？](https://marktian-long.github.io/tools/blog/posts/agentic-commerce-transaction-control.html)
- [企业 Agent 产品，应该围绕谁来组织工作？](https://marktian-long.github.io/tools/blog/posts/multi-agent-work-organization.html)
