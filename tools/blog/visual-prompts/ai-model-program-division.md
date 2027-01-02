# 当 AI 成为软件的一部分，模型与程序应该怎样分工？

MarkTian-Long/marktian-long.github.io · main · ai-model-program-division · 2027-01-02

## 正式发布与验收

[正式文章](https://marktian-long.github.io/tools/blog/posts/ai-model-program-division.html) · [唯一正文](../../../docs/blog/ai-model-program-division.md) · [发布提交 a3f94c88](https://github.com/MarkTian-Long/marktian-long.github.io/commit/a3f94c88cfe3bd94a0705e6a45264a2d63c015ce)。原预览入口跳转至正式页面。正文 blob `0a9097360ecbfda3de4ccf216283bd0cdd26ba98`，正式 HTML 的 SHA-256 为 `5dc0a726d1b33a818862aa7e15e5536ddf1ca0ef95746093cda6b360fd8db029`。

沿用[开篇图](https://marktian-long.github.io/assets/images/blog/ai-model-program-division/one-word-ten-minutes.webp)、[工单回放](https://marktian-long.github.io/assets/images/blog/ai-model-program-division/ticket-replay.webp)、[七天对照](https://marktian-long.github.io/assets/images/blog/ai-model-program-division/same-week.webp)和[认知回顾图](https://marktian-long.github.io/assets/images/blog/ai-model-program-division/model-program-recall.webp)。本次未重绘。三张正文图的提示词、回顾图的原始输入和文字排版源稿保留在下方。文末的版本对应记录以终审时的正文和预览为准。

[候选构建](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/53237406163)核对 10 处正文与回顾图的对应关系。[部署](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/53237765027)后，从[线上目录进入文章](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/53237868016)，核对四张图的文件与尺寸、图文顺序、结尾加粗、参考资料和回顾图放大与关闭。桌面 1280 px、手机 390 px 的明暗主题均通过。另模拟手机首图加载失败，替代文字可见，页面没有横向溢出。

## 原图制作与预览记录（截至 2027-01-01）

- 当时的工作稿 `drafts/blog/ai-model-program-division.md`，正文三图修订固定 commit 4140da6b29d7a32392ca24b8d0884d111549f3e0，blob 53bfc3e014737f48a7ab18685cf43e0e6496e76b。记录 `tools/blog/visual-prompts/ai-model-program-division.md`。预览 https://marktian-long.github.io/tools/blog/previews/ai-model-program-division.html
- 正文三图沿用 12/18 验收版。无历史独立会话，正文图只传本块指令，不传旧候选。暖白纸、深青线、橙色强调、丝网印刷。每图一次初始，按需一次定向修订。概念示意，不作实测或截图。
- 上轮 two-intents.webp、ticket.svg、selected-window.webp 依次替换。旧图脱离文字后无法独立说明权力差异、改规则的后果和挑日期的风险。旧记录及资产可从 cf30337af8b51b09ae219439fad501c869809f0e 回溯。

## Image 01 — one-word-ten-minutes

- Accepted · 开篇，比较返回值和实际后果。目标 assets/images/blog/ai-model-program-division/one-word-ten-minutes.webp。
- Final Prompt / 实际回显

> 制作一张独立中文横版16:9编辑插画。顶部大标题“AI 做得多，就能决定更多吗？” 左半边客服工作台，一张工单从终端沿短箭头落入收件盘，标题“客服分单”，醒目的结果“一个词，直接派单”。右半边实验分析师工作台，多份查询记录汇集成放大镜下的一条线索，标题“实验排查”，结果“查了十分钟，仍待核实”。两个并列场景互不相连。暖白底、深青墨线、橘红重点、细腻丝网印刷质感，成熟简洁的杂志插画。指定中文逐字准确醒目，除此无字、无数字、无品牌、无网页，内容四周留足安全边距。


- image_gen · 全新无历史 agent · 1 次 · 无参考图。一词派单和多步待核实两种结果清楚，两个例子不指同一任务。
- 1672×941 PNG → prepare-blog-image.js → 1280×720 WebP，204824 B。SHA-256 `8c7a1ba31c303d2206d19167537cfaf8be766e3043170e1e927520e342ab02bd`。
- alt 为“客服模型返回队列名后程序直接派单，实验助手多步排查后提交线索等待核实。” 图注为“模型走了多少步，不能告诉你它能决定多少事。两种使用方式的对照，AI 生成概念示意。”
- 硬性门、语义、资产与候选显示通过。任务、层级、构图、表现、一致性、尺度 3/3/2/3/3/3。Accept。

## Image 02 — ticket-replay

- Accepted · 第二章，同一调查工单在原定义下补统计退款，必须保留原文或已有判断。目标 assets/images/blog/ai-model-program-division/ticket-replay.webp。
- Final Prompt / 实际回显

> 画一张16:9独立中文编辑图解，暖白底、深青墨线、橘红重点、丝网印刷质感。顶部大字“这笔扣款我没同意，请退款”，其下居中“同样先送调查”，从这里分成左右两条清楚的向下路径。左边一张单据写“只存调查队列”，向下箭头指向“要重读原文”。右边两张叠放的单据写“另存退款诉求”，向下箭头指向“可直接统计”。两列之间的横向留白带放一个共同问题“后来要统计退款诉求呢？” 严格保持两列对应，不交叉。只含指定六句中文，字号足够大，手机可读，无数字、品牌、网页和多余文字。四边安全留白。


- image_gen · 全新无历史 agent · 1 次 · 无参考图。提示末尾误计六句，按实际七处指定文案逐字检查，均呈现。重读以前提是可访问原文。
- 1672×941 PNG → prepare-blog-image.js → 1280×720 WebP，99090 B。SHA-256 `da115cd5c094b8a2895d0077a78776342ba16f2042b23fd4c242524877f820c9`。
- alt 为“同一工单先送调查，补统计退款时，只存队列要重读消息，保留两项判断可以直接计数。” 图注为“假设退款定义不变、原判断仍可用，两种分单方式的差别要到改报表时才显出来。AI 生成概念示意。”
- 硬性门、语义、资产与候选显示通过。任务、层级、构图、表现、一致性、尺度 3/3/3/2/3/3。Accept。

## Image 03 — same-week

- Accepted · 第四章，对照排查与事后挑选的不同用途。目标 assets/images/blog/ai-model-program-division/same-week.webp。
- Final Prompt / 实际回显

> 独立横版16:9中文编辑插画。标题“同样挑七天，用途不同”。左右并排两张真实纸质日历的概念插画，均用橙框标出一排无字日期格。左边配放大镜和两张重叠记录，上方标“排查异常”，下方大字“追查重复计数”。右边配报告和红色停止手势，上方标“事后挑好结果”，下方大字“不能替代原定周期”。两边独立情境，无相连箭头。暖白纸、深青墨线、朱橙重点、细腻丝网印刷，醒目的简体中文。仅指定五句文字，不画具体数值、折线、品牌、人物、网页。四周留安全边距。


- image_gen · 全新无历史 agent · 1 次 · 无参考图。两个场景各自标明用途和后果，无虚构指标数据。
- 1672×941 PNG → prepare-blog-image.js → 1280×720 WebP，235996 B。SHA-256 `7043285e8320d43c74bf3c81307f6debe243a0084d6ca3e9e63671f4e953d964`。
- alt 为“排查时按日期追查重复计数，汇报时不能把事后选中的七天自动当成原定周期。” 图注为“两个情境都能按天查数。区别在于选出的日期是排查线索，还是要写进上线依据。AI 生成概念示意。”
- 硬性门、语义、资产与候选显示通过。任务、层级、构图、表现、一致性、尺度 3/3/2/3/3/3。Accept。

## Image 04 — model-program-recall

### 2027-01-01 · 让读者看出同一条信息怎样改变后续处理

- 绑定[原稿](https://github.com/MarkTian-Long/marktian-long.github.io/blob/980731f6352d4f5437b6de3c452709ee777eb378/drafts/blog/ai-model-program-division.md#L11-L186)，原 blob `c556ef50704ed2ead8f006fa3533194215b636e8`。只改 review_map 的 alt 与 caption，新 blob `9c80d8d5d3261242f6fcc112cf5bbf3dd42167bf`。沿用 `assets/images/blog/ai-model-program-division/model-program-recall.webp` 和原 noindex 预览。正文、三张正文图均未变。[上轮图文与图源](https://github.com/MarkTian-Long/marktian-long.github.io/blob/980731f6352d4f5437b6de3c452709ee777eb378/tools/blog/visual-prompts/ai-model-program-division.md#image-04--model-program-recall)及[原始诉求与改稿回查](../research_backlog.md#br-20261107-01)。
- 旧图题下已经列了两种职责。对照 Astra 及同站其他回顾图，旧图的耳机、拆散的纸条和放大镜只能提示主题，转折多由大字写出。本轮保留题下直答，改用一条消息的不同去向、并排的账页、轮换前后记录和两种时间范围逐步解释。单独回查正文，先从下游用途决定需要哪种答案，再判断谁选下一问、由谁改动业务记录。

### 生成记录与实际输入

首轮在隔离上下文发送下列文字，紧接一个 LF 和上链第 11 行标题起至文件末尾的全部原文，含摘要、正文图标记、参考资料及末尾换行。全文 SHA-256 `b5e5e4e40346c1a8bd54657ec536f6355bbf39baae764a9ac99ef17b45685949`，完整请求 22,353 字节，SHA-256 `f802ebec3b31af20035b1a531549018d2b78b8e4a711595edee4305444d9bd82`。唯一实附图片为[指定 Astra 验收图](../../../assets/images/blog/gpt-6-3-astra/knowledge-review.webp)，1280 × 960，SHA-256 `f65ef8d6a9acdaad8a8773ecd4084bcb0f942d52f34df806b72e7de6fa29d4a5`。未传首图、旧回顾图或本篇结论。为保证引文、数字和连线准确，模型负责场景底稿，图文关系和版面另以 SVG 制作。

> 为一张独立中文认知回顾图创作写实编辑插画底稿，横向 4:3，全幅，最高可用分辨率。下方完整发布原文是唯一内容来源。读完自行选择最能解释原文的场景、动作与前后对照，构图自定。用场景内部看得见的变化传递推理，避免用孤立道具、通用图标或章节卡片代替。
> 唯一附件只参考科技杂志跨页的质感和局部细节密度。自然光照，真实工作环境、手部动作、纸张和屏幕细节，暖象牙白纸面，深海军蓝与克制的铜橙色。不要继承参考图的具体内容、人物、文字、品牌或版式。保留足以单独取用的清晰场景和相邻对照。中文、数字、精确标注和连线将另行排版，本次只画无字插画，不画数据图表、伪造界面或水印。只输出单图。
> 以下为完整原文。

首轮 PNG 1448 × 1086，2,465,261 字节，SHA-256 `fe3e94e4e456d81338934062ac53dce73b6ede34e41504e8895e7fe8237b2afa`。生成的文字和曲线没有可靠含义，去除这些区域。只用首轮底稿作为附件作一次定向修订，修订指令如下。

> 对所附的单张编辑插画底稿做一次定向修订。保留暖色日光、真实人物与桌面、办公空间和摄影质感。画面中不能有可见的汉字、字母、数字、折线、坐标轴、数据、公式、图标、流程线或箭头。屏幕和纸上要留出空白，我将另行添加准确的内容。只要一张横向 4:3 的无字底稿，分成四个等大的横幅照片，二行二列，每幅之间直接相接，没有边框或空隙。
> 左上沿用戴耳麦的女客服侧影，她看向右边显示器。显示器正面朝镜头，屏幕留白，右侧靠窗，让人看出客服工作的具体环境。右上沿用两位分析人员在电脑前讨论，一人拿笔指向显示器旁边，正面白屏完整可见，手和笔不要遮住白屏。左下是手翻开一本横跨两页的纸质账簿，近距离俯拍，纸上只留蓝色与铜橙两列对齐的无字横条和一道中缝，表现同一行左右对应。右下是俯视一张暖木桌，两份同样大小的记录纸并排，有一支铅笔，一只手正在用透明的橙色直尺比对两张纸上的同一行。只用无字浅灰线和一条橙色横条代替文字。不要任何拼贴边饰、标题、空白页眉和页脚。仅输出单图。

修订 PNG 1448 × 1086，2,473,946 字节，SHA-256 `93efeb1fc580a4ae6610ce1a8d9b830fcbd8d8713224c5d116ecd63ee1e701d2`。02 取首轮手持核对单局部，其余取自修订图。所有场景均为 AI 示意，文字、数值、标注和关系线另排。精确合成后的[插画底层](ai-model-program-division/scenes.webp)随图源保存，2560 × 1920，SHA-256 `0e8fb5587b676f921de6080a17873365432d0a58c4ead6894226f84b21301081`，不进入站点分发。

### 读图回查

- 排版试读后给分数加上示例限定，补明容易转单的前提、四组对照、每格一天及两次合法操作的反例。最终图先独立看 364 × 273，再看 1280 × 960。独立读图者先看到标题和底栏，从屏幕上的客户留言读到 01 两个分数，以为高分优先，读到 02 退款时意识到行动的条件变了。放大后能解释为什么先调查却还要统计退款，为什么拿不到判断要单列，以及为何要把查证、核准和执行分开。迁移到差旅报销时，催款意图再明确也要先对付款流水。独立读图由隔离代理完成，没有进行真实用户调查。
- 此后以 700 px 同宽并排核对 Astra 和同篇上轮图，按原尺寸检查每处标注。Astra 的局部图解仍更多，本篇保留题下两行职责。01 去掉分叉就难以追踪只存一个队列丢了什么，03 去掉四条连线就难辨模型和输入哪个改变了，04 去掉并排同一行就少了需要回查是否同笔的线索，05 去掉上下两段就难比较事后七天与原定周期。02 的核对单主要提示场景，退款依据来自订单和权限信息。手机适屏能看题意、分数和底栏，四组组合和日期单位需要放大。任务、层级、构图、表现、一致性、尺度依次为 3、3、3、3、3、2。
- 本文客户留言为中文例句，0.99 与 0.94 是示例中的两项意图分数，不能用于推断交易事实或办理顺序。Meta 的十分钟是一次诊断，查到重复计数仍须找出具体记录才能更正。七天来自另一情境。撤拆行、轮换日自动查重与核准重算均为附条件的设计推演。逐项对应见下方复核记录。
- 最终 WebP 1280 × 960，202,192 字节，质量 82，SHA-256 `a9c4111422521292488ede3480366e8a0e48c25b3536ab68ae51fb4920bf6980`。替代文本为「模型识别意图、按线索选路，程序核对业务事实与权限。只存调查队列会漏算退款，分别保留两项判断就能按不同规则使用。模型读准整页可试撤拆行，查重可靠且漏查代价高时可设为必查。能查明原因不等于能改报告。」图注为「插画为示意。0.99 和 0.94 来自 TypeSafe 的工单示例，十分钟来自 Meta 的一次排查。挑选七天是另一种情境。账单对照、自动查重和核准重算为设计示例。」

## 页面复核

上一版[候选构建与浏览器实测](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/53151922215)通过。源稿 SHA-256 `3e8d7b6b5493f1a2c31d5f0eb692e7acab79f39942055df9cbf7f331e4e27bdd`，预览 HTML SHA-256 `1330b2815797ff2a6a94ad4ab1d32d74631e5b9958a1aedf56f9f00c6b6a66cf`。桌面与手机各测明暗主题。手机适屏与原尺寸查看分开核对，复查首图、表格、参考资料，回顾图按需加载、首次失败提示、再次打开、放大、平移、Esc 和焦点返回。仅原预览，无正式发布。

### 2027-01-01 · 从四章判断回查标题

将[前次图文共同验收稿](https://github.com/MarkTian-Long/marktian-long.github.io/blob/ac1c75bd0ffd9efdb533e1a05b049afa12df62b1/drafts/blog/ai-model-program-division.md)与同篇当前稿 `37ece578e417293a52b381e7804991a8810b0273` 对读。首图仍对照一个词的去向和十分钟的调查。工单图的两种留存方式仍以定义没变为前提。七天图的两处日期属于不同场景。四章的主要判断按本轮[同篇研究卡](../research_backlog.md#br-20261107-01)复核，去掉案例名和统计数字，仍可说明何时让模型分别回答、何时选路，以及如何核实实际状态和执行权限。

未重绘。独立读图代理先看 364 × 273，再看 1280 × 960。先读标题下的模型与程序，沿留言走到两条分支。分数较高的退款用于统计，分数较低的否认授权却先办，改变了按分数排先后的理解。放大后读出同批四组、查重可靠且漏查代价高、两次合法操作和探索结果另列。换成报销，理解撤回要求之后仍得核对是否已付款、谁能撤回。图中没有账单对照的实际成绩，也没有给出查重可靠性的数值门槛，文章保留假设边界。同宽复核参考图与本图，沿用原有图解与场景。

[正文修订后的候选与浏览器实测](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/53155243799)通过。源稿 SHA-256 `20c7b1d24e5f3c972bcb5eb9387429f6a93b96ccb793f57964713b2db44ff623`，预览 HTML SHA-256 `5c3a0f9b29b9faa1661979cf38433a1908fd7ff08cf560206f2957944d426abc`。桌面与手机各测明暗主题。核对导语、正文重点、三问表和结尾。前两章保留判断再定用途，第三章区分预设分支、临场选路与每次必查，第四章以报告三问区分按约计算、查异常、挑选日期。表格三行可按问题分别读出模型选择和程序约束。只有本篇预览，未正式发布。

<details>
<summary>回顾图可编辑图源 · 场景与文字分层</summary>

将本段 SVG 与同篇素材目录里的 scenes.webp 放在一起。使用 Noto Sans CJK SC 和 Noto Serif CJK SC。用 sharp 将底层解码为 PNG 以 data URI 替换 SVG 内的 scenes.webp，按 2560 × 1920 渲染，然后用仓库 prepare-blog-image.js 的 inline 角色和 4:3 比例编码为 model-program-recall.webp。

```svg
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="2560" height="1920" viewBox="0 0 1280 960">
<defs><linearGradient id="cu" x1="0%" y1="0%" x2="100%" y2="100%"><stop stop-color="#d38642"/><stop offset=".42" stop-color="#b96629"/><stop offset="1" stop-color="#923c12"/></linearGradient><linearGradient id="paper" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#fffefb"/><stop offset="1" stop-color="#fdfaf4"/></linearGradient><linearGradient id="rule"><stop stop-color="#112c40"/><stop offset=".55" stop-color="#1a4159"/><stop offset="1" stop-color="#112c40"/></linearGradient><linearGradient id="edge"><stop stop-color="#f9f5ed"/><stop offset="1" stop-color="#f9f5ed" stop-opacity="0"/></linearGradient><linearGradient id="shadow" x2="0%" y2="100%"><stop stop-color="#0f2232" stop-opacity="0"/><stop offset="1" stop-color="#0f2232" stop-opacity=".92"/></linearGradient></defs>
<defs><image id="sheet" width="1280" height="960" xlink:href="scenes.webp"/></defs>
<rect x="0" y="0" width="1280" height="960" rx="0" fill="#f3efe7" stroke="none" stroke-width="1"/>
<rect x="0" y="0" width="1280" height="178" rx="0" fill="#f9f5ed" stroke="none" stroke-width="1"/>
<clipPath id="scene0">
<rect x="692" y="0" width="588" height="178" rx="0" fill="white" stroke="none" stroke-width="1"/>
</clipPath><use xlink:href="#sheet" clip-path="url(#scene0)"/>
<rect x="690" y="0" width="140" height="178" rx="0" fill="url(#edge)" stroke="none" stroke-width="1"/>
<rect x="21" y="14" width="6" height="47" rx="3" fill="#ba5c21" stroke="none" stroke-width="1"/>
<text x="40" y="56" font-family="Noto Serif CJK SC" font-weight="700" font-size="51" fill="#0e2c42" text-anchor="start" >模型和程序，怎样分工？</text>
<text x="25" y="93" font-family="Noto Sans CJK SC" font-weight="700" font-size="28" fill="#a24713" text-anchor="start" >先看程序拿到答案后要做什么。</text>
<rect x="25" y="106" width="87" height="30" rx="5" fill="#142f46" stroke="none" stroke-width="1"/>
<text x="68.5" y="129.05" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" fill="#fffcf5" text-anchor="middle" >模型</text>
<text x="126" y="131" font-family="Noto Sans CJK SC" font-weight="700" font-size="27" fill="#142f46" text-anchor="start" >识别意图，顺着线索决定下一步查什么</text>
<rect x="25" y="142" width="87" height="30" rx="5" fill="#a24713" stroke="none" stroke-width="1"/>
<text x="68.5" y="165.05" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" fill="#fffcf5" text-anchor="middle" >程序</text>
<text x="126" y="167" font-family="Noto Sans CJK SC" font-weight="700" font-size="27" fill="#142f46" text-anchor="start" >核对业务事实和权限，按规则执行</text>
<text x="1075" y="48" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#a24713" text-anchor="middle" >客户留言</text>
<path d="M991 61H1161" fill="none" stroke="#bfa88e" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<text x="1075" y="94" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#142f46" text-anchor="middle" >“这笔扣款我没同意，</text>
<text x="1075" y="129" font-family="Noto Sans CJK SC" font-weight="700" font-size="26" fill="#142f46" text-anchor="middle" >请把钱退给我。”</text>
<rect x="11" y="189" width="749" height="231" rx="12" fill="#e2dcd2" stroke="none" stroke-width="1"/>
<rect x="10" y="186" width="749" height="231" rx="12" fill="url(#paper)" stroke="#dcd1c1" stroke-width="1"/>
<rect x="770" y="189" width="501" height="231" rx="12" fill="#e2dcd2" stroke="none" stroke-width="1"/>
<rect x="769" y="186" width="501" height="231" rx="12" fill="url(#paper)" stroke="#dcd1c1" stroke-width="1"/>
<rect x="26" y="200" width="51" height="35" rx="9" fill="url(#cu)" stroke="none" stroke-width="1"/>
<text x="51.5" y="226" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" fill="#fffdf4" text-anchor="middle" >01</text>
<text x="90" y="228" font-family="Noto Serif CJK SC" font-weight="700" font-size="31" fill="#0e2c42" text-anchor="start" >派单没错，报表为什么会漏数？</text>
<path d="M27 241H741" fill="none" stroke="#d6c2a7" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="27" y="253" width="158" height="37" rx="5" fill="#eae3d7" stroke="none" stroke-width="1"/>
<text x="106" y="279.9" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#1e3448" text-anchor="middle" >只存队列名</text>
<path d="M198 272H232" fill="none" stroke="#ba5c21" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M235 272l-8 -5v10Z" fill="#ba5c21" stroke="#ba5c21" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<text x="251" y="280" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#142f46" text-anchor="start" >异常扣款调查</text>
<path d="M433 272H493" fill="none" stroke="#ba5c21" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M496 272l-8 -5v10Z" fill="#ba5c21" stroke="#ba5c21" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<text x="510" y="280" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#a63b0c" text-anchor="start" >报表漏掉退款诉求</text>
<path d="M27 301H741" fill="none" stroke="#e5d9c7" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="27" y="322" width="158" height="37" rx="5" fill="#1a4a65" stroke="none" stroke-width="1"/>
<text x="106" y="348.2" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#fffcf5" text-anchor="middle" >保留两项判断</text>
<path d="M185 341H206V321H230 M206 341V360H230" fill="none" stroke="#1a4a65" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M218 321H234" fill="none" stroke="#1a4a65" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M237 321l-8 -5v10Z" fill="#1a4a65" stroke="#1a4a65" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M218 360H234" fill="none" stroke="#1a4a65" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M237 360l-8 -5v10Z" fill="#1a4a65" stroke="#1a4a65" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<text x="251" y="330" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#1e3448" text-anchor="start" >要求退款</text>
<text x="393" y="330" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#1a4a65" text-anchor="start" >0.99</text>
<path d="M460 322H493" fill="none" stroke="#1a4a65" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M496 322l-8 -5v10Z" fill="#1a4a65" stroke="#1a4a65" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<text x="510" y="330" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#1a4a65" text-anchor="start" >统计时记一笔</text>
<text x="251" y="369" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#1e3448" text-anchor="start" >否认授权</text>
<text x="393" y="369" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#a24713" text-anchor="start" >0.94</text>
<path d="M460 361H493" fill="none" stroke="#a24713" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M496 361l-8 -5v10Z" fill="#a24713" stroke="#a24713" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<text x="510" y="369" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#a24713" text-anchor="start" >按规则先送调查</text>
<rect x="21" y="379" width="727" height="31" rx="5" fill="#f5eada" stroke="none" stroke-width="1"/>
<text x="385" y="402" font-family="Noto Sans CJK SC" font-weight="700" font-size="21" fill="#a24713" text-anchor="middle" >示例分数表示模型有多确定。先办哪件事，由业务规则决定。</text>
<rect x="786" y="200" width="51" height="35" rx="9" fill="url(#cu)" stroke="none" stroke-width="1"/>
<text x="811.5" y="226" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" fill="#fffdf4" text-anchor="middle" >02</text>
<text x="850" y="228" font-family="Noto Serif CJK SC" font-weight="700" font-size="28" fill="#0e2c42" text-anchor="start" >一个词能派单，也能退款吗？</text>
<clipPath id="scene1">
<rect x="786" y="240" width="136" height="136" rx="9" fill="white" stroke="none" stroke-width="1"/>
</clipPath><use xlink:href="#sheet" clip-path="url(#scene1)"/>
<text x="936" y="270" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#1a4a65" text-anchor="start" >若分错也容易转单</text>
<text x="936" y="299" font-family="Noto Sans CJK SC" font-weight="500" font-size="22" fill="#1e3448" text-anchor="start" >只为派单，队列名就够。</text>
<path d="M938 311H1252" fill="none" stroke="#d6c2a7" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<text x="936" y="339" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#a24713" text-anchor="start" >退款前程序还要查</text>
<text x="936" y="368" font-family="Noto Sans CJK SC" font-weight="500" font-size="22" fill="#1e3448" text-anchor="start" >这笔钱退过吗？谁有权退？</text>
<rect x="781" y="383" width="478" height="28" rx="5" fill="#f0eadf" stroke="none" stroke-width="1"/>
<text x="1020" y="402" font-family="Noto Sans CJK SC" font-weight="700" font-size="20" fill="#1e3448" text-anchor="middle" >没拿到判断，记“待确认”，不能填“否”。</text>
<rect x="11" y="431" width="626" height="218" rx="12" fill="#e2dcd2" stroke="none" stroke-width="1"/>
<rect x="10" y="428" width="626" height="218" rx="12" fill="url(#paper)" stroke="#dcd1c1" stroke-width="1"/>
<rect x="647" y="431" width="624" height="218" rx="12" fill="#e2dcd2" stroke="none" stroke-width="1"/>
<rect x="646" y="428" width="624" height="218" rx="12" fill="url(#paper)" stroke="#dcd1c1" stroke-width="1"/>
<rect x="26" y="442" width="51" height="35" rx="9" fill="url(#cu)" stroke="none" stroke-width="1"/>
<text x="51.5" y="468" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" fill="#fffdf4" text-anchor="middle" >03</text>
<text x="90" y="470" font-family="Noto Serif CJK SC" font-weight="700" font-size="30" fill="#0e2c42" text-anchor="start" >模型读准整页，还要逐行拆吗？</text>
<rect x="662" y="442" width="51" height="35" rx="9" fill="url(#cu)" stroke="none" stroke-width="1"/>
<text x="687.5" y="468" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" fill="#fffdf4" text-anchor="middle" >04</text>
<text x="726" y="470" font-family="Noto Serif CJK SC" font-weight="700" font-size="30" fill="#0e2c42" text-anchor="start" >团队摸清规律，程序接手查重</text>
<clipPath id="scene2">
<rect x="24" y="486" width="243" height="145" rx="9" fill="white" stroke="none" stroke-width="1"/>
</clipPath><use xlink:href="#sheet" clip-path="url(#scene2)"/>
<clipPath id="scene3">
<rect x="662" y="486" width="245" height="145" rx="9" fill="white" stroke="none" stroke-width="1"/>
</clipPath><use xlink:href="#sheet" clip-path="url(#scene3)"/>
<rect x="41" y="500" width="72" height="29" rx="5" fill="#142f46" stroke="none" stroke-width="1"/>
<text x="77" y="521.15" font-family="Noto Sans CJK SC" font-weight="700" font-size="19" fill="#fffcf5" text-anchor="middle" >借方</text>
<rect x="170" y="500" width="72" height="29" rx="5" fill="#a24713" stroke="none" stroke-width="1"/>
<text x="206" y="521.15" font-family="Noto Sans CJK SC" font-weight="700" font-size="19" fill="#fffcf5" text-anchor="middle" >贷方</text>
<path d="M59 566L233 557" fill="none" stroke="#a24713" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M59 561V571 M233 552V562" fill="none" stroke="#a24713" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="24" y="572" width="243" height="59" rx="8" fill="url(#shadow)" stroke="none" stroke-width="1"/>
<text x="145" y="619" font-family="Noto Sans CJK SC" font-weight="700" font-size="20" fill="#fffcf5" text-anchor="middle" >拆行可能丢掉列关系</text>
<text x="283" y="508" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#142f46" text-anchor="start" >同批账单，四组对照</text>
<rect x="282" y="522" width="104" height="31" rx="5" fill="#e3ecf0" stroke="none" stroke-width="1"/>
<text x="334" y="544.85" font-family="Noto Sans CJK SC" font-weight="700" font-size="21" fill="#142f46" text-anchor="middle" >旧模型</text>
<rect x="489" y="522" width="125" height="31" rx="5" fill="#f3e1ce" stroke="none" stroke-width="1"/>
<text x="551.5" y="544.85" font-family="Noto Sans CJK SC" font-weight="700" font-size="21" fill="#a24713" text-anchor="middle" >整页</text>
<rect x="282" y="562" width="104" height="31" rx="5" fill="#e3ecf0" stroke="none" stroke-width="1"/>
<text x="334" y="584.85" font-family="Noto Sans CJK SC" font-weight="700" font-size="21" fill="#142f46" text-anchor="middle" >新模型</text>
<rect x="489" y="562" width="125" height="31" rx="5" fill="#f3e1ce" stroke="none" stroke-width="1"/>
<text x="551.5" y="584.85" font-family="Noto Sans CJK SC" font-weight="700" font-size="21" fill="#a24713" text-anchor="middle" >拆行文本</text>
<path d="M386 538L473 538" fill="none" stroke="#1a4a65" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M472 538H480" fill="none" stroke="#1a4a65" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M483 538l-8 -5v10Z" fill="#1a4a65" stroke="#1a4a65" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M386 578L473 578" fill="none" stroke="#1a4a65" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M472 578H480" fill="none" stroke="#1a4a65" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M483 578l-8 -5v10Z" fill="#1a4a65" stroke="#1a4a65" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M386 538L473 578" fill="none" stroke="#ba5c21" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M472 578H480" fill="none" stroke="#ba5c21" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M483 578l-8 -5v10Z" fill="#ba5c21" stroke="#ba5c21" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M386 578L473 538" fill="none" stroke="#ba5c21" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M472 538H480" fill="none" stroke="#ba5c21" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M483 538l-8 -5v10Z" fill="#ba5c21" stroke="#ba5c21" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<text x="281" y="625" font-family="Noto Sans CJK SC" font-weight="700" font-size="21" fill="#a24713" text-anchor="start" >跨列、跨页也读准，才撤掉拆行。</text>
<rect x="684" y="497" width="85" height="26" rx="5" fill="#142f46" stroke="none" stroke-width="1"/>
<text x="726.5" y="516.3" font-family="Noto Sans CJK SC" font-weight="700" font-size="18" fill="#fffcf5" text-anchor="middle" >轮换前</text>
<rect x="802" y="497" width="85" height="26" rx="5" fill="#142f46" stroke="none" stroke-width="1"/>
<text x="844.5" y="516.3" font-family="Noto Sans CJK SC" font-weight="700" font-size="18" fill="#fffcf5" text-anchor="middle" >轮换后</text>
<rect x="662" y="574" width="245" height="57" rx="7" fill="url(#shadow)" stroke="none" stroke-width="1"/>
<text x="785" y="620" font-family="Noto Sans CJK SC" font-weight="700" font-size="20" fill="#fffcf5" text-anchor="middle" >同一笔操作算了两次？</text>
<text x="921" y="508" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#1e3448" text-anchor="start" >有指引、给了工具，仍可能漏查</text>
<text x="921" y="542" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" fill="#a24713" text-anchor="start" >查重可靠，而且漏查代价高</text>
<text x="921" y="574" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" fill="#142f46" text-anchor="start" >才在每次出报告前自动查重</text>
<rect x="916" y="596" width="342" height="35" rx="6" fill="#f3eadb" stroke="none" stroke-width="1"/>
<text x="1087" y="620" font-family="Noto Sans CJK SC" font-weight="700" font-size="20" fill="#a24713" text-anchor="middle" >可能是两次合法操作？请人核对。</text>
<rect x="11" y="660" width="1260" height="226" rx="12" fill="#e2dcd2" stroke="none" stroke-width="1"/>
<rect x="10" y="657" width="1260" height="226" rx="12" fill="url(#paper)" stroke="#dcd1c1" stroke-width="1"/>
<clipPath id="scene4">
<rect x="24" y="684" width="365" height="185" rx="9" fill="white" stroke="none" stroke-width="1"/>
</clipPath><use xlink:href="#sheet" clip-path="url(#scene4)"/>
<rect x="24" y="813" width="365" height="56" rx="8" fill="url(#shadow)" stroke="none" stroke-width="1"/>
<text x="207" y="857" font-family="Noto Sans CJK SC" font-weight="700" font-size="20" fill="#fffcf5" text-anchor="middle" >助手选下一张表，程序限定查阅范围</text>
<text x="219" y="740" font-family="Noto Sans CJK SC" font-weight="700" font-size="20" fill="#142f46" text-anchor="middle" >哪天开始</text>
<text x="211" y="769" font-family="Noto Sans CJK SC" font-weight="700" font-size="20" fill="#a24713" text-anchor="middle" >对不上？</text>
<rect x="406" y="673" width="51" height="35" rx="9" fill="url(#cu)" stroke="none" stroke-width="1"/>
<text x="431.5" y="699" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" fill="#fffdf4" text-anchor="middle" >05</text>
<text x="470" y="701" font-family="Noto Serif CJK SC" font-weight="700" font-size="31" fill="#0e2c42" text-anchor="start" >查了十分钟，谁能改报告？</text>
<text x="406" y="739" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" fill="#142f46" text-anchor="start" >查出原因</text>
<path d="M507 731H533" fill="none" stroke="#ba5c21" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M536 731l-8 -5v10Z" fill="#ba5c21" stroke="#ba5c21" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<text x="546" y="739" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#142f46" text-anchor="start" >实验版本轮换时重复计数</text>
<text x="406" y="773" font-family="Noto Sans CJK SC" font-weight="500" font-size="22" fill="#1e3448" text-anchor="start" >核实哪些记录重复，能还原正确数字，</text>
<text x="406" y="805" font-family="Noto Sans CJK SC" font-weight="500" font-size="22" fill="#1e3448" text-anchor="start" >由负责人核准更正，再重算。</text>
<rect x="406" y="826" width="414" height="36" rx="5" fill="#e5edef" stroke="none" stroke-width="1"/>
<text x="613" y="852" font-family="Noto Sans CJK SC" font-weight="700" font-size="21" fill="#1a4a65" text-anchor="middle" >保留原结果，注明更正理由。</text>
<path d="M837 716V864" fill="none" stroke="#d6c2a7" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<text x="858" y="739" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" fill="#a24713" text-anchor="start" >另挑显著的七天，能换掉原周期吗？</text>
<text x="858" y="778" font-family="Noto Sans CJK SC" font-weight="700" font-size="19" fill="#1e3448" text-anchor="start" >原定周期</text>
<rect x="960" y="762" width="277" height="18" rx="4" fill="#c3d4d9" stroke="none" stroke-width="1"/>
<text x="858" y="812" font-family="Noto Sans CJK SC" font-weight="700" font-size="19" fill="#1e3448" text-anchor="start" >事后挑选</text>
<rect x="1041" y="795" width="14" height="18" rx="2" fill="#ba5c21" stroke="none" stroke-width="1"/>
<rect x="1058" y="795" width="14" height="18" rx="2" fill="#ba5c21" stroke="none" stroke-width="1"/>
<rect x="1075" y="795" width="14" height="18" rx="2" fill="#ba5c21" stroke="none" stroke-width="1"/>
<rect x="1092" y="795" width="14" height="18" rx="2" fill="#ba5c21" stroke="none" stroke-width="1"/>
<rect x="1109" y="795" width="14" height="18" rx="2" fill="#ba5c21" stroke="none" stroke-width="1"/>
<rect x="1126" y="795" width="14" height="18" rx="2" fill="#ba5c21" stroke="none" stroke-width="1"/>
<rect x="1143" y="795" width="14" height="18" rx="2" fill="#ba5c21" stroke="none" stroke-width="1"/>
<text x="1170" y="810" font-family="Noto Sans CJK SC" font-weight="500" font-size="17" fill="#34495a" text-anchor="start" >每天一格</text>
<text x="858" y="840" font-family="Noto Sans CJK SC" font-weight="500" font-size="20" fill="#1e3448" text-anchor="start" >试得越多，越容易碰巧显著。</text>
<text x="858" y="867" font-family="Noto Sans CJK SC" font-weight="700" font-size="21" fill="#a24713" text-anchor="start" >探索结果另列，保留原定结果。</text>
<rect x="10" y="895" width="1260" height="57" rx="10" fill="url(#rule)" stroke="none" stroke-width="1"/>
<rect x="28" y="906" width="147" height="35" rx="5" fill="url(#cu)" stroke="none" stroke-width="1"/>
<text x="101.5" y="931.9" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#fffcf5" text-anchor="middle" >分工原则</text>
<text x="724" y="936" font-family="Noto Sans CJK SC" font-weight="700" font-size="34" fill="#fffcf5" text-anchor="middle" >让模型查到哪一步，允许它直接改什么，要分开定。</text>
</svg>
```

</details>

## 回顾图与当前正文复核

```review-sync
{
  "versions": {
    "source": "416ee366cf3875d7bf01c50695607db4b9370122f2f8cf834ca4ab26e2db4006",
    "page": "3dc30a19092923ed8669193555ddd26e77494871dff8ded2e500b22bbc07a416",
    "image": "a9c4111422521292488ede3480366e8a0e48c25b3536ab68ae51fb4920bf6980"
  },
  "action": "reuse",
  "change": "终审把摘要收为两句，核对了 Jev 文档与分单日志里的业务规则，区分退款意愿和是否符合退款条件。结尾仍以工单和实验报告对照，追问哪一步核验事实与权限。01 中的两项分数对应用户诉求，02 单列退款核验，05 保留追查与改报告的区别。图中没有承诺这笔交易可退款。判断、分支和限制与前次独立读图一致，沿用四张图。",
  "links": [
    {
      "anchor": "运行程序决定是否执行",
      "inference": "按结果用途分工。模型可以识别意图、选择下一步调查方向，程序核对当前状态与权限，落实既定规则。",
      "where": "题下职责、05 左图与底栏",
      "readback": "模型理解输入、循线选路，程序限定查阅范围，核对事实和权限后按规则执行。"
    },
    {
      "anchor": "程序要分别用到的判断，就让模型分开回答",
      "inference": "首次分对队列并不意味着所有诉求都能用于统计。",
      "where": "客户原话与 01 单一队列、两项判断的对照",
      "readback": "同一条留言能同时符合两项，只留下调查队列会漏记退款。"
    },
    {
      "anchor": "要让办理顺序能单独调整",
      "inference": "只认队列的程序把优先顺序交给了模型。保留两项判断后，示例程序能按自己的规则先查未授权扣款。",
      "where": "01 只存一个去向与两项判断的分叉、0.99 和 0.94 各自的去向及底部注释",
      "readback": "模型对退款更有把握，但先送调查，模型有多确信和先办什么是两件事。"
    },
    {
      "anchor": "没拿到判断，和判断为“否”，得分开记",
      "inference": "没有可用结果，不能代填客户没有提出退款。",
      "where": "02 底部的待确认提示",
      "readback": "没有判断必须另记，不能直接判否。"
    },
    {
      "anchor": "模型学会读整页，原来帮它拆行的程序就有机会撤掉",
      "inference": "模型能力改变后，应用能否撤掉原来补足能力的步骤，要看难例上的对照。",
      "where": "03 借贷两栏和新旧模型通向两种输入的四条线",
      "readback": "新旧模型都试两种输入才能分清哪项改变起了作用。跨列和跨页仍须验证。"
    },
    {
      "anchor": "可以让模型顺着新线索提出猜想",
      "inference": "遇到难预列的异常，助手能根据线索选查哪张表，程序仍能限定查阅范围。",
      "where": "05 左侧从日期追到下一张表，题下模型选路与程序核对、底栏",
      "readback": "助手可以沿线索自己决定查什么，程序限制可查范围。"
    },
    {
      "anchor": "团队却摸清了怎样认出一笔重复记录",
      "inference": "模型不变，团队知道怎样识别重复且漏查代价高，程序也可以多做一步。",
      "where": "04 轮换前后高亮的同一行与人工复核条件",
      "readback": "查重可靠又怕漏查时才每次必查。看似相同可能是两次合法操作。"
    },
    {
      "anchor": "这笔钱现在能不能退，程序得查订单状态和操作权限",
      "inference": "分错容易补救时可以只给队列，退款要另查事实和权限。",
      "where": "02 直接派单与退款、05 左图和底栏",
      "readback": "分错可以转派，真退款要查退过没有和谁有权退。"
    },
    {
      "anchor": "能还原正确数字，就由负责人核准更正并重算",
      "inference": "一次十分钟的排查定位原因，不代表助手可自行更正。",
      "where": "05 中列核准与保留原记录",
      "readback": "查明原因之后还要找出具体重复项、还原正确数字，由负责人核准并保留旧结果。"
    },
    {
      "anchor": "试过的窗口越多，就越容易碰巧挑出一段显著的结果",
      "inference": "事后择优与按原定周期检验不同，探索结果另列。",
      "where": "05 右侧原定周期和事后挑选的连续七格",
      "readback": "试很多时段会偶然选出显著结果。探索记录另列，不能替换原定结果。"
    }
  ]
}
```
