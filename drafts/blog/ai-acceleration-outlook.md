---
category: 行业
tags: ["技术判断","市场格局"]
topics: ["科研自动化"]
concepts: ["AI 研发自加速","数量级推演","数字产能","持久化多 Agent","智能需求弹性","产业化时滞","竞争优势折旧","预测校准"]
share_quote: "值得追踪的不只是智能变强的速度，还有智能能否把限制它产生价值的条件一起改变。"
relations: [{"slug":"ai-industry-history-mechanisms","type":"builds_on"},{"slug":"ai-rd-self-acceleration-rsi","type":"builds_on"}]
---

# AI 正在加速，哪些未来判断值得重新审视？

> 从 2024 年的 AI 产业预测到 2026 年的研发自动化数据，一些当初激进的判断已获得现实支持。更值得追问的是，研发自加速、可持续调度的数字产能，以及供给和需求的变化，会怎样改变产业发展的条件；哪些预测应当提高可信度，哪些仍不能从技术进步直接推出。

---

![2024 年预测的 2026 年最大训练集群约 100 万 H100 等效算力，与 2026 年 Colossus 2 整个数据中心约 147.5 万 H100 等效算力的量级对照](../../assets/images/blog/ai-acceleration-outlook/opening-forecast.svg "据阿申布伦纳 2024 年预测表及 Epoch AI 2026 年 11 月 23 日设施估算自绘。两者数量级接近，但设施汇总并不等于单一同步训练集群。")

2026 年 11 月 24 日，前 OpenAI 研究员、Situational Awareness LP 创始人利奥波德·阿申布伦纳（Leopold Aschenbrenner）向投资者发出第五封股东信。按照[腾讯科技 11 月 29 日的报道](https://www.huxiu.com/article/4909287.html)，基金三季度净亏损 65%，他对 AI 的判断却更加激进：2027 年的技术进步可能相当于 2024 年进步幅度的三倍（模型预测的中位数），2028 年可能出现超级智能；前沿 AI 实验室到 2027 年底的合计年化收入可能突破一万亿美元。

投资亏损不是技术预测错误的证明，过去赚到钱也不是未来预测正确的保证。真正值得把这封信和两年前的文章放在一起看的原因，是它提供了一次罕见的机会：一些曾经听起来很远的预测，已经有了可对照的现实数据。

这篇文章使用他 2024 年公开发布的 *Situational Awareness: The Decade Ahead* 做历史回测；2026 年信件的完整 167 页原件尚未取得，信中观点依据腾讯科技的报道、所附图表及[阅信者 JP Caparas 的交叉核查](https://news.sulat.com/2026/11/28/situational-awareness-letter/)转述。下文将以公开实验室数据、研究机构报告和经济学研究检验这些命题。文中的时点判断以 2026 年 11 月 29 日为基准。

## 一、两年前的预测，为什么值得重新审视？

### 从三个变量推演下一代智能

阿申布伦纳 2024 年的思路，比单纯说“相信 Scaling Law（规模定律）”多了一步。在[《From GPT-4 to AGI: Counting the OOMs》](https://situational-awareness.ai/from-gpt-4-to-agi/)中，他把能力变化拆成三部分。OOM（Order of Magnitude）指数量级，增加一个 OOM 就是扩大十倍。

一部分来自真实训练算力的增长，他以每年约 0.5 个 OOM 作为趋势估计；另一部分来自算法效率改善，相同算力能够换取更好的结果，他也估计约为每年 0.5 个 OOM。两部分可以在有效算力的意义上叠加。还有一部分不能直接用算力倍数表示：通过推理时计算、长上下文、工具使用和长期任务执行，让模型原来难以发挥的能力变得可用。他把后一部分叫作 unhobbling，大致可以理解为解除对模型能力的束缚。

他据此认为，到 2027 年，模型达到能够承担 AI 研究员或工程师工作的程度，是一个相当可信的可能性，而不是一个已经锁定的日期。在[下一篇关于智能爆炸的文章](https://situational-awareness.ai/from-agi-to-superintelligence/)里，他又提出，如果大量达到这一水平的 AI 可以自动开展研究，原本十年左右的算法进步就可能被压缩到一年以内。这里已经包含了后来所谓 2028 年超级智能的主要逻辑。

这套推演并非从零开始。[Epoch AI 2022 年的历史研究](https://epoch.ai/publications/compute-trends)早已记录深度学习时代训练计算量的快速增长。阿申布伦纳的贡献主要在于将算力、算法、系统能力释放与研发反馈连到一条有时间节点的路线中。既然其中一部分是当时已经可见的趋势，就不能把后来每一项方向吻合都算成超越市场的独立预测能力。

### 哪些预测得到了现实支持？

下面选取 2024 年公开原文（包括[《Racing to the Trillion-Dollar Cluster》](https://situational-awareness.ai/racing-to-the-trillion-dollar-cluster/)）中与新信最相关、截至当前可核对的判断。评价列区分方向、数量级、截止时间和结果，不给尚未到期的命题记成功。

| 2024 年预测或假设 | 截至 2026 年 11 月的对照 | 本文评价 |
|---|---|---|
| 2026 年约百万 H100 等效算力的训练集群 | [Epoch 的 Colossus 2 估计](https://epoch.ai/data/ai-data-centers/directory/colossus-2)：147.5 万 H100e、1.246 GW IT 功率、472 亿美元资本成本 | 数量级支持；设施与集群口径不同 |
| 2026 年全球年度 AI 投资约 5000 亿美元 | [IEA 预计](https://www.iea.org/reports/powering-artificial-intelligence/executive-summary)大型数据中心运营商 2026 年资本开支超 7000 亿美元 | 资本动员方向支持；非同口径全年实绩 |
| OpenAI 在 2024 年末至 2025 年初达到百亿美元年化收入 | [Reuters 2025 年 6 月报道](https://www.reuters.com/business/media-telecom/openais-annualized-revenue-hits-10-billion-up-55-billion-december-2024-2025-06-09/)：2024 年 12 月约 55 亿，2025 年 6 月达到 100 亿美元 | 量级支持；时间稍晚 |
| Google 或 Microsoft 在 2026 年前后实现千亿美元 AI 产品年化收入 | [Alphabet 三季度业绩会](https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/)的 AI 收入与 Cloud 总收入并非同一口径，未取得两家公司完整可比数字 | 无法确认命中 |
| 模型从聊天助手走向能承担复杂工作、参与 AI 研发的 Agent | [OpenAI 2026 年 11 月研究报告](https://openai.com/index/research-acceleration-jagged-frontier/)及 METR 的独立评估显示真实研发使用扩大 | 方向得到较强支持 |
| 开放模型可能更难跟上前沿 | [Epoch 2026 年 5 月分析](https://epoch.ai/data-insights/open-closed-eci-gap)发现，最强开放权重模型平均落后约四个月 | 持久巨大差距的推论受到挑战 |
| 2027 年达到 AI 研究员级别的 AGI，之后可能迅速走向超智能 | [Anthropic 研发自动化数据](https://www.anthropic.com/institute/measuring-pace-of-ai-development)仍区分 AI 主导与完全自主 | 前置条件部分形成，核心期限未到 |

这张表不是他的全部预测履历。原文还有国家级战略项目、模型安全、芯片产能和电力动员等分支；例如[美国能源部 Genesis Mission](https://www.energy.gov/undersecretaryforscience/genesis-mission/genesis-mission-one-year)表明国家组织科研和算力资源的行动确在推进，但不能把它说成国家已经接管通用人工智能的研发。对于产业判断而言，先把本篇真正使用的技术与商业预测核清，比计算一个看似完整的个人命中率更有意义。

历史记录值得给这轮技术预测增加一定权重，但不是同等增加所有预测的权重。百万卡级设施、工作形态和收入目标分享部分共同的趋势假设，并非独立的多次命中；某项趋势成功，也不能给跨越了不同因果环节的新结论作担保。

**历史预测最有用的部分，是帮我们识别哪些机制值得重新评估，而不是挑出一位值得永久相信的预测者。**

## 二、AI 的进步速度本身正在发生什么变化？

### 两个可能相互加强的研发循环

2026 年股东信的核心并不是简单把 AGI 日期提前。按[腾讯科技的报道及所附技术推演图表](https://www.huxiu.com/article/4909287.html)，他的判断分成两种加速：第一种是算法及软件层面，AI 帮助研究团队设计实验、写代码、优化训练，下一代模型因而变强并继续帮助研发；第二种是物理层面，如果 AI 进一步参与芯片设计、半导体工厂建设与数据中心部署，机器人也能进入建设和运维过程，算力供给的扩张就可能随之变快。他把后一个循环放在 2028 年起的情景中。按报道，他估计算法进步已经加速到原来的 2—3 倍，综合考虑实际算力扩张后，AI 整体的进步速度约为此前的 1.5—2 倍。这些是他的模型估计，并非直接测量值。

如果仅仅是一个研究员每天快一倍，研发可能只获得一次效率跃迁；如果每一代模型都能进一步提高下一代模型的研发效率，变化的就是进步速度。两者可以同时发生，但需要不同证据。

这种反馈并不完全是 AI 时代的新现象。[计算机历史博物馆记录的 EDA 发展](https://www.computerhistory.org/siliconengine/computer-aided-design-tools-developed-for-ics/)表明，计算机本身也曾被用来帮助设计集成电路。不过，拥有更好的研发工具并不意味着研发生产率一定持续提高。[Bloom 等人在 2020 年发表的研究](https://jenni.uchicago.edu/econ341/readings/Bloom_Jones_VanReenen_etal_2020_AER_v110_n4.pdf)发现，维持摩尔定律所需的研究投入长期大幅增加。能产生正反馈的机制，仍可能面对越来越难的问题和边际收益递减。

AI 的特殊潜力在于，同一种通用智能不仅可能改善设计工具，还可能直接承担分析、编码、实验、评估与部分研究判断，并参与建设下一代智能所需要的配套技术。它有机会同时改变创新的若干环节，而非只优化单一工具。

### 这次已经有了可以度量的加速信号

METR 在[2026 年 11 月的独立评估](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/)中估计，Anthropic 内部模型的 AECI（基于明确任务的能力指数）自 2025 年 10 月以来的增长速率约为之前的 1.9 倍，95% 置信区间为 1.5—2.8 倍。研究团队认为，AI 辅助研发是当前加速的重要原因，但约 80% 的归因只是带有很大不确定性的主观估计。相当一部分支撑结论的内部资料没有公开，基准方法和非 AI 因素也可能影响结果。

例如，假设在同一量尺上，以前一年平均提升 15 个点，现在一年提升 30 点，这才是进步速度翻倍。它不是智能水平翻倍，更不是全部科研工作的生产率翻倍。

这一信号比之前写的[《AI 研发已经开始自我加速，但这还不是 RSI》](https://marktian-long.github.io/tools/blog/posts/ai-rd-self-acceleration-rsi.html)更进一步：除了观察 AI 进入研发循环，现在还可以尝试测量整个能力曲线的斜率是否变化。但该研究的增长率基线并不是阿申布伦纳预测所用的“2024 等效年”，不能直接拿 1.9 倍验证其三倍预测。

股东信也考虑了反馈链条自身的限制。按报道所述，研究人员能够编写约 50 倍的代码，并不意味着实验量可以同步提高，后者可能只增加约两倍。这个例子与现实数据的方向相符：[Anthropic 2026 年 11 月提交的 S-1/A](https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/anthropicpbc-sx1ax1.htm)第 138—139 页披露，三季度工程师人均日代码贡献量超过 2024 年的 45 倍；[OpenAI 11 月报告](https://openai.com/index/research-acceleration-jagged-frontier/)则记录截至 10 月 18 日四周，人均记录实验量为 2025 年基线的 1.68 倍。它们是两家机构不同口径的内部数据，不能相除计算从代码到实验的转化率，但提醒我们必须分别跟踪投入、实验与研究结果。

报道还转述了他的内部用量依据：前沿实验室员工的 Token 消耗大约每月翻倍，Anthropic 在 2026 年 9 月约有 15% 的计算资源用于内部 Claude 使用。即便这些投资者转述的口径准确，投入增加与产出增加也是两回事；它们更适合作为研发组织使用强度的信号。

另一个限制来自自主性。[Anthropic 的 R&D Automation Index（研发自动化指数）](https://www.anthropic.com/institute/measuring-pace-of-ai-development) 将 AI 主导、人监督的研发任务归为 AL4；截至 2026 年 8 月，该档约占 26%，纳入测量的任务还没有达到完全自主的 AL5。[OpenAI 对研究任务的内部估计](https://openai.com/index/research-acceleration-jagged-frontier/)显示，原需人类 2—4 小时的任务，从 3 月到 10 月自主成功率由 23% 升至 46%；4—8 小时的任务则由 13% 升至 35%。执行监测和生成代码以外，选择重要的研究方向、发现异常结果真正意味着什么，仍然有独立的判断要求。

按报道，阿申布伦纳的模型将 2027 年技术进步推到约 1.8—6.2 个 2024 等效年（第 20 至第 80 百分位），中位数约三个。他还外推到 2027 年 11 月约 95% 的模型研发任务完全自动化。报道所附图表已经注明，完全自动化曲线基于假设，并不是对已有 AL5 实际观测值的拟合。由于无法审阅原信模型及其敏感性分析，不能据此为日期给出独立的概率。

两类证据的区别就在这里：过去一年的研究加速有可度量的支持，未来一年是否继续大幅加速，则是一个需要新证据的预测。后者并非没有道理，实验、研究判断和后续模型对研发的实际贡献才是需要跟踪的变量。**自我加速已经值得纳入技术规划，但加速能否持续复利，仍是开放问题。**

## 三、当智能可以持续、并行地工作，会产生什么新需求？

### 从用户席位到可调度的数字产能

股东信里另一个值得认真读的概念是 HPMA（Highly Persistent Multi-Agent，高度持久化多智能体系统）。按腾讯科技报道，它设想由多个管理和执行 Agent 组成持续运行的数字部门，能够跨数天或数周维持工作目标、分工、进度和协同。

这个设想的商业意义可能比组织形式本身更大。过去 SaaS（Software as a Service，软件即服务）的收入很大一部分受软件使用者数量和席位价格约束。按席位收费的产品，收入通常不会随着单个员工同时推进的任务数同比增长。如果同一个人可以同时委托多个持续推进的工作，实际购买的智能服务量就不再局限于他自己的工作时长。

它不是完全假想的现象。[OpenAI 的研发报告](https://openai.com/index/research-acceleration-jagged-frontier/)给出了一组更具体的口径：一个 Agent 工作日按八小时运行时间计算，每位研究人员的平均 Agent 使用量已从 0.5 个工作日增加到 5.7 个工作日，预训练和后训练团队约为八个。10 月中位研究人员每天的使用量，按 API（应用程序接口）公开标价折算约为 2400 美元，第 90 百分位约为 23000 美元。这是官方内部用量的标价折算，不是实际外部客户账单，也不代表 5.7 名同质量员工。

这些数字至少说明，用量正在成为一种新的增长维度：人可以委托多个系统同时工作，但每个工作最终是否有用，要经过状态、质量、权限和结果的约束。前文的 AI 研发循环提供了这个变化在高价值专业场景中的现实例子。

### 一万亿美元收入究竟依赖什么？

阿申布伦纳先提出一个收入增长的外推依据。按[报道转述](https://www.huxiu.com/article/4909287.html)，他认为当时买方对 Anthropic 2027 年末收入的预期（约 1200 亿至 2000 亿美元），只相当于计入了 0.3—0.6 个常规年份的技术进步。如果技术进步真的明显提速，而且模型能力与商业收入的历史关系仍然成立，收入预期就可能需要上调。这是他反对市场外推方式的核心理由；由于原信和完整模型未取得，这里不能将其能力—收入关系视为已经独立验证的预测模型。

阿申布伦纳在信中给出的商业路径有两条。按[腾讯科技的报道及图表](https://www.huxiu.com/article/4909287.html)，一是把 coding 已验证的工作模式扩展到法律、金融、咨询等领域，以更大的白领工作市场作为潜在需求（报道转述其全球白领工资市场估算约 30 万亿美元）；二是同一个客户部署更多能够持久运行的 Agent，提高其智能消费强度。他用约五万个高强度使用者、每年各约两千万美元用量的情景，得到一万亿美元年化收入的数量级。报道中的基金自身 Claude 支出图，在 11 月 18 日按过去 30 天支出折年约为 1800 万美元，属于基金整体的用量信号，不是某个个人已实际支付整年两千万美元。

这一计算把需求增长拆成使用对象扩张和单对象使用强度增长。传统的用户数乘席位价，可能不再足以解释未来的智能消费。

然而，把基金内部的高强度使用直接外推给数万家客户，至少缺少三项检验：该工作是否有真实需求；系统在完整交付后是否仍有足够高的净收益；客户能否、是否愿意把这一部分收益支付给模型或 Agent 供应商。即使全球白领工资总额很大，也不能把工资总额直接当作 AI 公司的可兑现市场。

信中对前沿实验室的看好还有另一层逻辑。按报道，他将领先实验室比作能够不断推出新一代发动机的制造商：旧模型可能逐渐商品化，但新模型能够创造此前无法提供的工作与服务。报道转述他对 Anthropic 的推理业务毛利率（86%）、计入训练算力成本后的整体利润率（42%）及自由现金流均持乐观判断，并认为其单家公司也可能在 2027 年末接近万亿美元年化收入规模。这里需要区分推理服务的边际经济性和整个公司的盈利能力。[Anthropic 的 S-1/A](https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/anthropicpbc-sx1ax1.htm)显示，2026 年前九个月收入约 332 亿美元，按美国会计准则仍有约 13 亿美元经营亏损；公司披露的调整后经营利润约 41 亿美元。不同利润口径和期间不能直接互换。即使单位推理利润较高，训练、研发、销售及其他运营费用也会影响整个公司的回报。

新一代模型的成本下降还可能改变这笔账。[Epoch AI 2026 年 9 月研究](https://epoch.ai/publications/the-plunging-price-of-thought)根据五类评测中的最低可达表现价格估计，同等表现的推理价格自 2023 年起平均每季度下降约 47%。这意味着已经具备的智能能力可能越来越便宜，但不能推出用户的总支出一定下降，也不能推出端到端业务成本同步下降。复杂任务可能需要更多推理步骤、更长状态、更大的验证预算；原本不值得尝试的任务也可能首次变得可行。

所以对某个 Agent 产品，至少需要把账算到完整工作：实际获得的合格产出、运行和人工审核总成本、客户支付以及持续使用。只看 Token 数、Agent 数和运行时间，很容易把消耗当成生产力。此前的[《Agent 上线后，怎样量出真实业务价值？》](https://marktian-long.github.io/tools/blog/posts/agent-business-value-measurement.html)已讨论如何测量完整结果，这里进一步关注这种工作形态如何形成新的市场需求。

![能力供给、可调度数字产能和经济结果之间存在两道需要验证的条件关系](../../assets/images/blog/ai-acceleration-outlook/acceleration-conditions.svg "本文归纳的条件性关系：智能更强或更便宜，不直接等于合格交付和客户付费；必要资源及替代选择决定后续稀缺性。")

如果把智能看作一种可持续购买的数字产能，需求的上限就不再只由有多少人使用软件决定，还取决于客户能够识别、组织、验收并为之付费的工作有多少。这使万亿美元收入成为一个值得检验的情景，但还不是得到验证的结果。

## 四、当智能越来越丰富，什么会变得更加稀缺？

### 稀缺性可能从智能本身向其他生产条件迁移

阿申布伦纳的资产选择与前面的研发和需求判断是连在一起的。按报道，他认为应当重点关注供给受约束、现金回收较快的上游资产，而不是笼统看好所有 AI 相关企业。

持续推理和多 Agent 协作会扩大上下文、中间状态及数据传输的负载，因此信中关注 HBM（高带宽内存）、DRAM（动态随机存取存储器）和 NAND 闪存的容量、带宽与替代关系。又因为算力集群需要持续供电，并网和新电力设施建设可能耗时较长，投资选择延伸到现场供电和算力服务。报道列举的 SK 海力士、铠侠、闪迪、Bloom Energy 与 Fluidstack，分别体现了这种存储、能源及算力供给的思路。

他还认为，算力最终不应只按设备成本定价，而可能按它所支持的工作价值定价。按报道中的推算，他将过去每千瓦时算力对应约 1—2 美元的收入，与承担虚拟实习生工作时约 5—10 美元的收入相比；如果 AI 可以承担高水平专业人员的工作，他设想这一数值可能达到数百美元。这里讨论的是计算资源所支持的收入，不是基础设施供应商能够保留的全部利润。报道所附图表给出 2029 年现货算力价格约 26 美元/千瓦时的情景，远高于他在信中对当时市场预期的估计（约 1.66 美元/千瓦时）。这里的价格是按耗电量折算的计算服务价格，不是电价预测。成立前提是单位算力支持的经济活动价值快速增长，而且供给扩张和技术替代不足以抵消需求增长。

[IEA 的最新数据中心研究](https://www.iea.org/reports/powering-artificial-intelligence/executive-summary)确实指出，电网容量、接入队列、许可和电气设备供给已成为部分地区的扩张约束。这支持物理供给稀缺的现实方向；它没有证明未来算力租金一定上涨。芯片能效、推理算法、替代硬件和新供给会改变均衡，客户对完成工作的实际支付能力也会限制服务价格。

另一个容易忽略的稀缺资源是实际交付的能力。[Demirer 等人的 NBER 工作论文（2026 年 9 月修订版）](https://doi.org/10.3386/w35275)利用逾 50 万名 GitHub 开发者的活动与 AI 使用数据，估计三代编程工具累计带来的代码提交活动增幅约为 240%，项目数量约增加 80%，实际软件发布量约增加 30%；在四个应用市场，新应用增加但总使用量未出现同步增长。论文采用匹配事件研究，不是随机试验，且指标与样本存在边界。但这种衰减揭示了真实的约束：更快生成代码没有自动让测试、审核、上线和市场需求同步扩大。

反过来，如果 Agent 也能改善这些配套环节，过去的瓶颈本身就可能松动。[《当 AI Agent 开始大规模写代码，Git 还够用吗？》](https://marktian-long.github.io/tools/blog/posts/agent-scale-git-infrastructure.html)中的基础设施案例便体现了双向作用：AI 增加了原有系统的负载，同时可能降低重建或优化这些系统的成本。问题不是某个环节永远不能被自动化，而是还有哪些环节没有被有效加速。

历史也没有给出一个固定的产业扩散期限。[Fiszbein 等人研究 1890—1940 年美国电气化的工作论文](https://www.nber.org/system/files/working_papers/w28076/w28076.pdf)显示，具备有利电力条件的地区可以较快出现生产率收益；[Babina 等人的组织资本研究](https://www.nber.org/system/files/working_papers/w35684/w35684.pdf)则提示企业的 AI 投资、组织知识积累与生产率存在需要分别考察的关系。设备、流程、组织经验、客户采用等条件决定了收益实际何时出现。生产率统计是否及时捕捉到无形资产的积累，又是另一个问题。这些等待不一定依次发生，也不必机械沿用过去产业革命的时间表。

### 企业竞争优势会缩短有效期吗？

信中对传统企业的判断更激进。它认为，超级智能可能大幅削弱知识、研发、人才及部分管理能力原有的稀缺性，进而改变高估值公司的价值基础。据[腾讯科技报道](https://www.huxiu.com/article/4909287.html)，他甚至认为标普 500 中逾 400 家公司可能失去相当一部分原有价值。他对 NVIDIA、ASML、微软、苹果及药企的例子，分别对应芯片和软件设计壁垒、制造技术、交互入口以及药物研发和专利优势。它也解释了他为什么一方面看好近期计算需求增长，另一方面怀疑部分基础设施企业的长期壁垒。

投资逻辑不是永远持有目前的稀缺资源，而是希望在这些稀缺性被突破之前取得足够的回报；或者寻找即使智能技术高度成熟也难以复制的价值。报道最后以《蒙娜丽莎》为例，说明文化历史形成的独特性不等同于生产技术稀缺。这是一个关于资产耐久性的有趣视角，但不能把艺术品、黄金或房地产等资产的极端预测直接当作配置建议。

这里最强的竞争解释是：现有企业同样可以利用 AI。如果芯片设计知识更容易获得，既有厂商也有机会用智能改善设计；长期工艺经验、制造设施、供应链、客户信任和生态仍可能是重要的互补资产。旧优势可能折旧，也可能与新技术结合，形成新的优势。

[《技术最领先的人，为什么不一定拿走最大的价值？》](https://marktian-long.github.io/tools/blog/posts/ai-innovation-value-capture.html)已区分技术创造的客户收益、企业实际获得的经营回报以及资本市场的估值。这一点对于评价信中企业消亡预测尤其重要：需求很旺不代表供应商能长期维持高利润，能够复制某项技术也不等于能够复制整家企业。

**因此，竞争优势的有效期比某项技术今天是否稀缺更值得持续检验。** 对一家公司，要分别看新技术可能降低哪些进入门槛、哪些互补资源仍然受约束，以及既有公司是否有能力将新技术转化为新的经营优势。对 AI 产品也是如此：依赖某个模型当前能力缺陷而存在的功能，和依赖业务上下文、验证、责任及持续真实反馈的能力，在模型进步后的耐久性可能完全不同。

## 五、面对加速变化，我们应该如何判断和准备？

把前面的几条线放在一起，最重要的认识不只是 AI 有可能进步得比以前快。研究、配套工具、企业工作和物理基础设施之间的约束正在变化。我们可以逐项检验哪些预测已经有了新的依据，哪些仍需要等待关键条件成熟，而不必接受或拒绝整套故事。

| 待判断的命题 | 目前的可信度 | 哪些证据会改变判断 |
|---|---|---|
| AI 研发继续出现自加速 | 有较强现实信号 | 固定口径能力斜率、有效实验、下一代研发贡献 |
| 2027 年出现约三个 2024 等效年的进步 | 方向有支撑，幅度不确定 | 可比能力尺度、实验供给和反馈持续性 |
| 2027 年大部分研发任务完全自主、2028 年超级智能 | 高影响情景，时间表未获验证 | 完整研究闭环、关键判断权、持续可靠性 |
| 持久化并行 Agent 扩大数字产能与智能需求 | 有初步现实案例，普及未证 | 合格交付、并行净收益、客户实际用量及付款 |
| 2027 年底前沿实验室万亿美元年化收入 | 激进经济情景 | 同口径收入、真实客户采用、价格和单位经济 |
| 算力或其他资源高额租金、传统企业价值大幅缩水 | 取决于供需与适应，不能据技术单独确认 | 供给弹性、替代、企业投入、利润及竞争表现 |

这里的评价是基于前文证据形成的相对定性判断，不是统计校准后的概率。“有信号”并不保证未来加速会持续；“未获验证”也不等于将来不可能发生。保留原始预测期限，是为了让未来的复盘能够评价时间和量级，而不是事后不断改写预测。

对 AI Builder，更实际的含义是重新考虑一些隐含的时间假设。假设正在规划一个原本必须依赖大量人工交付的企业 AI 产品，值得做的不只是问模型什么时候能可靠地完成当前任务。还要看：新一代模型能否降低系统集成和质量验证的成本；客户能否把工作长期委托给它；一旦这种工作变得经济可行，需求会不会从一次查询扩展到持续工作；自己建设的技术、业务知识或客户关系，哪些会被更通用的智能吸收，哪些能随着它变强而发挥更大的作用。

股东信中的基金亏损也提示了另一种时间差：据[报道](https://www.huxiu.com/article/4909287.html)，基金此前整体约有 1.6 倍多头和 1 倍空头仓位，本想对冲存储股风险的空头组合却未产生预期保护，部分被做空的软件股反而上涨；7 月单月净值下跌 67%，随后被迫平掉全部空头并出售部分公开市场多头，后来取消卖空及主经纪商融资杠杆、调整风控，同时仍持有期权。一个对技术方向的判断即使最终正确，也未必能让采取这一判断的人在兑现之前承受得住成本和风险。对产品和组织同样如此。面对可能很快发生的技术变化，可以提前做可逆的实验、验证新的工作单位和积累必要的业务能力；对需要长周期、不可逆投入的项目，则应该把实验、供给、真实客户采用等成熟条件单独列出来。不是因为某个超级智能年份特别可信，而是即使不知道确切年份，这种准备也有助于自己在技术变化时更快调整。

我之前在[《看 AI，不要只问它像历史上的哪一年》](https://marktian-long.github.io/tools/blog/posts/ai-industry-history-mechanisms.html)里强调，历史更适合帮助我们辨认机制，而不是提供一个虚假的精确坐标。再往前走一步，如果 AI 本身能够改进技术和产业化所需的条件，历史上的速度也未必是一个固定参照。反过来，把研发曲线直接当成整个经济的曲线，同样会错过实际世界的约束。

值得追踪的不只是智能变强的速度，还有智能能否把限制它产生价值的条件一起改变。

## 参考资料

### 2024 年原始预测

- [Leopold Aschenbrenner，2024：From GPT-4 to AGI: Counting the OOMs](https://situational-awareness.ai/from-gpt-4-to-agi/)
- [From AGI to Superintelligence: The Intelligence Explosion](https://situational-awareness.ai/from-agi-to-superintelligence/)
- [Racing to the Trillion-Dollar Cluster](https://situational-awareness.ai/racing-to-the-trillion-dollar-cluster/)

### 2026 年信件转述及收入报道

- [腾讯科技，2026-11-29：爆仓的“AI股神”写了一封167页的长信（虎嗅转载）](https://www.huxiu.com/article/4909287.html)
- [JP Caparas，2026-11-28：Leopold Aschenbrenner’s Q3 letter to investors（阅信者核查，非原信）](https://news.sulat.com/2026/11/28/situational-awareness-letter/)

- [Reuters：OpenAI annualized revenue hits $10 billion，2025-06-09](https://www.reuters.com/business/media-telecom/openais-annualized-revenue-hits-10-billion-up-55-billion-december-2024-2025-06-09/)

### 独立研究与行业数据

- [Epoch AI：Compute Trends Across Three Eras of Machine Learning](https://epoch.ai/publications/compute-trends)
- [Epoch AI：Colossus 2 数据中心估算，2026-11-23](https://epoch.ai/data/ai-data-centers/directory/colossus-2)
- [Epoch AI：开放权重模型与闭源前沿的差距](https://epoch.ai/data-insights/open-closed-eci-gap)
- [METR：Independent Assessment of AI R&D Acceleration at Anthropic in October 2026](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/)
- [Epoch AI：The plunging price of thought，2026-09-22](https://epoch.ai/publications/the-plunging-price-of-thought)
- [IEA：Powering Artificial Intelligence，2026](https://www.iea.org/reports/powering-artificial-intelligence/executive-summary)

### 实验室内部数据与官方披露

- [Anthropic：Measurements for understanding the pace of AI development inside frontier labs](https://www.anthropic.com/institute/measuring-pace-of-ai-development)
- [OpenAI：Research acceleration: The jagged frontier，2026-11-18](https://openai.com/index/research-acceleration-jagged-frontier/)
- [Anthropic S-1/A，2026-11-02](https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/anthropicpbc-sx1ax1.htm)
- [Alphabet Q3 2026 Earnings Call](https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/)
- [美国能源部：Genesis Mission One Year](https://www.energy.gov/undersecretaryforscience/genesis-mission/genesis-mission-one-year)

### 历史资料与已发表研究

- [Computer History Museum：Computer-Aided Design Tools Developed for ICs](https://www.computerhistory.org/siliconengine/computer-aided-design-tools-developed-for-ics/)
- [Bloom et al.：Are Ideas Getting Harder to Find?，AER 2020](https://jenni.uchicago.edu/econ341/readings/Bloom_Jones_VanReenen_etal_2020_AER_v110_n4.pdf)

### 经济学工作论文

- [Demirer, Musolff, Yang：Writing Code vs. Shipping Code，NBER 35275，2026 年 9 月修订](https://doi.org/10.3386/w35275)
- [Fiszbein et al.：NBER Working Paper 28076，2024 年修订](https://www.nber.org/system/files/working_papers/w28076/w28076.pdf)
- [Babina et al.：NBER Working Paper 35684，2026](https://www.nber.org/system/files/working_papers/w35684/w35684.pdf)

### 历史文章

- [看 AI，不要只问它像历史上的哪一年](https://marktian-long.github.io/tools/blog/posts/ai-industry-history-mechanisms.html)
- [AI 研发已经开始自我加速，但这还不是 RSI](https://marktian-long.github.io/tools/blog/posts/ai-rd-self-acceleration-rsi.html)
- [当 AI Agent 开始大规模写代码，Git 还够用吗？](https://marktian-long.github.io/tools/blog/posts/agent-scale-git-infrastructure.html)
- [Agent 上线后，怎样量出真实业务价值？](https://marktian-long.github.io/tools/blog/posts/agent-business-value-measurement.html)
- [技术最领先的人，为什么不一定拿走最大的价值？](https://marktian-long.github.io/tools/blog/posts/ai-innovation-value-capture.html)
