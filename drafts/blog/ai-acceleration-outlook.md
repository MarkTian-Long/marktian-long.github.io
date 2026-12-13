---
category: 行业
tags: ["市场格局","决策框架"]
topics: []
concepts: ["AI 研发自加速","持久化多 Agent","数字产能","智能供给","价值捕获","竞争优势有效期","预测校准"]
share_quote: "技术进步可以加快优势的形成，也可以加快优势的消失；真正值得判断的是企业能否在不断变化的差异中持续获得足以覆盖投入的回报。"
relations: [{"slug":"ai-innovation-value-capture","type":"builds_on"},{"slug":"ai-rd-self-acceleration-rsi","type":"builds_on"},{"slug":"ai-industry-history-mechanisms","type":"builds_on"}]
review_map: {"src":"assets/images/blog/ai-acceleration-outlook/knowledge-review.webp","alt":"旧预测只校准技术假设。AI 参与研发可能加快智能供给，既让客户能委托更多工作，也让对手更快追赶。两条路径汇合到同一问题，创新、追赶、采用和回收的速度能否让企业在差异被替代前收回投入？","caption":"算力规模接近早期预测，不能据此推定收入或利润。客户采用和付费决定回报何时开始，追赶与替代决定窗口有多长，持续创新可能延长这个窗口。"}
---

# 当智能开始扩张自身供给，价值会流向哪里？

> AI 参与自身研发，可能同时加快新能力的形成、新需求的出现和旧优势的替代。真正决定产业价值归属的，不只是技术进步有多快，而是各方能否持续创造可付费的差异，以及在这些差异被追赶或替代之前获得足够的回报。

---

![研究人员核对模型结构与芯片图纸，橙色纸带从屏幕经过芯片延伸到机房。](../../assets/images/blog/ai-acceleration-outlook/supply-opening.webp "概念示意。AI 能帮研究者改进算法，也可能参与芯片设计。从设计图走到真正可用的算力，还要经过制造和建设。")

2024 年 6 月，前 OpenAI 研究员利奥波德·阿申布伦纳（Leopold Aschenbrenner）[预测](https://situational-awareness.ai/racing-to-the-trillion-dollar-cluster/)，到 2026 年大型训练集群可能达到百万 H100 等效算力、约 1 GW。两年多后，[Epoch AI 对 Colossus 2 数据中心的估算](https://epoch.ai/data/ai-data-centers/directory/colossus-2)已达到约 147.5 万 H100 等效算力。设施总量与单一训练集群口径不同，但数量级接近。

2026 年 11 月 24 日，他创办的 Situational Awareness LP 发出第五封股东信。据[腾讯科技报道](https://www.huxiu.com/article/4909287.html)，基金三季度净亏损 65%，他却提出更激进的技术与商业情景：2027 年的 AI 进步相当于三个 2024 年，2028 年可能出现超级智能，2027 年底前沿实验室合计年化收入可能超过一万亿美元，许多高估值企业的优势则可能折旧。

一个人对技术供给的预判较准，是否意味着他对市场规模和利润分配的判断也值得相信？下文回测 2024 年公开原文；新信分析限于报道和[阅信者 JP Caparas 的公开核查](https://news.sulat.com/2026/11/28/situational-awareness-letter/)披露的内容，结合截至 2026 年 11 月的独立研究检验其推演。

## 一、一封激进股东信，为什么值得认真读？

### 从数量级推演到技术时间表

在 2024 年的 [Counting the OOMs](https://situational-awareness.ai/from-gpt-4-to-agi/) 中，他将能力进步拆成训练算力、算法效率及能力释放：前两者分别假设每年增加约 0.5 个 OOM（一个 OOM 为十倍），后者来自长上下文、推理时计算、工具和长期任务执行。他认为 2027 年达到 AI 研究员或工程师级能力相当可信；在[智能爆炸篇](https://situational-awareness.ai/from-agi-to-superintelligence/)中进一步设想，若大量 AI 研究员自动改进算法，十年左右的算法进步可能压缩到一年以内。

[Epoch AI 2022 年的研究](https://epoch.ai/publications/compute-trends)早已记录训练算力高速增长。其增量不是发现这条趋势，而是把多个增长因素与研发反馈、资本动员组合成有时间节点的推演。

### 两年后，哪些判断得到了支持？

![2024 年预测的 2026 年最大训练集群约 100 万 H100 等效算力，与 2026 年 Colossus 2 整个数据中心约 147.5 万 H100 等效算力的量级对照](../../assets/images/blog/ai-acceleration-outlook/opening-forecast.svg "据阿申布伦纳 2024 年预测表及 Epoch AI 2026 年 11 月 23 日设施估算自绘。两者数量级接近，但设施汇总并不等于单一同步训练集群。")

| 2024 年预测或假设 | 截至 2026 年 11 月的对照 | 判断 |
|---|---|---|
| 训练与算法效率持续增长，能力释放 | [OpenAI 研发报告](https://openai.com/index/research-acceleration-jagged-frontier/)显示 Agent 进入真实科研工作 | 方向支持，算法倍数未精确回测 |
| 百万 H100e、1 GW 集群 | [Epoch 设施估算](https://epoch.ai/data/ai-data-centers/directory/colossus-2)：147.5 万 H100e、1.246 GW IT 功率、472 亿美元估算成本 | 量级接近，设施不等于单一训练集群 |
| 2026 年全球 AI 年度投资约 5000 亿美元 | [IEA 预测](https://www.iea.org/reports/powering-artificial-intelligence/executive-summary)大型云与数据中心运营商当年资本开支超 7000 亿美元 | 资本动员支持，非同口径实际全年投资 |
| OpenAI 2024 年末至 2025 年初达百亿美元年化收入 | [Reuters](https://www.reuters.com/business/media-telecom/openais-annualized-revenue-hits-10-billion-up-55-billion-december-2024-2025-06-09/)：2024 年末约 55 亿，2025 年 6 月达 100 亿美元 | 量级兑现较晚 |
| Google 或 Microsoft 2026 年前后达千亿美元 AI 产品年化收入 | [Alphabet 业绩会](https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/)的云业务收入不能等同 AI 产品收入 | 未确认 |
| 开放模型更难跟上前沿 | [Epoch 2026 年 5 月研究](https://epoch.ai/data-insights/open-closed-eci-gap)：最强开放权重模型平均落后约四个月 | 巨大持久鸿沟的解释受挑战 |
| 2027 年 AI 研究员级 AGI，之后智能爆炸 | [真实工作评估](https://epoch.ai/publications/how-good-are-fable-5-2-and-gpt-6-2-astra-at-real-work)尚未普遍达到员工直接发表标准；[METR](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/)发现研发辅助加速 | 前置条件部分形成，核心期限未到 |

这不是其全部预测的命中率。技术与基础设施的方向、量级获得较强支持，收入兑现和完整岗位能力的证据更弱；2028、2030 年巨型集群也仍未到期。**可信度应该沿已验证的机制传递，而不是从预测者的历史成绩直接传给所有新结论。**

## 二、智能正在参与扩张智能的供给

### 两条研发反馈为什么会改变生产能力

新信在软件与物理两个层面提出研发反馈：前者通过算法、训练与实验改进提高已有算力的效率，后者设想从 2028 年起通过芯片设计、机器人及设施建设扩大实际算力供给。[报道所附《The Two Loops of RSI》](https://www.huxiu.com/article/4909287.html)呈现了这两条路径。

![AI 参与研发可能通过改进训练和实验提高算力效率，也可能通过芯片设计和设施建设扩大实际算力。后者仍是有条件的设想。](../../assets/images/blog/ai-acceleration-outlook/rd-feedback-loops.webp "据腾讯科技报道所附《The Two Loops of RSI》整理。算法提效已有早期信号，物理反馈是阿申布伦纳对 2028 年起的设想。两者都不足以证明 AI 已能自主完成研发。")

技术反哺技术并非首次发生：[计算机辅助集成电路设计](https://www.computerhistory.org/siliconengine/computer-aided-design-tools-developed-for-ics/)已有历史先例，[AlphaEvolve](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/)也展示了 AI 在可评价的工程与算法任务中的改进。但[Bloom 等人的研究](https://jenni.uchicago.edu/econ341/readings/Bloom_Jones_VanReenen_etal_2020_AER_v110_n4.pdf)发现维持摩尔定律所需研究投入长期增加。AI 的潜在差异在于能同时参与更多创新环节，反馈能否持续增强仍需检验。

### 研发加速已经得到什么证据？

| 研究与指标 | 观察结果 | 证据边界 |
|---|---|---|
| [METR：AECI 进步速率](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/) | 约 1.9 倍（95% CI：1.5—2.8） | 独立评估；AI 归因不确定，部分内部依据删节 |
| [Anthropic：工程师日均代码](https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/anthropicpbc-sx1ax1.htm) | 超过 2024 年基线的 45 倍 | 代码量，不是研究生产率 |
| [OpenAI：人均记录实验量](https://openai.com/index/research-acceleration-jagged-frontier/) | 2026 年 10 月约为 2025 年基线的 1.68 倍 | 实验量，不是有效成果；与代码数据不同机构 |
| [METR：固定微调任务试验](https://metr.org/notes/2026-11-30-measuring-ai-uplift-on-a-fixed-research-task/) | 新模型组主动人类时间速度比约 1.81（CI：0.98—3.70） | 每组 7 人，未达统计显著；计算支出口径不同 |

代码、实验、研究产出和能力进步有不同的分母。阿申布伦纳也认为，50 倍代码可能只带来约 2 倍实验；其信中算法提速 2—3 倍、综合硬件后整体提速 1.5—2 倍，属于模型估计。

阿申布伦纳在[2027 年技术进步情景图（腾讯科技，东方财富刊载）](https://finance.eastmoney.com/a/202611293942463380.html)中，以 2024 年全年的能力进步量为一个单位，给出三个预测分位。这里的中位数是 3.0，意味着他预计 2027 年一年能完成相当于三个 2024 年的能力进步。

![SALP 原图：Anthropic 内部前沿模型 ECI 历史散点与 2027 年三条预测曲线，P20、P50、P80 分别对应 1.8、3.0、6.2 个 2024 等效进步年。](../../assets/images/blog/ai-acceleration-outlook/progress-2027-source.webp "Situational Awareness LP, AI Progress in 2027: Three Scenarios；腾讯科技报道经东方财富刊载，保留原图坐标、历史散点、三条预测虚线与图注。预测针对 Anthropic 内部前沿模型，并非实测。")

预测区间很宽，研发完全自动化的时间表又依赖另一项假设。[报道中的研发自动化外推图](https://finance.eastmoney.com/a/202611293942463380.html)预计 2027 年 11 月约 95% 的模型研发任务达到 AL5。

![SALP 原图：Anthropic 研发任务 AL1 至 AL5 的自动化比例与逻辑曲线；观测截至 2026 年 8 月，AL5 橙色虚线为假设，2027 年 6 月 50%、11 月 95%。](../../assets/images/blog/ai-acceleration-outlook/rd-automation-source.webp "Situational Awareness LP, Model R&D Automation, Extrapolated；腾讯科技报道经东方财富刊载。原图 AL5 为假设而非拟合，尚无任务被评为 AL5；虚线不能视为实际自动化比例。")

[Anthropic 研发自动化指数](https://www.anthropic.com/institute/measuring-pace-of-ai-development)截至 8 月约 26% 被测任务属于 AI 主导、人监督的 AL4，完全自主的 AL5 尚无被评级任务。OpenAI 报告的 2—4 小时、4—8 小时任务自主成功率分别由 23% 到 46%、13% 到 35%；这说明能力边界正在移动，却不能验证 95% 的外推。此前[RSI 文章](https://marktian-long.github.io/tools/blog/posts/ai-rd-self-acceleration-rsi.html)已区分研发正反馈与完整研究自主权。

### 行业整体进步更快，领先者就一定领先更久吗？

行业提速不等于领先者相对优势扩大。独占的研究工具、算力和反馈可能加快领先实验室的下一次创新；开放研究、成熟工具和经验扩散也可能让追赶者进步更快。

[Anthropic 申报文件](https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/anthropicpbc-sx1ax1.htm)描述了一种可能维持领先的循环：真实部署发现新的失败场景，工具与验证经验改善研发，订单和资本支持下一轮算力投入，新模型再提高既有流程的价值。这是公司描述的机制，不意味着客户数据都可训练、每条因果边都已验证。[OECD 模型市场研究](https://www.oecd.org/en/publications/artificial-intelligence-markets_d531d73f-en/full-report.html)则发现，模型性能价格前沿常在数月内轮换。

单代模型领先很短，企业仍可能通过持续更新保留优势；但需要比竞争者更有效地获取研发资源，并更快兑现新能力。**研发提速只是行业变化，相对提速与持续商业反馈才可能形成单个企业的竞争优势。**

## 三、当智能可以持续工作，市场会如何扩张？

### 需求不再只是增加用户数

阿申布伦纳认为市场低估了 AI 能力提升可能带来的收入增长。他把 OpenAI 与 Anthropic 的合计年化收入和已发布最佳模型的 Epoch Capabilities Index（ECI）历史数据拟合，再把两家 2027 年末合计收入的买方预期（2000 亿—3000 亿美元）映射到曲线。下图是[股东信 Figure 23 的公开媒体刊载版本](https://longbridge.com/en/news/307199676)。

![SALP Figure 23 原图：横轴为已发布最佳模型的 ECI，纵轴为 OpenAI 与 Anthropic 合计年化收入（对数轴）。灰色市场预期 2000 亿—3000 亿美元，对应 0.3—0.6 进步年；蓝色虚线为不计采用滞后的外推。](../../assets/images/blog/ai-acceleration-outlook/lab-revenue-fit-source.webp "Situational Awareness LP, Lab Revenue by Years of Progress, No Lag（Figure 23）；华尔街见闻逐图分析经 Longbridge 刊载。纵轴为合计年化收入对数尺度，实线是历史拟合，虚线为预测，不计采用滞后。")

灰色带是市场收入预期，蓝色虚线是作者延伸历史拟合得到的预测。把灰色带对应的位置读回横轴，就得到相应的技术进步量。

举个假设例子：如果 2024 年能力指数从 100 涨到 120，那么 2024 年的进步量就是 20 点。市场收入预期在他的拟合模型中只对应增加 6—12 点（2024 年进步量的 30%—60%），而他预测 2027 年会增加 60 点（2024 年的三倍）。这就是 0.3—0.6 与 3 个“2024 等效进步年”的区别；例子中的指数仅用于解释，并非原始数据。

**但市场预计收入较低，不一定是低估了技术进步。** 也可能是预计客户采用较慢、价格下降或付费需求有限。仅凭收入预测，无法区分技术进步量与商业转化速度。股东信因此另设采用过程模型；[腾讯科技报道](https://www.huxiu.com/article/4909287.html)所述的 1200 亿—2000 亿美元则是 Anthropic 单家买方预期，不能直接与两家合计的反推混用。


| 原信模型 | 口径与假设 | 2027 年末年化收入运行率 |
|---|---|---|
| Figure 23：不计采用滞后 | OpenAI + Anthropic 合计；1、2、3 个 2024 等效进步年 | 约 5070 亿、1.8 万亿、6.3 万亿美元 |
| Figure 24：加入采用过程 | 两家合计；实际收入向能力所对应的潜在收入水平收敛，半衰期约半年 | 三年进步的中心情景约 2 万亿美元 |
| Figure 34：pacing 情景 | Anthropic 单家；买方预期为 1200 亿—2000 亿美元 | 基金情景：强 pacing 约 4200 亿、pacing 约 7800 亿、无 pacing 约 1.2 万亿美元 |

Figure 24 的半年半衰期意味着：若能力所对应的潜在收入水平保持不变，每过半年，实际收入与该水平的差距在模型中缩小约一半，而不是等半年才开始增长。Figure 34 的 pacing 是主动放慢技术进步，和采用滞后不同。[Longbridge 逐图梳理](https://longbridge.com/en/news/307199676)与[Refine 的公开阅信核查](https://www.refine.ink/blog/situational-awareness-lp-q3-2026-letter)均可对照这些假设。表中数字是基金的情景预测，不是实际收入或独立验证的市场规模。

所以，这里的关键不是把“三年技术进步”乘到收入上，而是检验能力提升能否打开更多可付费任务、客户能否及时采用，以及价格和竞争会怎样改变最终收入。阿申布伦纳提出两条需求扩张路径：

| 需求扩张路径 | 新信的推演 | 必要条件 |
|---|---|---|
| 广度：更多工作可委托 | 从编程进入法律、金融、咨询、研究等领域；约 30 万亿美元全球白领工资池 | 任务可用、责任可承担、客户真实采用；工资并非 AI 收入 |
| 深度：单个客户调度更多智能 | 5 万名高强度使用者 × 每年 2000 万美元 = 1 万亿美元年化收入情景 | 持续并行的合格产出、足够净收益和真实付款 |

高度持久化多智能体系统（Highly Persistent Multi-Agent，HPMA）是第二条路径的载体：管理 Agent 协调大量执行 Agent，跨数天或数周持续推进工作。一个客户可能不再只购买软件席位，而是购买可调度的数字产能。

![管理 Agent 协调查资料、做分析、写报告三项工作，经过权限和质量复核后，部分材料仍需补证，合格成果才能交付。](../../assets/images/blog/ai-acceleration-outlook/parallel-work.webp "假设一个客户同时委托多项工作。若权限受限或复核跟不上，增加的可能只是待审稿。市场能扩大多少，还要看客户实际为多少合格成果付款。")

| 高强度使用的现实信号 | 规模与口径 |
|---|---|
| [OpenAI 内部研发](https://openai.com/index/research-acceleration-jagged-frontier/) | 每研究员每天 5.7 个 Agent-days，部分训练团队约 8 个；按 8 小时运行计算，不等于等效员工。10 月标价折算日支出中位数 2400 美元、P90 约 23000 美元，并非外部客户付款 |
| [基金自报 Claude 支出](https://www.huxiu.com/article/4909287.html) | 过去 30 天支出折年：10 月 30 日约 2300 万、11 月 18 日约 1800 万美元，属于基金整体短期支出 |
| [Anthropic 客户披露](https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/anthropicpbc-sx1ax1.htm) | 截至 9 月末，过去 12 个月贡献至少 10 万美元收入的客户逾 11,900 家，前一年逾 950 家；约 250 家达 1000 万美元。企业客户不是独立研究员 |

数字产能并不能直接出售给所有客户。[OECD 的 25 个组织访谈](https://www.oecd.org/en/publications/agentic-ai-in-organisations_1257a26f-en.html)显示，实践仍集中在可验证、可逆或有监督检查点的任务。[企业 Agent 工作组织](https://marktian-long.github.io/tools/blog/posts/multi-agent-work-organization.html)涉及的权限、协调与专业责任，会影响可委托的真实任务量；[Agent 业务价值测量](https://marktian-long.github.io/tools/blog/posts/agent-business-value-measurement.html)中的合格交付与实际付款，则决定市场是否真正扩大。

### 单位智能更便宜，为什么总支出还可能增长？

阿申布伦纳把前沿实验室比作不断改进发动机的制造商：旧能力逐渐廉价，但新能力可以解锁新的付费任务。这两种力量同时存在。[Epoch AI](https://epoch.ai/publications/the-plunging-price-of-thought)估计选定评测的同表现最低推理价格自 2023 年以来平均每季度下降约 47%；OECD 的质量调整价格指数在 2024 年 1 月至 2026 年 4 月下降近 80%。这是能力取得价格，而非完整工作成本。

[OpenRouter 2026 年 11 月 26 日的付费使用报告](https://openrouter.ai/blog/insights/is-jevons-paradox-holding/)提供了一个更直接的对照：

![OpenRouter 2026 年付费样本中，Token 用量约为年初的 44 倍、总支出约为 7.6 倍，平均 Token 单价下降约 83%；横条按同一相对倍率比例绘制。](../../assets/images/blog/ai-acceleration-outlook/usage-spend-divergence.svg "据 OpenRouter 2026 年 11 月 26 日报告，以 1 月 5 日当周为 1，自绘两项指数的量级对照。样本仅包含平台付费流量，不含免费模型、自带密钥、转售及内部账户；不代表全行业或因果价格弹性。")

10 月初以来，平台支出基本持平，用量仍增长。报告计算的用量与价格对数变化之比从 Q1/Q2 的 5.4/5.5 降至 Q3 的 1.6、Q4 截至 11 月 16 日的 1.2。模型组合、需求和价格共同变化，下一轮能力突破也可能重新推动支出，不能外推为整个市场的因果弹性。


### 万亿美元收入又不等于万亿美元价值

新信估计 Anthropic 推理毛利率约 86%、计入训练算力后利润率约 42%，并判断自由现金流为正，报道没有披露完整计算口径。[SEC 申报的未经审计数据](https://www.sec.gov/Archives/edgar/data/2130357/000162828026068676/anthropicpbc-sx1ax1.htm)则显示：2026 年前九个月收入 332.42 亿美元（按量约 263.06 亿、订阅约 69.36 亿），GAAP 经营亏损 12.60 亿美元，调整后经营利润 40.81 亿美元。

不同期间、成本与调整项不能直接互换。每一代新能力可能创造收入，却同时需要投入下一代训练、研发和部署。**供给扩大既可能解锁新市场，也可能通过降价把已有任务的收益留给客户。用量、收入和利润不是同一条增长曲线。**

## 四、供给扩大之后，谁掌握新的稀缺性？

### 为什么同一轮技术进步会产生相反的竞争结果

[此前的价值捕获文章](https://marktian-long.github.io/tools/blog/posts/ai-innovation-value-capture.html)已区分价值创造、企业回报与市场估值。本篇进一步关注 AI 如何同时改变优势的形成速度和被替代的速度。

| 竞争位置 | 可能保留收益的条件 | 可能削弱优势的条件 |
|---|---|---|
| 模型实验室 | 持续创造可付费的新能力，研究与商业反馈 | 追赶、已有能力降价、持续研发成本 |
| 硬件、云、能源与数据中心 | 容量、性能和建设周期受限 | 能效、替代技术、扩产和需求变化 |
| Agent 与分发平台 | 工作入口、记忆、权限、交易与分发 | 多模型、互操作、数据迁移与新中介 |
| 行业应用与在位企业 | 客户、业务知识、工作流、信任及交付 | 实现成本下降、客户自建与入口被绕过 |

这不是互斥的企业分类。客户获得的低价、更多选择和效率收益，也可能成为客户剩余，而非生产者的经济租金。对供应商来说，控制稀缺资源只有转化为可持续净回报才有经济意义。

### 基础设施的稀缺性，也会被智能的供给改变

[信中的上游投资逻辑](https://www.huxiu.com/article/4909287.html)看好存储、能源和算力：持续推理、Agent 状态与中间数据增加 HBM、DRAM、NAND 的需求，但不同存储的带宽、容量和延迟决定替代空间；电力则受并网与设施建设周期限制，[IEA 的研究](https://www.iea.org/reports/powering-artificial-intelligence/executive-summary)也指出这类现实约束。

他的定价推演从过去每千瓦时算力对应约 1—2 美元收入，增加至虚拟实习生工作的 5—10 美元，远端甚至设想数百美元，并预测 2029 年现货算力约 26 美元/kWh（其估计市场约 1.66 美元/kWh）。这是按耗电量折算的计算服务价格，不是电价，也不等于供应商利润。

[产业史母篇](https://marktian-long.github.io/tools/blog/posts/ai-industry-history-mechanisms.html)讨论过瓶颈迁移。此处的新增变量是两条研发反馈可能同时改变需求和供给：算法优化降低单任务用量，也创造新负载；物理反馈可能改善制造与建设效率。因此，不能一面假设超级智能推高需求，一面冻结供应商的成本、竞争者和扩产能力。

### 产业的进入门槛下降，为什么规模化优势仍可能存在？

Agent 可以替用户选择模型和服务，却仍需要关键业务状态、权限、验证与责任。[OECD Agent 竞争研究](https://www.oecd.org/en/publications/competition-and-agentic-ai_d1a3ee15-en/full-report/component-6.html)认为，调用第三方模型降低了开发门槛，但规模化仍依赖数据、集成与分发。记忆、配置和历史记录能否迁移，会影响切换成本；Agent 也可能成为新的中介。[此前的交易协调权文章](https://marktian-long.github.io/tools/blog/posts/agentic-commerce-transaction-control.html)讨论了入口和收益的分离。AI 提速后，挑战者与在位平台都可能更快补齐功能，先发布不等于长期占有客户。

阿申布伦纳将替代逻辑延伸至芯片设计、制造（NVIDIA、ASML、台积电）、软件入口（Windows、Office、App Store）和药企专利。但知识容易复制，不等于工艺、生产、验证、渠道与责任都能同步复制。在位企业也可以利用智能。[NBER 七国企业调查](https://www.nber.org/papers/w34836)中，78% 的受访企业使用 AI，约 2% 的企业贡献过半支出；高管自报数据反映使用强度分化，并不证明因果优势。[组织资本研究](https://www.nber.org/papers/w35684)和[软件交付研究](https://doi.org/10.3386/w35275)也提示：已有组织能力不同，代码增幅远大于发布量增幅，但新 Agent 可能直接改善下游交付。正如[软件买与建的讨论](https://marktian-long.github.io/tools/blog/posts/ai-saas-build-vs-buy.html)，客户与供应商都能使用 AI；其效果取决于可复制资产和仍然稀缺的互补资产。

### 从优势的强度，转向优势能够持续多久

[信中的资产重估推演](https://www.huxiu.com/article/4909287.html)还涉及标普 500 企业、债券、地产、黄金和《蒙娜丽莎》：利率、机器人建造乃至远期采矿可能改变部分资产的稀缺性，而生产相似物品并不能复制历史文化价值。这些远端情景不是实证结论，但揭示了他的投资逻辑——在稀缺性消失前收回资本，或寻找不易被替代的独特资产。

假设一项差异化创新投入 120，采用后每月产生 20 的新增净现金贡献。客户在第 2 个月开始使用，预计第 8 个月回收；不同替代时间带来不同结果：

![两种假设回收窗口：采用均在第 2 个月开始，原预计第 8 个月回收投入；差异在第 10 个月被替代时可以回收，在第 5 个月被替代时不能回收](../../assets/images/blog/ai-acceleration-outlook/acceleration-conditions.svg "假设算例，非实际企业数据。均投入 120、采用后每月增加净现金贡献 20，差异被替代后新增贡献停止；暂不计折现、残值与追加研发。AI 可能加快创新，也可能加快替代；采用、追赶和回收的相对速度决定这次投入能否收回。")

如果 AI 同时加快创新和采用，回收可能提前；如果主要加快模仿，客户采购、验收和回款却不变，回收窗口反而缩短。共享研发可以跨代复用，连续创新也可能续上窗口，因此不要求每次更新单独回收。基础设施企业则需要比较建设、利用率、需求持续时间与设备寿命。

[美国电气化研究](https://www.nber.org/papers/w28076)发现，供电条件更好的地区可以更早获得生产率收益。历史没有规定固定的产业等待期；AI 是否能同时缩短配套建设和客户采用，仍应在具体行业检验。

**技术进步可以加快优势的形成，也可以加快优势的消失；真正值得判断的是企业能否在不断变化的差异中持续获得足以覆盖投入的回报。**

## 五、怎样判断价值会留在哪里？

回到新信，技术方向的部分验证提高了相关机制的可信度，却不能代替后续商业条件的验证。

| 新预测 | 现阶段评价 | 需要继续观察 |
|---|---|---|
| 研发继续自加速 | 较强现实信号，持续复利未证 | 同口径进步速率、有效实验 |
| 2027 年三个 2024 等效年 | 具体倍数不确定 | 可比能力量尺、实验资源 |
| 2027 年研发大面积自主、2028 年超级智能 | 高影响情景，时间表未验证 | 完整自主研究与关键判断 |
| HPMA 扩大工作和需求 | 高强度使用已出现，广泛采用未证 | 合格交付、权限、实付和留存 |
| 2027 年底年化收入超万亿美元 | 激进经济情景 | 真实需求、价格、收入与成本 |
| 2028 年起物理反馈明显加速 | 设计优化有先例，设施扩张未证 | 芯片量产、工期、资本与电力 |
| 2029 年现货算力约 26 美元/kWh | 具体价格低于方向判断的可信度 | 成交价格、产能和替代 |
| 大量企业优势与资产价值折旧 | 值得检验，终局未知 | 可信替代、在位适应和净回报 |

对 AI Builder，可以把这些观察落实到四种速度：新能力形成、竞争者追赶、客户采用和投入回收。例如，一项 AI 质检产品若主要靠复杂提示词补偿当前模型缺陷，下一代模型可能快速抹平差异；若它能组织真实业务对象、规则、权限、人工裁决和持续反馈，使更强模型更经济地满足验收要求，则可能随模型升级增值。但客户可迁移的数据不当然属于服务商的护城河。判断投入时，应在相同质量、范围和责任下比较客户自建与采购，衡量采用前后的净贡献及替代风险。

![模型升级可能消除依靠提示词弥补的差异，也可能让已经接入业务规则、权限与复核的质检产品降低交付成本。](../../assets/images/blog/ai-acceleration-outlook/inspection-value.webp "以 AI 质检为例。模型升级后，客户自建也可能变便宜。要在相同质量、范围和责任下重新比较，才知道哪些差异还值得付费。")

基金自身的经历也说明路径的重要性。据[报道](https://www.huxiu.com/article/4909287.html)，其 7 月月度回撤 67%、三季度净亏损 65%；约 1.6 倍多头和 1 倍空头的配置未能实现预期对冲，导致平仓、减持和风控重建。技术终局即使正确，投资或产品也可能在兑现之前承受不住持续成本。因此，可逆试验与长期资源承诺需要分别判断。

AI 的特殊性在于，它可能同时改变下一代技术的生产方式，以及竞争者和购买者的选择。**企业能否持续获得经济回报，不由当前技术领先或资源稀缺单独决定，而取决于能否持续创造客户愿意付费的差异，并在差异被替代前取得足以覆盖投入的回报。**

## 参考资料

### 2024 年原始预测

- [Leopold Aschenbrenner：From GPT-4 to AGI: Counting the OOMs](https://situational-awareness.ai/from-gpt-4-to-agi/)
- [Leopold Aschenbrenner：From AGI to Superintelligence](https://situational-awareness.ai/from-agi-to-superintelligence/)
- [Leopold Aschenbrenner：Racing to the Trillion-Dollar Cluster](https://situational-awareness.ai/racing-to-the-trillion-dollar-cluster/)

### 2026 年股东信公开转述与媒体报道

- [腾讯科技，2026-11-29：爆仓的“AI股神”写了一封167页的长信（虎嗅转载）](https://www.huxiu.com/article/4909287.html)
- [腾讯科技同文，东方财富刊载（2026-11-29，完整来源图表）](https://finance.eastmoney.com/a/202611293942463380.html)
- [JP Caparas，2026-11-28：股东信核查（阅信者分析，非原信）](https://news.sulat.com/2026/11/28/situational-awareness-letter/)
- [Longbridge：66 Charts from Situational Awareness Partners' Letter，2026-11-30（逐图梳理，二手资料）](https://longbridge.com/en/news/307199676)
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
- [当 AI 开始替用户付款，谁真正拥有交易？](https://marktian-long.github.io/tools/blog/posts/agentic-commerce-transaction-control.html)
- [企业 Agent 产品，应该围绕谁来组织工作？](https://marktian-long.github.io/tools/blog/posts/multi-agent-work-organization.html)
