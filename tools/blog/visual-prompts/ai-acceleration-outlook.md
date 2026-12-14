# 当智能开始扩张自身供给，价值会流向哪里？｜视觉制作记录

## 正式图组 · 2026-12-14

- [正式文章](https://marktian-long.github.io/tools/blog/posts/ai-acceleration-outlook.html) · [唯一正式源稿](../../../docs/blog/ai-acceleration-outlook.md) · [发布提交](https://github.com/MarkTian-Long/marktian-long.github.io/commit/0aaa5b542f552afec4cbf1c5ec62e63d7f8fbec2)。确认稿 `ef8014880b7d93c3d09825a32ec39fd14e0f9bfc`，仅收窄推荐关系，图文及图片字节通过同稿检查。
- [线上浏览器核验](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49315319717)：桌面 1280、手机 390，明暗主题。核对 10 张文内图及 1 张回顾图的公开内容与展示，核对图片尺寸和文内图替代文本，检查回顾图缩放、关闭和首图加载失败的替代文本。

### 制作依据 · 2026-12-13

- 当时工作稿 [drafts/blog/ai-acceleration-outlook.md](https://github.com/MarkTian-Long/marktian-long.github.io/blob/8635af9e3981004cd485f85449eb5f5690e4e58a/drafts/blog/ai-acceleration-outlook.md)，生图依据 `8635af9e3981004cd485f85449eb5f5690e4e58a`，源 blob `3ee8611f509d616eb0c5e8795f59db07c594178a`。本轮仅调整插图、位置、alt、图注及 review_map。上一轮插画回填后 Markdown blob `0730f91c3fabe4cb5c7a502eb95b216d94a8b1c1`。
- [原预览入口，现跳转正式页](https://marktian-long.github.io/tools/blog/previews/ai-acceleration-outlook.html) · 资产目录 `assets/images/blog/ai-acceleration-outlook/`。仅此节下的一组资产生效。旧图与制作细节见[上一提交的记录](https://github.com/MarkTian-Long/marktian-long.github.io/blob/8635af9e3981004cd485f85449eb5f5690e4e58a/tools/blog/visual-prompts/ai-acceleration-outlook.md)。
- 以[企业 Agent 工作组织](https://marktian-long.github.io/tools/blog/posts/multi-agent-work-organization.html)同职能图片为风格参考，使用其等比缩小图。每张单独调用内置图像模型一次，独立上下文，不携带父对话；主会话回显并统一审核。仅回顾图附本篇全文。评分顺序为任务、层级、构图、表现、系列、尺度，各 1–3 分。下列为编辑插图，依据为对应段落和图意，不作为原始证据。

### 单看回顾图能否复述全文

第一章只用旧预测校准技术假设。第二章 AI 参与研发可能扩大供给，算法与物理证据强弱不同。第三章客户可委托的任务和付费可能增加，第四章竞争者也可能追赶或扩产。两者并行，共同决定付费差异可以存在多久。第五章用创新、追赶、采用、回收四种速度判断企业能否在被替代前收回投入。用量不等于利润。

### 原图逐项复核

- opening-forecast.svg 从开篇移至第一章回测表前，保留训练集群与设施汇总的口径差异。
- progress-2027-source.webp 保留历史观测和三条预测。rd-automation-source.webp 保留实线、假设虚线及时间界线。lab-revenue-fit-source.webp 保留对数轴、市场预期和无采用滞后的外推。三张都是被讨论的证据，未修改。沿用既有使用依据与限制。
- usage-spend-divergence.svg 保留同基期倍数。acceleration-conditions.svg 保留两种假设的月份、回收进度和替代窗口。其余更替见下方各块。原[研发反馈图](https://github.com/MarkTian-Long/marktian-long.github.io/blob/8635af9e3981004cd485f85449eb5f5690e4e58a/assets/images/blog/ai-acceleration-outlook/rd-feedback-loops.svg)和[论证图](https://github.com/MarkTian-Long/marktian-long.github.io/blob/8635af9e3981004cd485f85449eb5f5690e4e58a/assets/images/blog/ai-acceleration-outlook/knowledge-review.svg)保留为历史可编辑逻辑源。

### review · knowledge-review

- Brief：从预测回测，经研发反馈和需求竞争双分支，汇合为回报窗口。风格参考 knowledge-review.webp（multi-agent-work-organization，仅取视觉语言）。
- Final Prompt

> 单张横版 4:3 中文认知回顾图。沿用参考图暖纸、藏蓝、橙色和人物排版，全部换题。标题「智能供给提速，价值留在哪里？」核心判断「持续创造客户愿意付费的差异，在被替代前收回投入」。左侧以研究员、芯片和机房串起向下箭头「回测旧预测｜算力规模接近，时间表待验证」→「AI 参与研发｜算法提效已有信号，扩产仍有约束」→「智能供给可能提速」，从此分叉并列「需求扩张？更多任务能否交付、付费？」与「竞争变化？对手也能追赶、扩产」，双箭头汇入「差异能维持到回本吗？」右栏「判断一家企业，看四种速度」依次「创新｜多久做出新差异」「追赶｜多久出现替代」「采用｜客户何时真正用上」「回收｜净回报何时覆盖投入」。底栏「用量增长不等于利润增长」。大字准确，无其他字。以下全文只供理解。

附[同稿全文](https://github.com/MarkTian-Long/marktian-long.github.io/blob/8635af9e3981004cd485f85449eb5f5690e4e58a/drafts/blog/ai-acceleration-outlook.md#L11-L274)，从标题至文末，因原文超长度上限，移除 Markdown 链接地址与包裹符，保留文本、图注、表格及文末来源。

- 原图判断与验收：页头。撤下帆船图，展示回测、供给、两支检验与四种速度。“研究员”“芯片”“机房”“记住”为画面标签。追赶和扩产以问句表达，贴合本篇尚待检验的竞争条件。
- alt：旧预测只校准技术假设。AI 参与研发可能加快智能供给，既让客户能委托更多工作，也让对手更快追赶。两条路径汇合到同一问题，创新、追赶、采用和回收的速度能否让企业在差异被替代前收回投入？
- caption：算力规模接近早期预测，不能据此推定收入或利润。客户采用和付费决定回报何时开始，追赶与替代决定窗口有多长，持续创新可能延长这个窗口。
- 原始尺寸 1448×1086，knowledge-review.webp 1280x960 webp 156090 bytes quality=82，SHA-256 `dbcc383f9990ea3a07d9270f5c9c23130de34bdea26873f70906031464d30af5`，六项 3/3/3/2/3/2。

### inline · supply-opening

- Brief：开篇，从模型参与研发进入供给问题。风格参考 opening-work-organization.webp（multi-agent-work-organization，仅取视觉语言）。
- Final Prompt

> 横版 16:9 无字开篇插画，沿用参考图暖纸雕、深蓝与陶土橙。近处研究员与芯片工程师共同核对屏幕上的神经网络图形和桌上的芯片设计图，窗后机房一排排服务器延向远处。用一条细橙色纸带把屏幕、芯片与机房连起来，表现智能参与下一代算力研发的设想。无字、无数字、无标志。

- 原图判断与验收：新增首图。把技术和产业问题放回研究场景。纸带表示设想，不作工程进度或真实现场证据。
- alt：研究人员核对模型结构与芯片图纸，橙色纸带从屏幕经过芯片延伸到机房。
- caption：概念示意。AI 能帮研究者改进算法，也可能参与芯片设计。从设计图走到真正可用的算力，还要经过制造和建设。
- 原始尺寸 1672×941，supply-opening.webp 1280x720 webp 178460 bytes quality=82，SHA-256 `4f3f8e475489bc3c549226ade1d3e51df65ac5e536ee9d9d0c8b3229cf872ca3`，六项 3/3/3/3/3/3。

### inline · rd-feedback-loops

- Brief：第二章，两条研发路径各自怎样改变算力供给。风格参考 opportunity-handoff.webp（multi-agent-work-organization，仅取视觉语言）。
- Final Prompt

> 横版 4:3 中文纸雕机制图，取参考图暖纸、蓝橙和箭头风格，全部换题。顶端「AI 参与研发」向下分两路。左蓝配实验屏幕「算法反馈｜已有早期信号」→「改进训练与实验」→「同样算力，能力更强」。右橙配芯片和机房「物理反馈｜2028 年起的设想」→「设计芯片、参与建设」→「可能增加实际算力」。两路汇到「可能支持下一代模型」。底栏「研发辅助不等于自主研发，扩产仍受制造和电力约束」。只写指定文字，字大清楚。

- 原图判断与验收：第二章。原 SVG 需要在窄屏横向读两路。改成双列同时可见的概念图。算法与物理均可能支持下一代模型，未画成已经闭合的自主循环。依据仍为[腾讯科技报道](https://www.huxiu.com/article/4909287.html)和同稿正文。
- alt：AI 参与研发可能通过改进训练和实验提高算力效率，也可能通过芯片设计和设施建设扩大实际算力。后者仍是有条件的设想。
- caption：据腾讯科技报道所附《The Two Loops of RSI》整理。算法提效已有早期信号，物理反馈是阿申布伦纳对 2028 年起的设想。两者都不足以证明 AI 已能自主完成研发。
- 原始尺寸 1448×1086，rd-feedback-loops.webp 1280x960 webp 128974 bytes quality=82，SHA-256 `dd27a949a82ee3e0e52a8e215f4e4759435f5c173ca67519cf175e4d2e9001fd`，六项 3/3/2/2/3/2。

### inline · parallel-work

- Brief：第三章，单客用量与合格交付。风格参考 opportunity-handoff.webp（multi-agent-work-organization，仅取视觉语言）。
- Final Prompt

> 横版 4:3 中文纸雕关系图，只取参考图的暖纸、蓝橙和箭头风格。画「一个客户」委托「管理 Agent」，向下分出三个并行的文件夹「查资料」「做分析」「写报告」，汇入由人把关的「权限与质量复核」，再分向橙色「待补证据」和蓝色「合格交付」。底栏「并行任务增加，客户会为多少成果付费？」只写指定文字，大字清晰。

- 原图判断与验收：第三章。传送带只表现排队。改为客户委托、管理、并行、复核与交付。“委托”为连接词，三项工作属说明性举例。
- alt：管理 Agent 协调查资料、做分析、写报告三项工作，经过权限和质量复核后，部分材料仍需补证，合格成果才能交付。
- caption：假设一个客户同时委托多项工作。若权限受限或复核跟不上，增加的可能只是待审稿。市场能扩大多少，还要看客户实际为多少合格成果付款。
- 原始尺寸 1448×1086，parallel-work.webp 1280x960 webp 112644 bytes quality=82，SHA-256 `18fc8ba0256623a2745f88460c52cc018d75eed91dedee734973ea881b596f50`，六项 3/3/3/2/3/2。

### inline · inspection-value

- Brief：第五章，用 AI 质检案例判断模型升级对产品差异的两种影响。风格参考 role-capability-map.webp（multi-agent-work-organization，仅取视觉语言）。
- Final Prompt

> 横版 16:9 中文纸雕对照图，沿用参考图的暖纸、藏蓝和陶土橙，全部换题。顶端「模型升级，AI 质检的优势还在吗？」一份待检查的报告向下分为两种可能。左橙「靠提示词补短板」配便笺，「模型改进后，差异可能消失」。右蓝「把业务规则、权限和复核接起来」配审核员，「更强模型可能降低交付成本」。底栏「同等质量和责任下，客户自建和采购谁更划算？」只写指定文字，字大清晰。

- 原图判断与验收：第五章质检案例之后。旧 knowledge-review.svg 和新页头图重复，改成模型升级的两种后果。“待检查的报告”标识比较对象。没有把成本下降画成实测。
- alt：模型升级可能消除依靠提示词弥补的差异，也可能让已经接入业务规则、权限与复核的质检产品降低交付成本。
- caption：以 AI 质检为例。模型升级后，客户自建也可能变便宜。要在相同质量、范围和责任下重新比较，才知道哪些差异还值得付费。
- 原始尺寸 1672×941，inspection-value.webp 1280x720 webp 112172 bytes quality=82，SHA-256 `ab89a893bc81be745696a8eabfe899b1119312debeb51dedb671196b1c31cc6e`，六项 3/3/2/2/3/2。

### 上一轮插画预览核验

[隔离候选检查](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49097743881/job/151028541019)通过。预览 SHA-256 `ec1ac0a2ee3f3a611b57c019bd0520d789db4de1069023be3eef17ad3fb93b82`。桌面、手机各浅深两色，已查图像尺寸、替代文字、资源摘要、目录和 39 条参考链接，以及回顾图按需加载、原图地址、缩放、恢复适屏、Esc 和焦点返回。手机浅色及桌面深色截屏复核，主干可辨，小字宜放大。正式发布未授权。

**同址线上回归** · [Pages 部署](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49098024245)对应 `006858403447314ddc6213330f0714dc8e201509`。[线上浏览器检查](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49098248496/job/151030151323)通过。1280×900、390×844 各浅深两色核对 HTML、全部图片解码和尺寸、目录、参考资料、回顾图按需加载与交互、正式索引隔离。新图逐一比对线上 SHA-256。另复看手机浅色与桌面深色正文和回顾图截图，构图与候选一致。适屏看推理主干，次级文字可放大。深色正文图注沿用站点默认样式，反差较低。

## 定量图与来源图优化 · 2026-12-13

- 基线 [同稿](https://github.com/MarkTian-Long/marktian-long.github.io/blob/eb994d18ec94e2b21c845e4341685d95df666647/drafts/blog/ai-acceleration-outlook.md)，本轮工作稿 blob `6162aba05e1bb96e7d874827e8d6f3618f09e7ac`。仅修改图源、图注、替代文字和页面显示规则。首图、正文编辑插图与回顾图沿用已验收版本。定量图采用自包含 SVG，来源图展示既有像素，均无需生图。
- 展示登记见 [figure-layouts.json](../data/figure-layouts.json)。手机适屏只适用于本轮三张自绘图。三张来源 WebP 和文件尺寸不变，按原画布记录上下、左右各收起的纯白补边。原生脚注手机适屏较小，可用浏览器放大。深浅主题图注提高对比。
- [隔离候选 Chromium 检查](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49100663895/job/151037786225)通过。HTML SHA-256 `06c5b68dfd221bf7b57f4c2540befc75c77dfcf1846c054b1e1d72d931785402`。1280×900 与 390×844 各深浅主题，核对 39 条参考链接、目录、所有图像和回顾图交互。另查看桌面深色与手机浅色六图截图，核对月份、数值、横条比例、证据边界和图注间距。第 5 月与第 10 月替代两种情景能同屏比较。收入图的有效画布宽 820 px，桌面显示 700 px，低于建议的 1.25 倍采样比，保留来源像素并实测，无补画或虚增分辨率。
- [Pages 部署](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49100907232)对应 `f02e4374c9072c7601d90dc8b7d3cc714f738d4f`。[同址线上检查](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49101152976/job/151039355686)通过。线上 HTML 和六张图的 SHA-256 均与候选一致。两种宽度共 12 组图面和图注位置核对一致，线上与候选的六图截图合成结果逐字节相同。仅更新预览，未正式发布。

### opening-forecast

- 位置：第一章回测表前。
- Brief：为历史预测可信度提供量级入口，不把整个数据中心与单一训练集群写成同口径实测。
- 来源：https://situational-awareness.ai/racing-to-the-trillion-dollar-cluster/ 与 https://epoch.ai/data/ai-data-centers/directory/colossus-2 。
- 源图/目标资产：assets/images/blog/ai-acceleration-outlook/opening-forecast.svg
- alt：2024 年预测的 2026 年最大训练集群约 100 万 H100 等效算力，与 2026 年 Colossus 2 整个数据中心约 147.5 万 H100 等效算力的量级对照
- caption：据阿申布伦纳 2024 年预测表及 Epoch AI 2026 年 11 月 23 日设施估算自绘。两者只比较数量级，不能据此计算预测误差。
- 本轮核验：对照单一训练集群预测和设施汇总估算，取消比例条，不将两者当作同口径验证。 SHA-256 `ef0068d212c868948e01f4e35238554765341bfc051bcbf76449d0d4f211811d`。
- Final Prompt：不适用；确定性真实数值比较，0 次生图。1280×720，项目自制。

### progress-2027-source

- 位置：第二章技术／自动化预测。
- Brief：正文直接解读来源图，保留媒体公开刊载的原图全部可见区域、轴、散点、曲线、标题及图注，不重绘。
- 原图作者：Situational Awareness LP；来源页：https://finance.eastmoney.com/a/202611293942463380.html；公开图文件：https://np-newspic.dfcfw.com/download/D22126932053272498176_w1080h815.jpg。
- 使用依据（编辑判断，非权利方授权）：限于评论、分析图中具体预测与假设，采用该报道已公开刊载的必要单幅图，而非转发投资者信；图为技术／收入数据及预测表达，全文另有独立批判性分析；仅三张必要来源图，不复制原信或 66 图汇编；不替代原信或媒体文章的阅读价值，标注出处和作者。按 17 USC §107 的目的、作品性质、必要比例和潜在市场影响逐项考虑；原信保密／未确认授权是不利因素，不能保证法定例外成立，不宣称已取得许可。原始资料未入仓。
- 源图/目标资产：assets/images/blog/ai-acceleration-outlook/progress-2027-source.webp
- alt：SALP 原图：Anthropic 内部前沿模型 ECI 历史散点与 2027 年三条预测曲线，P20、P50、P80 分别对应 1.8、3.0、6.2 个 2024 等效进步年。
- caption：Situational Awareness LP, AI Progress in 2027: Three Scenarios；腾讯科技报道经东方财富刊载，保留原图坐标、历史散点、三条预测虚线与图注。预测针对 Anthropic 内部前沿模型，并非实测。
- 本轮核验：上下各 72 px，左右各 100 px。有效画布 1080×816，保留三条虚线的末端标注。 SHA-256 `bbbebcb299c14ba8da714c042ff33ecb046d91de48fcc3e4c245d91a149f13a0`。
- Final Prompt：不适用；原始媒体图仅做无裁切留白、色彩/编码规范化，0 次生图，不放大低清源。保留原始图内信息，实际页面检查见本节。

### rd-automation-source

- 位置：第二章技术／自动化预测。
- Brief：正文直接解读来源图，保留媒体公开刊载的原图全部可见区域、轴、散点、曲线、标题及图注，不重绘。
- 原图作者：Situational Awareness LP；来源页：https://finance.eastmoney.com/a/202611293942463380.html；公开图文件：https://np-newspic.dfcfw.com/download/D22126932054140719104_w1080h732.jpg。
- 使用依据（编辑判断，非权利方授权）：限于评论、分析图中具体预测与假设，采用该报道已公开刊载的必要单幅图，而非转发投资者信；图为技术／收入数据及预测表达，全文另有独立批判性分析；仅三张必要来源图，不复制原信或 66 图汇编；不替代原信或媒体文章的阅读价值，标注出处和作者。按 17 USC §107 的目的、作品性质、必要比例和潜在市场影响逐项考虑；原信保密／未确认授权是不利因素，不能保证法定例外成立，不宣称已取得许可。原始资料未入仓。
- 源图/目标资产：assets/images/blog/ai-acceleration-outlook/rd-automation-source.webp
- alt：SALP 原图：Anthropic 研发任务 AL1 至 AL5 的自动化比例与逻辑曲线；观测截至 2026 年 8 月，AL5 橙色虚线为假设，2027 年 6 月 50%、11 月 95%。
- caption：Situational Awareness LP, Model R&D Automation, Extrapolated；腾讯科技报道经东方财富刊载。原图 AL5 为假设而非拟合，尚无任务被评为 AL5；虚线不能视为实际自动化比例。
- 本轮核验：上下各 114 px，左右各 100 px。有效画布 1080×732，保留观察期及 AL5 假设。 SHA-256 `d08b49b970f91cdd73cd1f84a138e7d5ddf886736d08b4b9af7534029feb1192`。
- Final Prompt：不适用；原始媒体图仅做无裁切留白、色彩/编码规范化，0 次生图，不放大低清源。保留原始图内信息，实际页面检查见本节。

### lab-revenue-fit-source

- 位置：第三章收入推演。
- Brief：正文直接解读来源图，保留媒体公开刊载的原图全部可见区域、轴、散点、曲线、标题及图注，不重绘。
- 原图作者：Situational Awareness LP；来源页：https://longbridge.com/en/news/307199676；公开图文件：https://wpimg-wscn.awtmt.com/48475e0e-8423-4082-911a-304af7e33747.png。
- 使用依据（编辑判断，非权利方授权）：限于评论、分析图中具体预测与假设，采用该报道已公开刊载的必要单幅图，而非转发投资者信；图为技术／收入数据及预测表达，全文另有独立批判性分析；仅三张必要来源图，不复制原信或 66 图汇编；不替代原信或媒体文章的阅读价值，标注出处和作者。按 17 USC §107 的目的、作品性质、必要比例和潜在市场影响逐项考虑；原信保密／未确认授权是不利因素，不能保证法定例外成立，不宣称已取得许可。原始资料未入仓。
- 源图/目标资产：assets/images/blog/ai-acceleration-outlook/lab-revenue-fit-source.webp
- alt：SALP Figure 23 原图：横轴为已发布最佳模型的 ECI，纵轴为 OpenAI 与 Anthropic 合计年化收入（对数轴）。灰色市场预期 2000 亿—3000 亿美元，对应 0.3—0.6 进步年；蓝色虚线为不计采用滞后的外推。
- caption：Situational Awareness LP, Lab Revenue by Years of Progress, No Lag（Figure 23）；华尔街见闻逐图分析经 Longbridge 刊载。纵轴为合计年化收入对数尺度，实线是历史拟合，虚线为预测，不计采用滞后。
- 本轮核验：上下各 156 px，左右各 230 px。有效画布 820×648，保留对数轴、灰带和图注。 SHA-256 `42920660965c6467bf9ef3bcb2e13a3d41922a7b234ed48a5f9bf4e09eb967d8`。
- Final Prompt：不适用；原始媒体图仅做无裁切留白、色彩/编码规范化，0 次生图，不放大低清源。保留原始图内信息，实际页面检查见本节。

### usage-spend-divergence

- 位置：第三章智能价格与支出部分，替代原稿关于 44 倍、7.6 倍、83% 的重复数字段落。
- Brief：同基线相对倍率的实证对照，显示用量增长不等同支出增长。两条从零起算的横条按 44:7.6 比例绘制，单价下降 83% 为单独标注，不伪造中间曲线或因果。
- 来源：https://openrouter.ai/blog/insights/is-jevons-paradox-holding/ （2026-11-26，1 月 5 日当周=1，付费平台样本）。
- 源图/目标资产：assets/images/blog/ai-acceleration-outlook/usage-spend-divergence.svg
- alt：OpenRouter 2026 年付费样本中，Token 用量约为年初的 44 倍、总支出约为 7.6 倍，平均 Token 单价下降约 83%；横条按同一相对倍率比例绘制。
- caption：据 OpenRouter 2026 年 11 月 26 日报告，以 1 月 5 日当周为 1，自绘两项指数的量级对照。样本仅包含平台付费流量，不含免费模型、自带密钥、转售及内部账户；不代表全行业或因果价格弹性。
- 本轮核验：同一零点，实长 1144 和 197.6，比例为 44:7.6。单价变化单独呈现。 SHA-256 `272455b865ced58873f7cc1c74730aac64f2f533d41e347f1a786fffbf3c98fc`。
- Final Prompt：不适用；确定性量级对照 SVG，0 次生图。1280×720，项目自绘；不复制原始曲线和具体图形。

### acceleration-conditions

- 位置：第四章“从优势的强度，转向优势能够持续多久”算例之后。
- Brief：同一投入、采用与单位净贡献，比较不同替代时间下回收结果；此为精确数值示意，不是行业实测或真实投资预测。
- 逻辑源：t0 投入 120；t2 采用；每月净现金贡献 20；t8 为累计 120 的回收点。情景 A t10 替代，累计 160，超出 40；情景 B t5 替代，累计 60，新增净贡献停止；虚线只表示未兑现的原预计回收时间。相同时间轴每月 112px；采用之前为灰、有效贡献窗口为实色。
- 源图/目标资产：assets/images/blog/ai-acceleration-outlook/acceleration-conditions.svg
- alt：第 2 月开始采用，第 8 月回本。若第 10 月被替代，累计净贡献 160，超过投入 40。若第 5 月被替代，累计净贡献 60，尚差 60。
- caption：假设算例。第 2 月到第 5 月只有 3 个月的净贡献，虚线标出离回本还差的 3 个月。算例不计折现、残值和追加研发。
- 本轮核验：每月 112 px。采用期分别为 8 个月和 3 个月，净贡献 160 和 60。虚线仅标示欠缺的 3 个月。 SHA-256 `820f332cc112903732598c8eecaa360d36f7a711002199f3f27782b81e36cf44`。
- Final Prompt：不适用；假设数值和同尺度时间关系须准确，采用静态 SVG 排版；不请求模型生成数字或时间轴。0 次生图。1280×720，项目自制。
