---
category: 行业
tags: []
topics: ["产业史","人机协作"]
concepts: ["任务分配","雇佣关系","决策权","企业边界","管理层级"]
share_quote: "公司雇一个人的价值，有时恰恰在于今天还不知道明天要让他做什么。"
relations: [{"slug":"ai-industry-history-mechanisms","type":"builds_on"},{"slug":"llm-reshapes-software-roles","type":"revises"}]
review_map: {"src":"assets/images/blog/ai-tasks-and-jobs/knowledge-review.webp","alt":"从清理软件开关到调度货车，比较任务改变后谁能重新安排工作","caption":"假设两名工程师已答应帮另一组三天，谁能改派？临时团队也能重分职责，外包同样可以长期授权。"}
---

# AI 能按任务干活，公司为什么还要设岗位？

> AI 可以接下清单上的活，还能找出清单漏掉的事。公司要不要长期留一个人，得看新情况出现后，原先答应给别人的时间和资源能不能重新安排。

---

![机械夹爪悬在挂着「永久」标牌的开关前，旁边仪表的指针指向红区](../../assets/images/blog/ai-tasks-and-jobs/permanent-switch.webp "开关上挂着保留标记，仪表却提示它正在消耗资源。AI 生成概念插画。")

OpenAI 让 AI 清理代码时，碰到了一个标着「永久」的开关。

做软件实验时，工程师常用一个开关控制哪些用户能用到新功能。实验结束了，用不到的开关可以拆掉。这个开关在运行时很费算力，有那个标记在，清理起来却得多想一步。万一平常用不上，出了故障却得靠它关掉某项功能呢？

[OpenAI 工程师 Rodrigo Roim 写道](https://developers.openai.com/blog/maintaining-software-with-the-gpt-6-family)，模型查出了开销，把这件事交给人复核。团队最后拆掉了这个开关，估算受影响最大的服务省下了 0.42% 的 CPU 用量。

这件事里，我最感兴趣的是 AI 停下来的那一刻。

在[张小珺和曾鸣的访谈](https://www.aicoin.com/zh-Hans/article/552084)里，曾鸣设想了一种组织方式。公司把任务发出来，人和 AI 围绕任务协作，谁有能力谁就认领。顺着这个设想，他进一步推断，岗位可能会消失，传统的命令层级也会消失。

那我们试一试。把「查清这个开关在干什么」发出去，有人接。再发一条「删掉它」，也有人接。两张任务单之间，还差谁点个头？

## 一、要是连点头也能发成任务呢？

很容易想到第三张任务单。找一个熟悉这套系统的人，判断开关能不能删。

OpenAI 在[另一次大规模清理中](https://developers.openai.com/blog/maintaining-software-with-the-gpt-6-family)就把评审分给了熟悉各个项目的团队。五名工程师一边做手头的其他项目，一边用 AI 在多个代码库里排查，主要工作花了大约两周，团队合并了 1,400 多份代码改动。五个人是推动这轮清理的人，参与评审的工时也得算进去。

到这一步，按任务协作还挺顺。连找谁评审，AI 都可以先翻一遍代码的修改记录，列出最合适的人选。

假设复核开关的工程师得出了另一个结论。这个开关还管用。拆掉它能省下一笔开销，但得先补一套故障时的应急方案。偏偏最懂这套系统的两个人，接下来三天都排满了。他们答应去帮另一个团队上线新功能。

就算两个团队都认可应急方案更要紧，另一个团队也已经向客户承诺，周五能用上新功能。谁能把这两个人调过来？谁去告诉客户，周五得往后挪？

在[产业史系列的第一篇](https://marktian-long.github.io/tools/blog/posts/ai-industry-history-mechanisms.html)里，我谈到过，技术上能做的事，责任未必也能移交。[第二篇](https://marktian-long.github.io/tools/blog/posts/ai-innovation-value-capture.html)讨论的是企业能留下多少回报，谈到提前承诺资源带来的风险。回到这家公司内部，争议恰好落在那份早就给出去的承诺上。

**你可以请最懂系统的人判断该不该改，却未必能凭他的判断，调走另一个团队已经排好的三天。**

那就再发一张任务单，临时找个人来负责整个项目，连这三天也交给他安排。这样总可以了吧？

## 二、临时组的团队，能不能连负责人也临时找？

2017 年，斯坦福等机构的研究者在[一项叫作「闪电组织」的研究](https://hci.stanford.edu/publications/2017/flashorgs/flash-orgs-chi-2017.pdf)里，让三支团队通过线上劳动力市场组队做项目。候选人事先通过了技能筛选。项目开始后，[系统自动招到一个人的中位耗时只有 13.7 分钟](https://hci.stanford.edu/publications/2017/flashorgs/flash-orgs-chi-2017.pdf)。

其中一支团队要做一个安排客户工作坊的网站。负责人碰上了两件挺有意思的事。

后端组长做不出合适的计划。项目负责人请他继续写代码，换了一位组员带队。设计组刚好倒过来。有位设计师交的样稿，项目负责人不满意，却很欣赏他的带队能力。于是他当了组长，手上剩下的设计稿分给了另外三个人。

两个动作放在一起看，写代码和带队能拆开，画稿和带队也能拆开。谁来带队，干了几天再换都来得及。

可假如当初跟那位设计师只约好交三张图呢？你可以再问一句，愿不愿意改成带队。他也可以回答，图我会按时交，带队的事得另谈。

**临时团队也能有负责人。关键在于，大家在接活的时候，已经同意他以后可以改动哪些安排。** 研究者搭的平台本来就允许设置角色和汇报关系。这项研究展示了临时团队如何换人换岗，没证明团队一定会长出层级，更没证明谁必须长期受雇。

1951 年，赫伯特·西蒙用[一段水泥人行道](https://www.wiwi.uni-bonn.de/kraehmer/Lehre/SeminarSS09/Papiere/Simon_theory_employment_relation.pdf)讨论过雇人和买成品的区别。你可以跟人约好，按要求给我铺好这段路。也可以雇人来修路。用后一种约定，今天先定好工作范围，具体明天先修哪一段，可以明天再说。

乍一看，第二种约定有点奇怪。连活都没想好，怎么就先答应付钱了？

因为明天知道的事，可能比今天多。放回那个开关，上午查完它的用途，下午才知道最该做的是补应急方案。如果昨天按单买的是「删开关」，今天得重新谈范围和价钱。如果约好的是「这三天听你安排，做系统维护」，两个人就可以直接去补应急方案。

**公司雇一个人的价值，有时恰恰在于今天还不知道明天要让他做什么。**

当然，雇了人也有说了不算的事。西蒙把一份约定拆得很细。有些事双方事先写定，有些留给雇主以后决定，还有些由干活的人自己拿主意。换个任务要多付出多少代价，双方越容易在这件事上起冲突，越值得提前讲清楚。

反过来，公司也可以跟外部团队约好，接下来半年，每周留出两天给我，具体做什么到时候我再说。既然花钱也能买到临时改主意的余地，公司为什么还要自己养一支队伍？

## 三、给卡车装上电脑，为什么有的货主自己运，有的更愿意找人运？

先看一辆停在装货台前的卡车。车到了，货还没备好。能不能让司机再等半个小时？

两位经济学家乔治·贝克和托马斯·哈伯德研究[美国货运业的自营与外包](https://www.kellogg.northwestern.edu/faculty/hubbard/papers/makebuyaer.pdf)时，就举了这个例子。多等半小时，有时刚好够装完货，有时却会让车错过下一单。货主最清楚这批货有多急，承运人最清楚下一单能赚多少钱。即使合同写了超时罚金，双方仍有理由再谈一次。

按论文的区分，如果货主掌握这辆车的调度权，在不违反其他约定的前提下，他可以让车等。要是调度权在外部承运人手里，超出原来约定的部分就得跟对方商量。

[论文第 555 页](https://www.kellogg.northwestern.edu/faculty/hubbard/papers/makebuyaer.pdf)有个脚注，值得多看一眼。**自营车队的车可以是租的，开车的人也可以是短期雇来的。** 货主想留在手里的，是临时改动车程的权利。为了让车多等半小时，他未必需要把司机长期雇下来。

那时，卡车上开始装电脑。两位研究者用[美国 1987、1992 和 1997 年的货车调查](https://www.kellogg.northwestern.edu/faculty/hubbard/papers/makebuyaer.pdf)，分开看了两类设备。

一种是行车记录仪。司机回到车队，交上一张软盘，调度员就能看到车开得多快、每站停了多久。比如往零售店送货，司机还要帮忙卸货、分拣。只看一天跑了多少公里，很难分清他是在送货点多忙了半天，还是在路上耽搁了。多了行程记录，货主自己管这支车队就容易了一些。

软盘有个很实际的局限。**等你读到它，车都回来了。** 想趁车还在外地时给它找一趟回程货，已经晚了。

另一类系统多了实时定位和通信。调度员知道哪辆车刚好在附近，可以发消息让司机顺路去取货。对同时接许多家生意的承运人，这就特别有用。你家的车送完货也许只能空着回来，他却有机会接上隔壁厂的货。

![左侧车辆回场后读取行程记录，右侧调度员在车辆返程前为它匹配另一家货主的货物](../../assets/images/blog/ai-tasks-and-jobs/truck-dispatch.svg "同一类车载技术，一项能力方便货主管车，另一项方便承运人调车。根据 Baker 与 Hubbard 的研究绘制，示意两种机制。")

[论文的结果](https://www.kellogg.northwestern.edu/faculty/hubbard/papers/makebuyaer.pdf)里，行车记录仪有利于自营的关系，主要出现在司机还兼做其他工作的运输中。在司机不太需要兼做其他工作的那一组，没有观察到同样的关系。实时调度的优势则把更多业务推向外包。作者对具体幅度很谨慎，尤其是两种作用各占多少。

这给了我们一个看 AI 的办法。**同一项技术，可能既让公司更容易自己管，也让外部团队更容易替多家客户干活。要看哪一方原来最头疼的事，恰好被它解决了。**

比如 AI 把一套老系统的来龙去脉、故障记录和测试方法整理清楚了。公司里原本只有一个人敢改它，现在同组的人也敢接手。可如果这些资料交给外面的工程师也一样好用呢？

## 四、明天再碰到那个开关，谁能改计划？

外部团队其实早就在卖这种服务。[AWS 的一项托管服务](https://docs.aws.amazon.com/managedservices/latest/accelerate-guide/acc-sd.html)约定，遇到告警或需要恢复服务时，可以在限定情形下直接调整客户的基础设施。但它不会修改客户的应用代码。哪天出故障、哪台机器要处理，签约时都不知道，能改到哪一层却可以先说好。

要是客户连下一次碰到这类事该怎么处理都还没想好，AI 能再往前走多远？

做编程工具的 Factory 把 AI 用在了自家的销售运营上。按[团队的介绍](https://factory.com/news/self-improving-gtm-engine)，每登记一笔新交易，都要核对客户账户里的信息。这件事过去需要一支专门的交易运营团队来做，现在可以交给一条自动运行的工作流。

团队还介绍了另一项工作。AI 助手 Droid [每天在客户管理系统 Salesforce 里做 30 多项数据检查](https://factory.com/news/self-improving-gtm-engine)。已有规则管得着的错误，它直接改。它还会提出新规则。团队把统一业务口径、制定规则列在了人的职责里。

假设同一位客户在两个地区各有一家子公司。AI 发现两个销售团队都登记了同一笔订单，可以建议合并。可一旦合并，这笔业绩算给哪个销售团队？如果下个月所有同类订单都要这么算，谁能让两个团队都接受？

我在[《LLM 重构职场》](https://marktian-long.github.io/tools/blog/posts/llm-reshapes-software-roles.html)里把协调推进、治理决策写成了相对稳定的工作。现在我会给那句话加一个限定。**要有人处理这类分歧，和要有一个人专职处理这类分歧，是两个判断。** Factory 的自述能说明一项工作换了做法，没告诉我们原先做这件事的人去了哪里。

开头的团队该怎么判断，值不值得留一个长期负责系统维护的人？

让 AI 多做一点。除了找出那个开关，再让它把依赖关系、测试结果、出错后怎么恢复都准备好，换一个同样有经验的团队接手。假定质量和风险要求相同，看看工作还会在哪儿停下来。

| 接手后遇到的情况 | 可以先试的安排 | 还得留意什么 |
|---|---|---|
| 拿到资料就能照清单做完 | 按次委托，完成后验收 | 交接和返工花了多久 |
| 隔三差五有新情况，处理权限约得清 | 轮值或持续托管，范围内直接处理 | 例外有多少次要重新谈 |
| 经常得推迟别的项目，改动对客户的承诺 | 给长期负责的人明确的改派权 | 少掉的等待和损失，值不值得这份长期投入 |

这是对同一个假设场景的三种推演。真要做比较，别只盯着新方案快了几天。把那两个工程师调来以后，原来那位客户多等了多久，也得记上。

如果轮值的人按约定就能处理，专门设岗的理由就弱了。即使确实需要一位长期负责人，团队也还可以让现有成员兼任。只有反复出现大家都无权解决的冲突，才值得拿多设一层管理的代价，和每次临时找人协调的损失比一比。

所以，看到一份岗位说明书上的十件事，AI 已经能做九件，我会再翻一翻这个团队上个月改过的计划。

那两个人的三天，最后是怎么挪出来的？是 AI 找到了一套现成的应急方案，两边谁都不用等了？还是有人决定把交付推到下周一，亲自去跟客户重谈，并且接下了延期的后果？

如果换谁接手都能按约定把事情办好，这个岗位就有可能跟着那九件事一起消失。**如果每次改计划都得重新争取别人的时间，反复协商的损失又超过长期设岗的代价，公司就有理由保留一个能做这种取舍的岗位。**

## 参考资料

### 访谈与企业实践

- [张小珺对话曾鸣，产业史与 AI 原生组织，访谈转载](https://www.aicoin.com/zh-Hans/article/552084)
- [Rodrigo Roim，Maintaining software with the GPT-6 family](https://developers.openai.com/blog/maintaining-software-with-the-gpt-6-family)
- [AWS，AMS Accelerate 服务说明与变更权限](https://docs.aws.amazon.com/managedservices/latest/accelerate-guide/acc-sd.html)
- [Roman Malanke，Inside Factory’s self-improving GTM engine](https://factory.com/news/self-improving-gtm-engine)

### 论文与研究报告

- [Valentine 等，Flash Organizations，项目与招募记录见第 6、8–9 页](https://hci.stanford.edu/publications/2017/flashorgs/flash-orgs-chi-2017.pdf)
- [Herbert A. Simon，A Formal Theory of the Employment Relationship，第 294–295、303–305 页](https://www.wiwi.uni-bonn.de/kraehmer/Lehre/SeminarSS09/Papiere/Simon_theory_employment_relation.pdf)
- [George P. Baker 与 Thomas N. Hubbard，Make Versus Buy in Trucking，第 555、559–560、567–571 页](https://www.kellogg.northwestern.edu/faculty/hubbard/papers/makebuyaer.pdf)

### 站内延伸阅读

- [看 AI，不要只问它像历史上的哪一年](https://marktian-long.github.io/tools/blog/posts/ai-industry-history-mechanisms.html)
- [技术最领先的人，为什么不一定拿走最大的价值？](https://marktian-long.github.io/tools/blog/posts/ai-innovation-value-capture.html)
- [LLM 重构职场：不是谁消失，是每个人都在变](https://marktian-long.github.io/tools/blog/posts/llm-reshapes-software-roles.html)
