# 当 AI 成为软件的一部分，模型与程序应该怎样分工？

MarkTian-Long/marktian-long.github.io · main · ai-model-program-division · 2027-01-01
- 唯一工作稿 `drafts/blog/ai-model-program-division.md`，正文三图修订固定 commit 4140da6b29d7a32392ca24b8d0884d111549f3e0，blob 53bfc3e014737f48a7ab18685cf43e0e6496e76b。记录 `tools/blog/visual-prompts/ai-model-program-division.md`。预览 https://marktian-long.github.io/tools/blog/previews/ai-model-program-division.html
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

### 2027-01-01 · 单看图怎样回答标题

- 在 `ae16f07827e23a222ff33b7476acf7b87f3b1093` 的同稿 `drafts/blog/ai-model-program-division.md` 上，仅更新 review_map 的替代文本与图注。工作稿 blob 从 `c52ffc31e62b19cfa1ab7c6fe473b2d17d7c0c97` 更新为 `c556ef50704ed2ead8f006fa3533194215b636e8`。沿用正文、三张正文插图、回顾图路径 `assets/images/blog/ai-model-program-division/model-program-recall.webp` 和原预览地址。
- [上轮图文记录](https://github.com/MarkTian-Long/marktian-long.github.io/blob/ae16f07827e23a222ff33b7476acf7b87f3b1093/tools/blog/visual-prompts/ai-model-program-division.md#image-04--model-program-recall)可回溯至[首轮全文盲创、视觉参考与修订记录](https://github.com/MarkTian-Long/marktian-long.github.io/blob/8a826db0ec028171f1261d95cb2980c4dd8d11be/tools/blog/visual-prompts/ai-model-program-division.md#image-04--model-program-recall)。本次修改可编辑 SVG 文字和关系层，复用原有五处插画，未调用生图模型。
- 作者指出标题的答案难找。对原图的单独试读能看出何时增减程序步骤、何时需要核准，两边最初各做什么却得读者自己归纳。上一轮逐项检查了局部判断，漏验了只看图能否直接回答标题。题下现在写清模型与程序各自的职责，用一张工单展开两项判断，分别接派单与统计。先读到分工，再看哪些步骤会换手，最后比较调查和执行权限。图中的分工适用于本文示例，能预先确定的分支也可以直接写成程序。
- 隔离试读发现“直接派单”可能让人误认为模型直接执行，改为“程序派单”。同时明确还原的是正确数据。最终导出图以 364 × 273 独立盲读，第一眼在标题下读出模型选查什么、程序按状态权限执行；沿两支大箭头看到整页能省去拆行、查重可交给程序，最后由派单和改报告的不同后果读到查证与执行分开。放大至 1280 × 960 复述分派与统计、未判断、难例、合法重复、核准重算与事后择期。迁移到库存场景，追查缺货和下采购单分开，执行要另核在途库存、额度和审批。小图看不全所有限定，撤掉的具体步骤需结合箭头阅读。这是独立读图复核，未开展用户调研。
- 同宽 748 px 分别与[指定 Astra 图](../../../assets/images/blog/gpt-6-3-astra/knowledge-review.webp)（SHA-256 `f65ef8d6a9acdaad8a8773ecd4084bcb0f942d52f34df806b72e7de6fa29d4a5`）、原图比较。沿用暖纸、自然光、深蓝与铜橙，减少分区，给题下两行和同一单据的不同去向留出空间。核对原话、条件、方向、十分钟与七天的不同来源和作用。自动查重和核准重算仍为设计推演。任务、层级、构图、表现、一致性、尺度依次 3、3、3、3、3、2。
- 2560 × 1920 渲染后以 `prepare-blog-image.js --role inline --aspect 4:3` 编码为 WebP，1280 × 960，190,504 字节，质量 82，SHA-256 `a246bb7bc47219e2aea85c15a914f977abc85f5204bcf55a79132dde15ae1b83`。
- 替代文本为「模型识别意图、选择追查方向，程序核对状态和权限、按规则执行。客户既否认授权又要求退款，程序先派单调查，另记退款诉求。模型能读准整页时可省去拆行，团队能可靠识别重复且漏查代价高时可设为必查。」
- 图注为「先看模型的回答会触发什么操作。一个队列名就能派单，查明原因还不等于能改报告。十分钟来自 Meta 的一次排查，账单拆行、自动查重和核准重算是设计示例。」

## 页面复核

[隔离候选构建与浏览器验收](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/53149012003)通过。源稿 SHA-256 `0417be0a5ce1325b6f2abc03ef0efc5a0a29e88ebcd8a527da84f596cdc37789`，HTML SHA-256 `3b5afa256db8d63b3a48199d2a31e3cf411ce0d6ca220c9ac2b0b9f85ead7934`。同模板生成，阅读区及三张正文图不变，原生检查核对八处图文关系。桌面 1280 × 900 和手机 390 × 844 均检查浅深主题。已核对六张实测截图，手机适屏 364 × 273 可读题下职责、两种分工调整与结论，细节放大至 1280 × 960 可平移核对。桌面适屏 864 × 648。首屏不提前加载，失败有原图入口，重开成功重试，Esc 关闭后焦点复位。原页面保留 noindex 和未发布标识。

<details>
<summary>可编辑 SVG 图文层及插画来源</summary>

下方坐标以[本轮开始时的图源](https://github.com/MarkTian-Long/marktian-long.github.io/blob/ae16f07827e23a222ff33b7476acf7b87f3b1093/assets/images/blog/ai-model-program-division/model-program-recall.webp)为准，SHA-256 `34a505ae605fc602b1716b1607505ffd88e001c34ff085bf2086ee7c9c71e866`。复现时将该固定版本放在 SVG 旁边，保持原文件名。若渲染器不支持 WebP，使用无损解码的 PNG 替换各图像引用即可。使用 Noto Sans CJK SC、Noto Serif CJK SC 字体。临时文件不入库。

```svg
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="2560" height="1920" viewBox="0 0 1280 960">
<defs><linearGradient id="b" x2="100%" y2="0%"><stop stop-color="#10324d"/><stop offset="100%" stop-color="#24597a"/></linearGradient><linearGradient id="o" x2="100%" y2="0%"><stop stop-color="#a74413"/><stop offset="100%" stop-color="#b75d1c"/></linearGradient><linearGradient id="end" x2="100%" y2="0%"><stop stop-color="#102e43"/><stop offset="100%" stop-color="#17435a"/></linearGradient><linearGradient id="paper" x2="0%" y2="100%"><stop stop-color="#fcf6ed"/><stop offset="100%" stop-color="#fffdf9"/></linearGradient><linearGradient id="fade"><stop offset="0%" stop-color="#fcf6ee"/><stop offset="71%" stop-color="#fcf6ee"/><stop offset="100%" stop-color="#fcf6ee" stop-opacity="0"/></linearGradient></defs>
<rect x="0" y="0" width="1280" height="960" rx="0" fill="url(#paper)"/>
<clipPath id="asset0"><rect x="773" y="0" width="507" height="198"/></clipPath>
<image width="1280" height="960" xlink:href="model-program-recall.webp" clip-path="url(#asset0)" />
<rect x="0" y="0" width="780" height="198" rx="0" fill="url(#fade)"/>
<rect x="28" y="15" width="7" height="51" rx="3" fill="#b45921"/>
<text x="53" y="59" font-family="Noto Serif CJK SC" font-weight="700" font-size="52" fill="#11344e" text-anchor="start">模型和程序，怎样分工？</text>
<rect x="28" y="78" width="113" height="49" rx="6" fill="#11344e"/>
<text x="84" y="115" font-family="Noto Sans CJK SC" font-weight="700" font-size="34" fill="#fffdf7" text-anchor="middle">模型</text>
<text x="158" y="116" font-family="Noto Sans CJK SC" font-weight="700" font-size="41" fill="#11344e" text-anchor="start">识别意图，选择下一步查什么</text>
<rect x="28" y="137" width="113" height="49" rx="6" fill="#a14516"/>
<text x="84" y="174" font-family="Noto Sans CJK SC" font-weight="700" font-size="34" fill="#fffdf7" text-anchor="middle">程序</text>
<text x="158" y="175" font-family="Noto Sans CJK SC" font-weight="700" font-size="41" fill="#a14516" text-anchor="start">核对状态和权限，按规则执行</text>
<rect x="0" y="198" width="1280" height="3" rx="0" fill="#d5b88c"/>
<rect x="0" y="201" width="1280" height="132" rx="0" fill="#fffdf9"/>
<text x="17" y="240" font-family="Noto Sans CJK SC" font-weight="700" font-size="29" fill="#182c3b" text-anchor="start">“这笔扣款我没同意，</text>
<text x="32" y="278" font-family="Noto Sans CJK SC" font-weight="700" font-size="29" fill="#182c3b" text-anchor="start">请把钱退给我。”</text>
<path d="M315 250 H370" fill="none" stroke="#11344e" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M376 250l-12 -7v14Z" fill="#11344e" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<text x="535" y="240" font-family="Noto Sans CJK SC" font-weight="700" font-size="31" fill="#11344e" text-anchor="middle">模型分开判断</text>
<text x="535" y="278" font-family="Noto Sans CJK SC" font-weight="700" font-size="26" fill="#182c3b" text-anchor="middle">否认授权，也要求退款</text>
<path d="M699 250H725V229H762 M725 250V271H762" fill="none" stroke="#a14516" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M768 229l-11 -6v12Z M768 271l-11 -6v12Z" fill="#a14516" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<text x="784" y="239" font-family="Noto Sans CJK SC" font-weight="700" font-size="28" fill="#a14516" text-anchor="start">派单</text>
<text x="859" y="239" font-family="Noto Sans CJK SC" font-weight="700" font-size="27" fill="#182c3b" text-anchor="start">程序按规则先送调查</text>
<text x="784" y="281" font-family="Noto Sans CJK SC" font-weight="700" font-size="28" fill="#a14516" text-anchor="start">统计</text>
<text x="859" y="281" font-family="Noto Sans CJK SC" font-weight="700" font-size="27" fill="#182c3b" text-anchor="start">另记退款诉求，只存队列会漏算</text>
<rect x="0" y="294" width="1280" height="43" rx="0" fill="#f3e7d5"/>
<text x="640" y="325" font-family="Noto Sans CJK SC" font-weight="700" font-size="26" fill="#11344e" text-anchor="middle">模型没返回有效判断，程序就先记为“待确认”，不能填成“没要求退款”。</text>
<rect x="0" y="337" width="1280" height="323" rx="0" fill="#faf3ea"/>
<clipPath id="asset1"><path d="M13 263H303V285L276 311L303 337V402H13Z"/></clipPath>
<g transform="translate(27 341) scale(0.83) translate(-13 -263)"><image width="1280" height="960" xlink:href="model-program-recall.webp" clip-path="url(#asset1)"/></g>
<clipPath id="asset2"><rect x="981" y="265" width="285" height="134" rx="0" fill="white"/></clipPath>
<g transform="translate(1019 341) scale(0.84) translate(-981 -265)"><image width="1280" height="960" xlink:href="model-program-recall.webp" clip-path="url(#asset2)"/></g>
<clipPath id="asset3"><rect x="13" y="450" width="278" height="140" rx="0" fill="white"/></clipPath>
<g transform="translate(40 502) scale(0.81) translate(-13 -450)"><image width="1280" height="960" xlink:href="model-program-recall.webp" clip-path="url(#asset3)"/></g>
<clipPath id="asset4"><rect x="1002" y="450" width="250" height="143" rx="0" fill="white"/></clipPath>
<g transform="translate(1031 501) scale(0.82) translate(-1002 -450)"><image width="1280" height="960" xlink:href="model-program-recall.webp" clip-path="url(#asset4)"/></g>
<text x="147" y="486" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#11344e" text-anchor="middle">整页能保留两栏位置</text>
<text x="1136" y="486" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#11344e" text-anchor="middle">逐行拆可能丢掉列关系</text>
<path d="M259 378L307 340V350H1000V408H307V416Z" fill="url(#b)" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<text x="653" y="395" font-family="Noto Sans CJK SC" font-weight="700" font-size="46" fill="#fffdf7" text-anchor="middle">模型读准整页，省去逐行拆分</text>
<text x="640" y="445" font-family="Noto Sans CJK SC" font-weight="700" font-size="26" fill="#182c3b" text-anchor="middle">同一批账单，新旧模型都读整页和拆行文本。</text>
<text x="640" y="482" font-family="Noto Sans CJK SC" font-weight="400" font-size="25" fill="#374b59" text-anchor="middle">跨列、跨页的难例也读准，才撤这一步。</text>
<rect x="22" y="497" width="1236" height="2" rx="0" fill="#d8bea1"/>
<text x="151" y="647" font-family="Noto Sans CJK SC" font-weight="700" font-size="22" fill="#a14516" text-anchor="middle">实验换版时重复计数</text>
<text x="1134" y="647" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" fill="#a14516" text-anchor="middle">每次出报告前自动查重</text>
<path d="M1021 539 L973 501V511H280V569H973V577Z" fill="url(#o)" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<text x="626" y="556" font-family="Noto Sans CJK SC" font-weight="700" font-size="46" fill="#fffdf7" text-anchor="middle">团队摸清规律，程序接手查重</text>
<text x="640" y="606" font-family="Noto Sans CJK SC" font-weight="700" font-size="26" fill="#182c3b" text-anchor="middle">查重可靠、漏查代价高，程序才每次都查。</text>
<text x="640" y="643" font-family="Noto Sans CJK SC" font-weight="400" font-size="25" fill="#374b59" text-anchor="middle">分不清重复记录和两次合法操作，就交给人核对。</text>
<rect x="0" y="660" width="1280" height="3" rx="0" fill="#d5b88c"/>
<rect x="0" y="663" width="1280" height="226" rx="0" fill="#fffdf9"/>
<text x="640" y="703" font-family="Noto Serif CJK SC" font-weight="700" font-size="33" fill="#11344e" text-anchor="middle">模型查得越多，就能决定得越多吗？</text>
<path d="M33 690H290 M990 690H1247" fill="none" stroke="#d5b88c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M640 706V871" fill="none" stroke="#d5bfa1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="143" y="753" font-family="Noto Sans CJK SC" font-weight="700" font-size="38" letter-spacing="0" fill="#112f46" text-anchor="middle">模型回一个词</text>
<path d="M270 739H321" fill="none" stroke="#174963" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M324 739l-12 -7v14Z" fill="#174963"/>
<text x="462" y="754" font-family="Noto Sans CJK SC" font-weight="700" font-size="43" letter-spacing="0" fill="#174963" text-anchor="middle">程序派单</text>
<text x="781" y="754" font-family="Noto Sans CJK SC" font-weight="700" font-size="43" letter-spacing="0" fill="#112f46" text-anchor="middle">追查十分钟</text>
<path d="M912 739H963" fill="none" stroke="#a14313" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M966 739l-12 -7v14Z" fill="#a14313"/>
<text x="1120" y="753" font-family="Noto Sans CJK SC" font-weight="700" font-size="40" letter-spacing="0" fill="#a14313" text-anchor="middle">谁能改报告？</text>
<text x="320" y="800" font-family="Noto Sans CJK SC" font-weight="700" font-size="26" letter-spacing="0" fill="#112f46" text-anchor="middle">只为派单，一个队列名就够，分错了还能转。</text>
<text x="320" y="837" font-family="Noto Sans CJK SC" font-weight="400" font-size="24" letter-spacing="0" fill="#394e59" text-anchor="middle">换成直接退款，程序要查这笔钱是否退过，</text>
<text x="320" y="871" font-family="Noto Sans CJK SC" font-weight="400" font-size="24" letter-spacing="0" fill="#394e59" text-anchor="middle">还得查操作人有没有退款权限。</text>
<text x="960" y="796" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" letter-spacing="0" fill="#112f46" text-anchor="middle">查实重复、能还原正确数据，负责人可核准重算。</text>
<text x="960" y="834" font-family="Noto Sans CJK SC" font-weight="400" font-size="24" letter-spacing="0" fill="#394e59" text-anchor="middle">只因挑出的七天显著，就能换掉原定周期吗？</text>
<text x="960" y="870" font-family="Noto Sans CJK SC" font-weight="400" font-size="24" letter-spacing="0" fill="#394e59" text-anchor="middle">不能。试过的窗口越多，越容易碰巧显著。</text>
<rect x="0" y="889" width="1280" height="71" rx="0" fill="url(#end)"/>
<text x="640" y="941" font-family="Noto Sans CJK SC" font-weight="700" font-size="45" letter-spacing="0" fill="#fff8e9" text-anchor="middle">能查到哪一步，能直接改什么，<tspan fill="#ffc37d">要分开定。</tspan></text>
</svg>
```

</details>

## 回顾图与当前正文复核

```review-sync
{
  "versions": {
    "image": "a246bb7bc47219e2aea85c15a914f977abc85f5204bcf55a79132dde15ae1b83",
    "source": "ac76c6db7adc254b2736b13ffce893905a8783f05206fb805a75fc3eb78ce023",
    "page": "eae4d8a20e4452334161312f058149b74be5bbe359588688a5b8dfdbf9d0f07f"
  },
  "action": "revise",
  "change": "作者指出图中难以直接找到对标题的回答。把两种职责放在题下，用一条消息的两个判断和两种用法演示交接。模型能力、团队认识改变时的两种分工调整及执行权的条件继续保留。正文未改。",
  "links": [
    {
      "anchor": "运行程序决定是否执行",
      "inference": "按结果用途分工。模型可以识别意图、选择下一步调查方向，程序核对当前状态与权限，落实既定规则。",
      "where": "标题正下方蓝、橙两行职责，下接工单示例和下方退款核验",
      "readback": "适屏先读出模型识别意图、选下一步查什么，程序根据状态和权限执行。放大后能用工单和实验解释何时要交人核对。"
    },
    {
      "anchor": "队列名对分单程序已经够用",
      "inference": "首次分对队列并不意味着所有诉求都能用于统计。",
      "where": "上方左侧原消息、模型分别判断、右侧派单与统计分叉",
      "readback": "先送调查没错，但若只按队列名计数，退款诉求就漏了。"
    },
    {
      "anchor": "没拿到判断，和判断为“否”，得分开记",
      "inference": "没有可用结果，不能代填客户没有提出退款。",
      "where": "分叉下方待确认提示",
      "readback": "模型没给有效判断，单列待确认。"
    },
    {
      "anchor": "模型学会读整页，原来帮它拆行的程序就有机会撤掉",
      "inference": "模型能力改变后，应用能否撤掉原来补足能力的步骤，要看难例上的对照。",
      "where": "蓝色向左箭头、账本和拆行纸条",
      "readback": "同批样本里让新旧模型各读整页与拆行文本，跨列跨页也读准才撤拆行。"
    },
    {
      "anchor": "团队却摸清了怎样认出一笔重复记录",
      "inference": "模型不变，团队知道怎样识别重复且漏查代价高，程序也可以多做一步。",
      "where": "橙色向右箭头、放大镜和报告清单",
      "readback": "查重可靠且漏查代价高才每次必查，无法排除两次合法操作则交给人。"
    },
    {
      "anchor": "模型能自己查到哪一步",
      "inference": "决定能否执行还要看纠错成本、可查的交易证据和权限。",
      "where": "下方模型回一个词对照追查十分钟、底栏",
      "readback": "派错可转，直接退款还要核对是否已退和操作权限。"
    },
    {
      "anchor": "能还原正确数字，就由负责人核准更正并重算",
      "inference": "一次十分钟的排查定位原因，不代表助手可自行更正。",
      "where": "右下能改报告吗及第一行条件",
      "readback": "核实重复记录且能还原，才由负责人核准重算。"
    },
    {
      "anchor": "试过的窗口越多，就越容易碰巧挑出一段显著的结果",
      "inference": "事后择优与按原定周期检验不同，探索结果另列。",
      "where": "右下第二种改报告的理由及碰巧显著的解释",
      "readback": "不能因为试出显著的七天就替换原定周期。"
    }
  ]
}
```
