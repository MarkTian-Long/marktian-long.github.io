# 当 AI 成为软件的一部分，模型与程序应该怎样分工？

MarkTian-Long/marktian-long.github.io · main · ai-model-program-division · 2026-12-21
- 唯一工作稿 `drafts/blog/ai-model-program-division.md`，图文修订固定 commit 4140da6b29d7a32392ca24b8d0884d111549f3e0，blob 53bfc3e014737f48a7ab18685cf43e0e6496e76b。记录 `tools/blog/visual-prompts/ai-model-program-division.md`。预览 https://marktian-long.github.io/tools/blog/previews/ai-model-program-division.html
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

- 2026-12-21 · review · 右上角独立认知回顾。沿用 `assets/images/blog/ai-model-program-division/model-program-recall.webp`，通过复验才替换。[12/18 旧版记录](https://github.com/MarkTian-Long/marktian-long.github.io/blob/f293980b7e74b491634786d2052cc1273a4296e4/tools/blog/visual-prompts/ai-model-program-division.md)。按最新规范加强放大阅读时的依据与条件。
- 输入源为 [同篇验收稿](https://github.com/MarkTian-Long/marktian-long.github.io/blob/f293980b7e74b491634786d2052cc1273a4296e4/drafts/blog/ai-model-program-division.md)，commit `f293980b7e74b491634786d2052cc1273a4296e4`，blob `53bfc3e014737f48a7ab18685cf43e0e6496e76b`。下列操作指令接两个换行和该版 H1 至参考资料末尾的原文，包含图片行、表格、链接和末尾换行，排除 frontmatter。正文 SHA-256 `02ec58129c98581710f832db82ee08ec9ef7a850a94533d7978a24d1c7c5e002`。
- 唯一参考图 [Astra](../../../assets/images/blog/gpt-6-3-astra/knowledge-review.webp)，SHA-256 `f65ef8d6a9acdaad8a8773ecd4084bcb0f942d52f34df806b72e7de6fa29d4a5`，仅供视觉和密度参照。
- Final Prompt

> 请通读下方完整文章，为它制作一张独立的简体中文认知回顾图，横向 4:3，超清晰，四周留足安全边距。正文是唯一内容来源，请按本文的真实推理自主组织图解。附图仅供参考视觉风格、纸面质感、配色、局部图解与文字的关系和信息密度，不沿用其内容、人物、标志、版式或论证。手机适屏可读出问题、推理方向和判断，放大可核对关键依据、条件和例外。让图解展示动作或差异，文字简洁清楚，避免密集细字、无依据的数字及装饰性图标。只交付这张图。以下是完整原文。

- 只传本篇。隔离绘制，image_gen，首次全文文本 + 1 张参考，指令和原文共 20,841 字节。初始 1448×1086，SHA-256 `d8f287b0c711f8a4d2fd0e8ee08bb80ac8a31d3e9ab5d167934fa60f0f841571`。初次适屏盲读只辨得四个问题，放大看到日期错序和模型升级条件不清。拒收初稿。只附首张原图定向修订一次，操作指令如下。

> 仅修订所附的这一张中文回顾图，沿用横向 4:3、暖白纸、棕铜与藏青色、自然桌面光线和上二下二的四块对照。原图过密，所有文字、数字、日期和精确图解将另行排版。请为这张图绘制无字插画底稿，四块等宽等高，画面正中心等分，四区分别独立成景。左上画客服桌上的一张手写工单和两枚不同图标的诉求标签，右上画借贷两栏的完整账单与拆开的窄纸条作对照，左下画放大镜下两行重复的橙色记录和一个带勾的核对夹板，右下画一份装订好的实验计划和一张可移动的透明琥珀色观察窗口。保持具体物件、写实纸张细节和场景光影，适合局部图解裁取。图中不要人物、文字、数字、日历、图表、符号乱码或任何标题，不要额外的总导航和页脚。仅输出这幅底稿。

- 修订底稿 1448×1086，SHA-256 `b41ae1b45a0ba20c041e0ca9b41b2beccd00abf2aad5e5ab9a86ac68256ed16f`。保留四处图解，原位置重新排字，删去无依据的日历。每个示例分别说明原条件、对照和改变选择的证据。第一轮排字盲读漏看了不等号，将符号加大、改色，明确版本轮换和重读原文的授权。独立复验先读 334px，再读原尺寸。适屏辨认出规则与统计、重测、工具漏查、探索和原计划，队列和线索等小字须放大。原图可辨两个数字表示不同诉求的置信度，规则决定去向。新旧模型交叉测整页与拆行，能可靠识别且代价高才必查。七天另列，核准后才更正。盲读迁移到差旅报销时能分开标记疑点、核对票据和拒付权限。核查过 TypeSafe 分数、十分钟的单次范围、轮换日和实验窗口来自不同情境。插画用于解释，不重构真实实验界面。评分 3/3/3/3/3/2。
- 文字与对照为精确 SVG 合成。prepare-blog-image.js，4:3，1280×960 WebP，质量 82，179160 B，SHA-256 `f9384a9c8c85485e0eb9f4041a399f7f4b0380fd18c4f1907db5d75621e3416d`。
- alt　同一张工单的两项诉求、账单拆行、轮换日查重和事后选取七天，分别说明怎样保留证据、重测分工、设置必查项和约束执行。
- 图注　分单评分取自 TypeSafe 示例，十分钟是 Meta 记录的一次排查用时。账单对照、对账必查与报告分栏为设计推演。AI 生成插画，文字与对照另行排版。

## 页面复核

[本次候选验收](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/50701163540)。本次只改 frontmatter 中的 topics、review_map 和派生页对应位置。H1 到参考资料的正文及三张正文图未改。预览 HTML SHA-256 `ad63260375b117117be6a371010ae1f2f12a4723611d7ba4e05a4a837c066fb9`，桌面、手机、明暗主题与回顾图按需打开、缩放、错误回退及关闭已检查。部署后复核另见同次标签维护记录。

<details>
<summary>可编辑图文层（四处插画从同目录的生效 WebP 按原坐标引用，Noto Sans/Serif CJK SC）</summary>

```svg
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="2560" height="1920" viewBox="0 0 1280 960">
<defs>
<clipPath id="cut0">
<rect x="33" y="223" width="206" height="146" rx="10"/>
</clipPath>
<clipPath id="cut1">
<rect x="665" y="223" width="206" height="146" rx="10"/>
</clipPath>
<clipPath id="cut2">
<rect x="33" y="572" width="206" height="146" rx="10"/>
</clipPath>
<clipPath id="cut3">
<rect x="665" y="572" width="206" height="146" rx="10"/>
</clipPath>
</defs>
<defs>
<linearGradient id="c" x1="0" y1="0" x2="0" y2="1">
<stop stop-color="#bd692c"/>
<stop offset="1" stop-color="#8c370d"/>
</linearGradient>
<linearGradient id="n">
<stop stop-color="#132b39"/>
<stop offset="1" stop-color="#244b60"/>
</linearGradient>
</defs>
<rect x="0" y="0" width="1280" height="960" rx="0" fill="#f2eada" stroke="none"/>
<rect x="0" y="0" width="1280" height="132" rx="0" fill="#fffcf6" stroke="none"/>
<rect x="22" y="22" width="7" height="89" rx="3" fill="#974214" stroke="none"/>
<text x="46" y="66" text-anchor="start" font-family="Noto Serif CJK SC" font-weight="700" font-size="53" fill="#153346">模型与程序怎样分工？</text>
<text x="48" y="108" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#974214">先看模型的答案交给谁、接下来会触发什么。</text>
<rect x="624" y="14" width="625" height="49" rx="10" fill="#f6e5cf" stroke="none"/>
<text x="643" y="48" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#974214">客服分单</text>
<text x="770" y="48" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="25" fill="#19282f">只回队列名</text>
<path d="M926 38h49m-9 -8 9 8 -9 8" stroke="#974214" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4"/>
<text x="1007" y="48" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="27" fill="#974214">程序直接派单</text>
<rect x="624" y="69" width="625" height="49" rx="10" fill="#e2edf0" stroke="none"/>
<text x="643" y="103" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#153346">实验排查</text>
<text x="770" y="103" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="21" fill="#19282f">一次追查十分钟</text>
<path d="M926 93h49m-9 -8 9 8 -9 8" stroke="#153346" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4"/>
<text x="1007" y="103" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="27" fill="#153346">线索仍待核实</text>
<rect x="16" y="145" width="616" height="336" rx="14" fill="#fffefa" stroke="#d7c6aa"/>
<rect x="33" y="161" width="47" height="46" rx="12" fill="url(#c)" stroke="none"/>
<text x="56" y="195" text-anchor="middle" font-family="Noto Sans CJK SC" font-weight="700" font-size="26" fill="white">01</text>
<text x="94" y="196" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="38" fill="#153346">分单看规则，统计要留诉求</text>
<image x="0" y="0" width="1280" height="960" clip-path="url(#cut0)" xlink:href="model-program-recall.webp"/>
<rect x="253" y="223" width="362" height="44" rx="6" fill="#e9f1f2" stroke="none"/>
<text x="265" y="253" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#153346">要求退款的置信度</text>
<text x="603" y="254" text-anchor="end" font-family="Noto Sans CJK SC" font-weight="700" font-size="26" fill="#974214">0.99</text>
<rect x="253" y="274" width="362" height="44" rx="6" fill="#e9f1f2" stroke="none"/>
<text x="265" y="304" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#153346">报告未授权扣款的置信度</text>
<text x="603" y="305" text-anchor="end" font-family="Noto Sans CJK SC" font-weight="700" font-size="26" fill="#974214">0.94</text>
<rect x="253" y="325" width="362" height="44" rx="6" fill="#faead6" stroke="none"/>
<text x="434" y="355" text-anchor="middle" font-family="Noto Sans CJK SC" font-weight="700" font-size="21" fill="#974214">按规则先送调查，置信度不决定顺序</text>
<rect x="33" y="385" width="582" height="2" rx="1" fill="#e7ddcb" stroke="none"/>
<text x="34" y="422" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="20" fill="#19282f">只存队列会漏算退款诉求。保留两项判断，定义没变就能补算。</text>
<text x="34" y="458" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="500" font-size="19" fill="#324b55">解释旧分单要查当时的判断和规则。改定义重算，须获准重读原文。</text>
<rect x="648" y="145" width="616" height="336" rx="14" fill="#fffefa" stroke="#d7c6aa"/>
<rect x="665" y="161" width="47" height="46" rx="12" fill="url(#c)" stroke="none"/>
<text x="688" y="195" text-anchor="middle" font-family="Noto Sans CJK SC" font-weight="700" font-size="26" fill="white">02</text>
<text x="726" y="196" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="38" fill="#153346">模型变强，重测后再减步骤</text>
<image x="0" y="0" width="1280" height="960" clip-path="url(#cut1)" xlink:href="model-program-recall.webp"/>
<rect x="885" y="223" width="362" height="44" rx="6" fill="#e9f1f2" stroke="none"/>
<text x="895" y="253" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#153346">旧模型读不懂整页</text>
<path d="M1104 245h25m-9 -8 9 8 -9 8" stroke="#153346" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4"/>
<text x="1235" y="253" text-anchor="end" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#153346">先拆行</text>
<rect x="885" y="274" width="362" height="44" rx="6" fill="#faead6" stroke="none"/>
<text x="895" y="304" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#974214">新模型能看版面</text>
<path d="M1104 296h25m-9 -8 9 8 -9 8" stroke="#974214" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4"/>
<text x="1235" y="304" text-anchor="end" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#974214">试读原页</text>
<rect x="885" y="325" width="362" height="44" rx="6" fill="#e9f1f2" stroke="none"/>
<text x="1066" y="355" text-anchor="middle" font-family="Noto Sans CJK SC" font-weight="700" font-size="20" fill="#153346">拆行可能丢掉借贷两栏的位置关系</text>
<rect x="665" y="385" width="582" height="2" rx="1" fill="#e7ddcb" stroke="none"/>
<text x="666" y="422" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#19282f">同批账单交给新旧模型，各测整页和拆行，难例单看。</text>
<text x="666" y="458" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="500" font-size="20" fill="#324b55">模型升级不提供最新交易状态，订单查重仍要查业务系统。</text>
<rect x="16" y="494" width="616" height="336" rx="14" fill="#fffefa" stroke="#d7c6aa"/>
<rect x="33" y="510" width="47" height="46" rx="12" fill="url(#c)" stroke="none"/>
<text x="56" y="544" text-anchor="middle" font-family="Noto Sans CJK SC" font-weight="700" font-size="26" fill="white">03</text>
<text x="94" y="545" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="38" fill="#153346">工具可选，就可能漏查</text>
<image x="0" y="0" width="1280" height="960" clip-path="url(#cut2)" xlink:href="model-program-recall.webp"/>
<rect x="253" y="572" width="362" height="44" rx="6" fill="#faead6" stroke="none"/>
<text x="263" y="602" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#974214">版本轮换日</text>
<path d="M394 594h25m-9 -8 9 8 -9 8" stroke="#974214" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4"/>
<text x="603" y="602" text-anchor="end" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#974214">发现重复计数</text>
<rect x="253" y="623" width="362" height="44" rx="6" fill="#e9f1f2" stroke="none"/>
<text x="263" y="653" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#153346">写指引</text>
<path d="M394 645h25m-9 -8 9 8 -9 8" stroke="#153346" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4"/>
<text x="603" y="653" text-anchor="end" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#153346">提醒查什么</text>
<rect x="253" y="674" width="362" height="44" rx="6" fill="#e9f1f2" stroke="none"/>
<text x="263" y="704" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#153346">做成工具</text>
<path d="M394 696h25m-9 -8 9 8 -9 8" stroke="#153346" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4"/>
<text x="603" y="704" text-anchor="end" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#153346">让对账可复用</text>
<rect x="33" y="734" width="582" height="2" rx="1" fill="#e7ddcb" stroke="none"/>
<text x="34" y="771" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#19282f">能可靠识别重复、漏查代价又高，才值得设为报告必查项。</text>
<text x="34" y="807" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="500" font-size="20" fill="#324b55">识别不准时先列出疑点供人核对，避免删掉两次合法操作。</text>
<rect x="648" y="494" width="616" height="336" rx="14" fill="#fffefa" stroke="#d7c6aa"/>
<rect x="665" y="510" width="47" height="46" rx="12" fill="url(#c)" stroke="none"/>
<text x="688" y="544" text-anchor="middle" font-family="Noto Sans CJK SC" font-weight="700" font-size="26" fill="white">04</text>
<text x="726" y="545" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="36" fill="#153346">探索窗口不能替代原计划</text>
<image x="0" y="0" width="1280" height="960" clip-path="url(#cut3)" xlink:href="model-program-recall.webp"/>
<rect x="885" y="572" width="362" height="44" rx="6" fill="#e9f1f2" stroke="none"/>
<text x="895" y="602" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#153346">原定周期</text>
<path d="M1026 594h25m-9 -8 9 8 -9 8" stroke="#153346" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4"/>
<text x="1235" y="602" text-anchor="end" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#153346">按登记计划计算</text>
<rect x="885" y="623" width="362" height="44" rx="6" fill="#faead6" stroke="none"/>
<text x="895" y="653" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#974214">事后挑七天</text>
<path d="M1026 645h25m-9 -8 9 8 -9 8" stroke="#974214" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4"/>
<text x="1235" y="653" text-anchor="end" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#974214">另列探索结果</text>
<rect x="885" y="674" width="362" height="44" rx="6" fill="#e9f1f2" stroke="none"/>
<text x="1066" y="704" text-anchor="middle" font-family="Noto Sans CJK SC" font-weight="700" font-size="21" fill="#153346">试的窗口越多，越容易碰巧显著</text>
<rect x="665" y="734" width="582" height="2" rx="1" fill="#e7ddcb" stroke="none"/>
<text x="666" y="771" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#19282f">排查可追着异常走。写报告要同时保留原计划和探索过程。</text>
<text x="666" y="807" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="500" font-size="20" fill="#324b55">证实重复后，由负责人核准更正并重算，留下原结果与理由。</text>
<rect x="0" y="844" width="1280" height="116" rx="0" fill="url(#n)" stroke="none"/>
<text x="580" y="898" text-anchor="end" font-family="Noto Sans CJK SC" font-weight="700" font-size="44" fill="#fff5df">模型能查到哪一步</text>
<text x="640" y="904" text-anchor="middle" font-family="Noto Sans CJK SC" font-weight="700" font-size="67" fill="#ffbe66">≠</text>
<text x="700" y="898" text-anchor="start" font-family="Noto Sans CJK SC" font-weight="700" font-size="44" fill="#fff5df">结果能直接改变什么</text>
<text x="640" y="939" text-anchor="middle" font-family="Noto Sans CJK SC" font-weight="500" font-size="25" fill="white">下一步查询能排除哪种可能？　执行前，程序要核对哪些事实和权限？</text>
</svg>
```

</details>
