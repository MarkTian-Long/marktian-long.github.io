# 当 AI 成为软件的一部分，模型与程序应该怎样分工？

MarkTian-Long/marktian-long.github.io · main · ai-model-program-division · 2026-12-26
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

### 2026-12-26 · 页头独立认知回顾

- 同稿换图。工作稿 [ai-model-program-division.md](https://github.com/MarkTian-Long/marktian-long.github.io/blob/2eccffdcff7d622009364792d56eff7a0a7d6359/drafts/blog/ai-model-program-division.md)，正文版本 `2eccffdcff7d622009364792d56eff7a0a7d6359`，源稿 blob `579cf862a7c4aa2a50d83362c07a07393e74669c`。只改 `review_map`，从标题至文末的字节和三张正文图不变。[上一版制作与验收记录](https://github.com/MarkTian-Long/marktian-long.github.io/blob/2eccffdcff7d622009364792d56eff7a0a7d6359/tools/blog/visual-prompts/ai-model-program-division.md#image-04--model-program-recall)保留在 Git 历史中。旧图能查四处细节，缩小后看不出为什么有些步骤可以撤、有些检查反而要加。
- 原位替换 `assets/images/blog/ai-model-program-division/model-program-recall.webp`。由独立上下文生成插画，以可编辑图文层排字和标示关系。所有图形均为示意。独立回顾入口沿用原页面和原图地址。
- 首轮唯一附件为 [Astra 验收图](../../../assets/images/blog/gpt-6-3-astra/knowledge-review.webp)，1280 × 960，SHA-256 `f65ef8d6a9acdaad8a8773ecd4084bcb0f942d52f34df806b72e7de6fa29d4a5`。仅用于画面质感与信息密度。隔离调用未携带旧图或判读意见。
- 首轮实际指令如下。末行换行后直接接上述 Markdown 第 11–177 行原文，保留标题、摘要、正文、表格、图片说明、链接和参考资料。正文输入 SHA-256 `02ec58129c98581710f832db82ee08ec9ef7a850a94533d7978a24d1c7c5e002`。合计 21,166 字节，实际提交文本 SHA-256 `cc15d1972c27dfe1d756abdf9f964bf884cf4094236f042c854ac5c6603a3115`。

> 创作一张独立的中文认知回顾图，横向 4:3，全幅，最高可用分辨率。下方完整发布原文是唯一内容来源。读完再自主决定怎样构图，选取哪些细节与局部图解、场景和对照，使人凭图能复述问题、推理、条件与可以迁移的判断。不要画章节目录或纯文字卡片。
> 唯一附件只参考质感与信息密度，采用同样精美的科技杂志跨页质感，写实场景与就地标注的局部图解相互配合，米白纸面、深海军蓝文字和克制的铜橙强调色，自然光照，材料精致有质感。不要沿用附件的具体内容、人物、文案、标识、结论和版式。简明简体中文，主判断醒目，手机适屏可辨，放大能顺着图中动作或前后对照查证依据与必要限定，细节丰富，适度减密，不堆重复小字。避免伪造截图、现场、数字或引文，勿作水印。只输出单图。
> 以下为完整原文。

- 首轮 1448 × 1086，SHA-256 `8c2ebe62f5d0bc7124992b108a584c0b828db5173a6977bc52757ab17c4f6ab4`。退回。适屏试读把挑日期看成重复运行的波动，放大后能看到工单分叉和实验窗口。顶部连续箭头把各自独立的用途误连成先后关系。两条上升曲线没有正文依据。
- 一次定向修订。只附首轮图，实际指令如下。

> 请重新绘制这幅图的编辑插画底稿，移除全部标题、文字、表格、卡片、箭头、色块、界面、图例和虚构数据。原图的四栏无法读出双向交换，现将整张画布用于下列 5 个需要就地嵌进精确图解的写实场景素材。横向 4:3，超高清，一张连续的暖象牙白哑光纸面，自然窗光，保留原图蓝黑与铜橙配色、柔和真实的阴影、杂志静物摄影的细节。上、中、下三行各占总高三分之一，画面之间绝对不画分隔线、边框或色块。第一行是贯穿全宽的横幅，左侧三分之一是干净的浅色空白，右侧三分之二是阳光斜照的客服工作台，深蓝耳麦、摊开的工单、铜色笔和收件盘，从近处平视，可有模糊工作室背景，左端与下缘羽化到白纸。第二行左半幅为斜俯视打开的完整账本，跨页能看到两栏并排的蓝与橙色短横线或方块，没有字。右半幅为拆成分散细纸条的同一本账本，几张横向细纸条错乱铺开，蓝橙标记失去对齐，近景突出纸纤维。第三行左半幅为铜柄放大镜下的两条相同橙色记录，同图案重复两次，其他记录为浅蓝灰色。右半幅为深蓝夹板与一张整洁的核查表，三行方框前两格打了铜橙色勾，第三格未打勾，旁边放一支铜色钢笔。中下两行的四组物件各自水平居中，各物件都完整独立，四周有温暖白纸留白，光影融入纸面，互不接触，方便在最终排版中分别取用。所有物件不能出现任何文字、数字、字母、伪字或标志，以小色条代替。仅输出无字插画底稿。

- 修订底图 1448 × 1086，SHA-256 `dd785dc949b4a852675f7a3ad01e5a2fc9e14a58b7511068dfbcb3faeec716b3`。共两次模型调用。用 SVG 补回工单的两种用途、方向相反的两项交接及两种执行后果。第一版排字在 334 px 盲读时把「只回一个词」误读为「只问一句」，放大后才能复述两种交接。缩短两条箭头里的文字，增大主判断与结论，再次盲读。
- 独立模型盲读，不代表真人读者测试。364 px 下读出了整页读准可省拆行、查重可靠可交程序，以及一个词就派单、十分钟仍需核实的反差。1280 px 下能进一步区分按规则先调查与退款漏算、同批新旧模型的整页和拆行交叉对照、跨页难例、跳过工具的风险，以及两次合法操作的误删风险。迁移到收货单时，可让模型读整页、程序按单号查重，分批收货先核对，改库存另验权限。
- 同宽 784 px 与 Astra 并排检查。画面保留纸面、深蓝主字、铜橙强调和自然光下的纸张、金属与阴影。减少等宽分栏，用整页与纸条、放大镜与清单各承载一次相反方向的交接。放大可核对撤掉预处理的测试条件、增加必查的前提、核实退款权限和核准重算的条件。图中文字与箭头逐项回看正文。十分钟只对应一次追查，事后挑日期另属独立情境。自动查重和核准重算是设计建议。六项评分 3、3、3、3、3、2，手机适屏看主线，小字放大核对。
- `prepare-blog-image.js --role inline --aspect 4:3` 编码，1280 × 960 WebP，169,358 字节，质量 82，SHA-256 `af1445b4b616ca46e224efee372fa6530ee4d32d1b96d14a647bb835a6de017f`。
- 替代文本为「同一张工单可以派对却漏算退款诉求。模型读整页足够准时可以撤掉拆行，查重可靠且漏查代价高时可把检查交给程序。派单和实验排查对照模型能查什么、查完能改什么。」
- 图注为「工单只回一个队列名就能触发派单。实验助手追查十分钟，找到的仍可只是一条线索。十分钟来自 Meta 的一次排查，账单拆行、自动查重与更正流程是设计示例。」

## 页面复核

[候选构建与浏览器验收](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/51894048466)通过。同步至基线 `c395360b871a220a816e368129f8222e51b70f24` 时，本篇正文、旧图和模板未变。候选源稿 SHA-256 `9f5a485eeb6f02c757a572912cff363f5becfc2c15e367034272c9357c401fdd`，预览 HTML SHA-256 `1fe0623a5f733ff4c6f1cf1f72a7016c999505cfc1d3aeefa17b16e4eb942dfd`。仓库原生构建与单篇生成的 HTML 字节一致，公开产物仅沿用本篇预览和四张图片。桌面 1280 × 900 和手机 390 × 844 均检查浅色和深色、首图、目录、参考资料与回顾入口。查看实际截图，适屏分别为 864 × 648 和 364 × 273。放大后 1280 × 960，可平移并恢复。首屏不请求回顾图，首次加载失败仍给出原图链接，关闭再打开即重试，Esc 关闭后焦点回到入口。保持未发布和 noindex。

<details>
<summary>可编辑图文层，使用生效图片中的五处插画与 Noto Sans／Serif CJK SC 字体</summary>

将下方 SVG 放在工作目录，旁边放入同名生效 WebP。若编辑器不支持 WebP，在该目录将图无损解码为同名 PNG，替换五处引用的扩展名即可。已用后者复核。临时 PNG 不入库。局部插画从压缩成品提取，可改文字与连线，不能还原模型的原始分层。

```svg
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="2560" height="1920" viewBox="0 0 1280 960">
<defs><linearGradient id="b" x2="100%" y2="0%"><stop stop-color="#10324d"/><stop offset="100%" stop-color="#24597a"/></linearGradient><linearGradient id="o" x2="100%" y2="0%"><stop stop-color="#a74413"/><stop offset="100%" stop-color="#b75d1c"/></linearGradient><linearGradient id="end" x2="100%" y2="0%"><stop stop-color="#102e43"/><stop offset="100%" stop-color="#17435a"/></linearGradient><linearGradient id="paper" x2="0%" y2="100%"><stop stop-color="#fcf6ed"/><stop offset="100%" stop-color="#fffdf9"/></linearGradient><linearGradient id="fade"><stop offset="0%" stop-color="#fcf6ee"/><stop offset="71%" stop-color="#fcf6ee"/><stop offset="100%" stop-color="#fcf6ee" stop-opacity="0"/></linearGradient></defs>
<rect x="0" y="0" width="1280" height="960" rx="0" fill="url(#paper)"/>
<clipPath id="asset0"><rect x="773" y="0" width="507" height="198"/></clipPath>
<image width="1280" height="960" xlink:href="model-program-recall.webp" clip-path="url(#asset0)" />
<rect x="0" y="0" width="780" height="198" rx="0" fill="url(#fade)"/>
<rect x="23" y="21" width="7" height="55" rx="3" fill="#b45921"/>
<text x="45" y="67" font-family="Noto Serif CJK SC" font-weight="700" font-size="55" letter-spacing="0" fill="#112f46" text-anchor="start">模型和程序，怎样分工？</text>
<text x="35" y="123" font-family="Noto Sans CJK SC" font-weight="700" font-size="27" letter-spacing="0" fill="#182c3b" text-anchor="start">“这笔扣款我没同意，</text>
<text x="50" y="163" font-family="Noto Sans CJK SC" font-weight="700" font-size="27" letter-spacing="0" fill="#182c3b" text-anchor="start">请把钱退给我。”</text>
<path d="M296 133H313V107H340 M313 133V160H340" fill="none" stroke="#b65a1d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M345 107l-10 -6v12Z M345 160l-10 -6v12Z" fill="#b65a1d"/>
<rect x="353" y="86" width="70" height="41" rx="5" fill="#112f46"/>
<text x="388" y="116" font-family="Noto Sans CJK SC" font-weight="700" font-size="25" letter-spacing="0" fill="#fffaf2" text-anchor="middle">派单</text>
<text x="437" y="116" font-family="Noto Sans CJK SC" font-weight="700" font-size="25" letter-spacing="0" fill="#112f46" text-anchor="start">按规则先送调查</text>
<rect x="353" y="139" width="70" height="41" rx="5" fill="#a14313"/>
<text x="388" y="169" font-family="Noto Sans CJK SC" font-weight="700" font-size="25" letter-spacing="0" fill="#fffaf2" text-anchor="middle">统计</text>
<text x="437" y="169" font-family="Noto Sans CJK SC" font-weight="700" font-size="25" letter-spacing="0" fill="#a14313" text-anchor="start">只存队列名，退款诉求会漏算</text>
<rect x="0" y="198" width="1280" height="3" rx="0" fill="#d7b68b"/>
<rect x="0" y="201" width="1280" height="57" rx="0" fill="#f4ebdc"/>
<text x="157" y="242" font-family="Noto Sans CJK SC" font-weight="700" font-size="38" letter-spacing="0" fill="#112f46" text-anchor="middle">模 型</text>
<text x="1123" y="242" font-family="Noto Sans CJK SC" font-weight="700" font-size="38" letter-spacing="0" fill="#a14313" text-anchor="middle">程 序</text>
<path d="M248 229H321 M959 229H1032" fill="none" stroke="#c7ac89" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="640" y="243" font-family="Noto Serif CJK SC" font-weight="700" font-size="42" letter-spacing="0" fill="#182c3b" text-anchor="middle">哪些步骤能撤，哪些该加？</text>
<rect x="0" y="258" width="1280" height="376" rx="0" fill="#faf3ea"/>
<clipPath id="asset1"><rect x="13" y="263" width="265" height="139"/></clipPath>
<image width="1280" height="960" xlink:href="model-program-recall.webp" clip-path="url(#asset1)" />
<clipPath id="asset2"><rect x="981" y="265" width="285" height="134"/></clipPath>
<image width="1280" height="960" xlink:href="model-program-recall.webp" clip-path="url(#asset2)" />
<clipPath id="asset3"><rect x="30" y="450" width="252" height="140"/></clipPath>
<image width="1280" height="960" xlink:href="model-program-recall.webp" clip-path="url(#asset3)" />
<clipPath id="asset4"><rect x="1002" y="450" width="250" height="143"/></clipPath>
<image width="1280" height="960" xlink:href="model-program-recall.webp" clip-path="url(#asset4)" />
<text x="156" y="434" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" letter-spacing="0" fill="#112f46" text-anchor="middle">读整页，保留两栏位置</text>
<text x="1123" y="434" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" letter-spacing="0" fill="#112f46" text-anchor="middle">逐行拆，可能丢掉列关系</text>
<text x="156" y="620" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" letter-spacing="0" fill="#a14313" text-anchor="middle">追查轮换日的重复计数</text>
<text x="1123" y="620" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" letter-spacing="0" fill="#a14313" text-anchor="middle">每次出报告前自动查重</text>
<path d="M278 311 L330 265 V280 H969 V342 H330 V357 Z" fill="url(#b)"/>
<text x="646" y="327" font-family="Noto Sans CJK SC" font-weight="700" font-size="44" letter-spacing="0" fill="#fffdf5" text-anchor="middle">整页读得准，就能省去拆行</text>
<text x="640" y="381" font-family="Noto Sans CJK SC" font-weight="700" font-size="25" letter-spacing="0" fill="#182c3b" text-anchor="middle">同一批账单，新旧模型都读整页和拆行文本。</text>
<text x="640" y="418" font-family="Noto Sans CJK SC" font-weight="400" font-size="24" letter-spacing="0" fill="#394e59" text-anchor="middle">跨列、跨页的难例也能读准，再撤掉拆行这一步。</text>
<path d="M26 446H1254" fill="none" stroke="#d5bfa1" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M1002 498 L950 452 V467 H311 V529 H950 V544 Z" fill="url(#o)"/>
<text x="631" y="514" font-family="Noto Sans CJK SC" font-weight="700" font-size="44" letter-spacing="0" fill="#fffdf5" text-anchor="middle">查重可靠，程序就能接手</text>
<text x="640" y="568" font-family="Noto Sans CJK SC" font-weight="700" font-size="25" letter-spacing="0" fill="#182c3b" text-anchor="middle">模型可能跳过对账。漏查代价高，才设为必查。</text>
<text x="640" y="605" font-family="Noto Sans CJK SC" font-weight="400" font-size="23" letter-spacing="0" fill="#182c3b" text-anchor="middle">还分不清重复记录和两次合法操作，就先交给人核对。</text>
<rect x="0" y="635" width="1280" height="3" rx="0" fill="#d7b68b"/>
<rect x="0" y="638" width="1280" height="253" rx="0" fill="#fffdfa"/>
<text x="640" y="685" font-family="Noto Serif CJK SC" font-weight="700" font-size="43" letter-spacing="0" fill="#112f46" text-anchor="middle">查得越多，就能决定得越多吗？</text>
<path d="M29 671H264 M1016 671H1251" fill="none" stroke="#d1b69a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M640 706V871" fill="none" stroke="#d5bfa1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="139" y="754" font-family="Noto Sans CJK SC" font-weight="700" font-size="43" letter-spacing="0" fill="#112f46" text-anchor="middle">只回一个词</text>
<path d="M270 739H321" fill="none" stroke="#174963" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M324 739l-12 -7v14Z" fill="#174963"/>
<text x="462" y="754" font-family="Noto Sans CJK SC" font-weight="700" font-size="43" letter-spacing="0" fill="#174963" text-anchor="middle">直接派单</text>
<text x="781" y="754" font-family="Noto Sans CJK SC" font-weight="700" font-size="43" letter-spacing="0" fill="#112f46" text-anchor="middle">追查十分钟</text>
<path d="M912 739H963" fill="none" stroke="#a14313" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M966 739l-12 -7v14Z" fill="#a14313"/>
<text x="1104" y="754" font-family="Noto Sans CJK SC" font-weight="700" font-size="43" letter-spacing="0" fill="#a14313" text-anchor="middle">仍要核实</text>
<text x="320" y="805" font-family="Noto Sans CJK SC" font-weight="700" font-size="25" letter-spacing="0" fill="#182c3b" text-anchor="middle">读懂了退款诉求，就能直接退钱吗？</text>
<text x="320" y="849" font-family="Noto Sans CJK SC" font-weight="400" font-size="24" letter-spacing="0" fill="#394e59" text-anchor="middle">还要核对这笔钱是否已退、操作人有没有退款权限。</text>
<text x="960" y="805" font-family="Noto Sans CJK SC" font-weight="700" font-size="25" letter-spacing="0" fill="#182c3b" text-anchor="middle">证实重复且能恢复数据，由负责人核准重算。</text>
<text x="960" y="849" font-family="Noto Sans CJK SC" font-weight="400" font-size="24" letter-spacing="0" fill="#394e59" text-anchor="middle">事后挑出的七天，不能替代原定周期的结果。</text>
<rect x="0" y="889" width="1280" height="71" rx="0" fill="url(#end)"/>
<text x="640" y="941" font-family="Noto Sans CJK SC" font-weight="700" font-size="45" letter-spacing="0" fill="#fff8e9" text-anchor="middle">能查到哪一步，能直接改什么，<tspan fill="#ffc37d">要分开定。</tspan></text>
</svg>
```

</details>

## 回顾图与当前正文复核

```review-sync
{
  "versions": {
    "image": "af1445b4b616ca46e224efee372fa6530ee4d32d1b96d14a647bb835a6de017f",
    "source": "c263aa3f4a2e9ab51cceff4d1aae10ad91f82b5c1fdbaa15fc58fac5aac35edf",
    "page": "40d54946a2f7211c391115257759c3d4039522f68ae3f607835e59100de10a14"
  },
  "action": "reuse",
  "change": "对现有预览补记基线，未改稿或换图。独立读图能说明同一判断的不同用途、何时撤步骤或加检查，以及查证与授权的区别。七天的来由仍需查正文。",
  "links": [
    {
      "anchor": "队列名对分单程序已经够用",
      "inference": "派对队列未必能统计两项诉求。",
      "where": "左上工单同时指向派单与统计",
      "readback": "只记调查队列会漏算退款。"
    },
    {
      "anchor": "这与前面撤掉强制分段的方向正好相反",
      "inference": "模型补足能力可以试撤辅助步骤，检查可靠且漏查代价高可以设为必查。",
      "where": "中间整页读取和自动查重的反向箭头",
      "readback": "拿同批跨列跨页账单测试，再决定撤不撤。分不清合法重复就交人。"
    },
    {
      "anchor": "模型能自己查到哪一步",
      "inference": "能否直接改结果需另查权限和后果。",
      "where": "下方一个词与十分钟的对照、底栏判断",
      "readback": "一个队列名能派单，十分钟排查仍可能只得到线索，退款还要核对状态和权限。"
    }
  ]
}
```
