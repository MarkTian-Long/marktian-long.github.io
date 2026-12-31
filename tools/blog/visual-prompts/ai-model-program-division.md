# 当 AI 成为软件的一部分，模型与程序应该怎样分工？

MarkTian-Long/marktian-long.github.io · main · ai-model-program-division · 2026-12-31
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

### 2026-12-31 · 复核正文与独立回顾图

- 在 `8a826db0ec028171f1261d95cb2980c4dd8d11be` 上原位修订 `drafts/blog/ai-model-program-division.md`，源稿 blob 从 `3c5eeb9f850c75e160757f5f9601eaf6372caa7b` 更新到 `c52ffc31e62b19cfa1ab7c6fe473b2d17d7c0c97`。保留四章、正文三图、页头独立入口和同一预览路径。更新图源 `assets/images/blog/ai-model-program-division/model-program-recall.webp`，同时修订替代文本和图注。
- [12 月 26 日的完整制作记录与旧图文层](https://github.com/MarkTian-Long/marktian-long.github.io/blob/8a826db0ec028171f1261d95cb2980c4dd8d11be/tools/blog/visual-prompts/ai-model-program-division.md#image-04--model-program-recall)含当时已验收原文、隔离首轮指令、实附 [Astra 参考图](../../../assets/images/blog/gpt-6-3-astra/knowledge-review.webp) 的记录、退回原因和一次定向修订。此次只修已有图解的可编辑文字与关系，使用上一版 WebP（SHA-256 `af1445b4b616ca46e224efee372fa6530ee4d32d1b96d14a647bb835a6de017f`）中相同的五处静物插画，本轮未调用生图模型。
- 旧图能复述撤掉拆行与增加查重，但未交代有效判断缺失、谁学会了什么，以及挑七天为什么改变报告的证据。初次试读时缩小图容易误读为程序单向接手，右下选日期脱离上下文。把“少做一步”和“多查一步”配对，写清返回队列名的主体。右下只问能否改报告，把核实重复与单挑显著七天作为两种理由。二者来自不同情境，不是一次连续操作。
- 最终导出图独立盲读，先 364 × 273 再 1280 × 960。第一眼从题目沿蓝、橙反向箭头读到最下方分开定，放大才看清分派与统计、同批账单交叉对照、查重的例外及核准条件。最有用的发现是同一个队列名足够派单却会遗漏诉求。迁移时会逐个下游动作列证据、失败状态、纠错方式和授权人。小图不能独立说明实验版本如何轮换，图中也不推断源表故障的具体实现。这里记录的是隔离读图复核，未做用户调研。
- 同宽 748 px 并排看最终图、Astra（SHA-256 `f65ef8d6a9acdaad8a8773ecd4084bcb0f942d52f34df806b72e7de6fa29d4a5`）和上一版。保留参考的纸面、自然光、金属与纸张细节、深蓝主字和铜橙强调。比参考少分栏，以账本和纸条表达布局损失、放大镜和清单表达转为必查，分叉与反向箭头承载对照。逐字核对数字、先决条件和指向。十分钟限论文一次排查，核准重算与自动查重属于设计推演。任务、层级、构图、表现、一致性、尺度分别为 3、3、3、3、3、2。手机适屏优先主判断，限定语需放大。
- 以 2560 × 1920 排字渲染，`prepare-blog-image.js --role inline --aspect 4:3` 编码。1280 × 960 WebP，179,410 字节，质量 82，SHA-256 `34a505ae605fc602b1716b1607505ffd88e001c34ff085bf2086ee7c9c71e866`。
- 替代文本为「工单送对了队列，退款诉求仍可能漏算。没拿到有效判断要记为待确认。模型读准整页后可以省去拆行，团队摸清重复计数的规律后可以让程序查重。派单与更正实验报告需要不同的证据和权限。」
- 图注为「一个队列名就能触发派单。Meta 的实验助手用十分钟查明了重复计数的原因，改报告还要核实哪些记录受影响。账单拆行、自动查重和核准重算是设计示例。」

## 页面复核

[隔离候选与浏览器验证](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/52968916948)通过。源稿 SHA-256 `4c380334b63329e350cd6c41726bde347853c24af015996066c293e45f8292c3`，预览 HTML SHA-256 `e05fbb5261ff8e740b1cd8dcb4f419da11403669fa20d17c8a26ce015be5f0da`。原生检查和构建核对同一稿、七处图文对应、四张图及公开范围。桌面 1280 × 900、手机 390 × 844 均验浅色与深色。回看桌面及手机回顾图，手机开篇、对照表、参考资料和放大截图，首图与题目、未发布标志、正文连贯，表格未撑开页面，参考资料 12 条。回顾图适屏 864 × 648 与 364 × 273，可放大至 1280 × 960 并平移。页面首屏不请求回顾图，模拟首次请求失败时可打开原图，重开弹窗后重试成功，Esc 退出后焦点回到页头入口。确认本篇保留 noindex。同步至 `602a7d7dd8799472b159f84c6bd9edbf711205ed` 时另一篇的图片白名单与图幅设置有增量，逐项核对并以更新后的设置复建，本篇页面和图源字节未变。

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
<rect x="23" y="13" width="7" height="47" rx="3" fill="#b45921"/>
<text x="45" y="55" font-family="Noto Serif CJK SC" font-weight="700" font-size="52" letter-spacing="0" fill="#112f46" text-anchor="start">模型和程序，怎样分工？</text>
<text x="28" y="97" font-family="Noto Sans CJK SC" font-weight="700" font-size="27" letter-spacing="0" fill="#182c3b" text-anchor="start">“这笔扣款我没同意，</text>
<text x="43" y="133" font-family="Noto Sans CJK SC" font-weight="700" font-size="27" letter-spacing="0" fill="#182c3b" text-anchor="start">请把钱退给我。”</text>
<path d="M294 104H311V83H338 M311 104V126H338" fill="none" stroke="#b65a1d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M343 83l-10 -6v12Z M343 126l-10 -6v12Z" fill="#b65a1d"/>
<rect x="352" y="65" width="70" height="36" rx="5" fill="#112f46"/>
<text x="387" y="92" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" letter-spacing="0" fill="#fffaf2" text-anchor="middle">派单</text>
<text x="435" y="92" font-family="Noto Sans CJK SC" font-weight="700" font-size="25" letter-spacing="0" fill="#112f46" text-anchor="start">按规则先送调查</text>
<rect x="352" y="108" width="70" height="36" rx="5" fill="#a14313"/>
<text x="387" y="135" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" letter-spacing="0" fill="#fffaf2" text-anchor="middle">统计</text>
<text x="435" y="135" font-family="Noto Sans CJK SC" font-weight="700" font-size="25" letter-spacing="0" fill="#a14313" text-anchor="start">只存队列名，退款诉求会漏算</text>
<rect x="27" y="153" width="728" height="37" rx="6" fill="#f4e6d2"/>
<text x="391" y="180" font-family="Noto Sans CJK SC" font-weight="700" font-size="24" letter-spacing="0" fill="#112f46" text-anchor="middle">模型没返回有效判断 ≠ 客户没要求退款　先记为“待确认”</text>
<rect x="0" y="198" width="1280" height="3" rx="0" fill="#d7b68b"/>
<rect x="0" y="201" width="1280" height="57" rx="0" fill="#f4ebdc"/>
<text x="157" y="242" font-family="Noto Sans CJK SC" font-weight="700" font-size="38" letter-spacing="0" fill="#112f46" text-anchor="middle">模 型</text>
<text x="1123" y="242" font-family="Noto Sans CJK SC" font-weight="700" font-size="38" letter-spacing="0" fill="#a14313" text-anchor="middle">程 序</text>
<path d="M248 229H321 M959 229H1032" fill="none" stroke="#c7ac89" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="640" y="243" font-family="Noto Serif CJK SC" font-weight="700" font-size="42" letter-spacing="0" fill="#182c3b" text-anchor="middle">哪些步骤能撤，哪些该加？</text>
<rect x="0" y="258" width="1280" height="376" rx="0" fill="#faf3ea"/>
<clipPath id="asset1"><rect x="13" y="263" width="290" height="139"/></clipPath>
<image width="1280" height="960" xlink:href="model-program-recall.webp" clip-path="url(#asset1)" />
<clipPath id="asset2"><rect x="981" y="265" width="285" height="134"/></clipPath>
<image width="1280" height="960" xlink:href="model-program-recall.webp" clip-path="url(#asset2)" />
<clipPath id="asset3"><rect x="13" y="450" width="278" height="140"/></clipPath>
<image width="1280" height="960" xlink:href="model-program-recall.webp" clip-path="url(#asset3)" />
<clipPath id="asset4"><rect x="1002" y="450" width="250" height="143"/></clipPath>
<image width="1280" height="960" xlink:href="model-program-recall.webp" clip-path="url(#asset4)" />
<text x="156" y="434" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" letter-spacing="0" fill="#112f46" text-anchor="middle">读整页，保留两栏位置</text>
<text x="1123" y="434" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" letter-spacing="0" fill="#112f46" text-anchor="middle">逐行拆，可能丢掉列关系</text>
<text x="156" y="620" font-family="Noto Sans CJK SC" font-weight="700" font-size="21" letter-spacing="0" fill="#a14313" text-anchor="middle">追查版本轮换时的重复计数</text>
<text x="1123" y="620" font-family="Noto Sans CJK SC" font-weight="700" font-size="23" letter-spacing="0" fill="#a14313" text-anchor="middle">每次出报告前自动查重</text>
<path d="M278 311 L330 265 V280 H969 V342 H330 V357 Z" fill="url(#b)"/>
<text x="646" y="327" font-family="Noto Sans CJK SC" font-weight="700" font-size="44" letter-spacing="0" fill="#fffdf5" text-anchor="middle">模型读准整页，程序少做一步</text>
<text x="640" y="381" font-family="Noto Sans CJK SC" font-weight="700" font-size="25" letter-spacing="0" fill="#182c3b" text-anchor="middle">同一批账单，新旧模型都读整页和拆行文本。</text>
<text x="640" y="418" font-family="Noto Sans CJK SC" font-weight="400" font-size="24" letter-spacing="0" fill="#394e59" text-anchor="middle">跨列、跨页的难例也能读准，再撤掉拆行这一步。</text>
<path d="M26 446H1254" fill="none" stroke="#d5bfa1" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M1002 498 L950 452 V467 H311 V529 H950 V544 Z" fill="url(#o)"/>
<text x="631" y="514" font-family="Noto Sans CJK SC" font-weight="700" font-size="44" letter-spacing="0" fill="#fffdf5" text-anchor="middle">团队摸清规律，程序多查一步</text>
<text x="640" y="568" font-family="Noto Sans CJK SC" font-weight="700" font-size="25" letter-spacing="0" fill="#182c3b" text-anchor="middle">查重可靠，漏查代价又高，才设为每次必查。</text>
<text x="640" y="605" font-family="Noto Sans CJK SC" font-weight="400" font-size="23" letter-spacing="0" fill="#182c3b" text-anchor="middle">分不清重复记录和两次合法操作，先交给人核对。</text>
<rect x="0" y="635" width="1280" height="3" rx="0" fill="#d7b68b"/>
<rect x="0" y="638" width="1280" height="253" rx="0" fill="#fffdfa"/>
<text x="640" y="685" font-family="Noto Serif CJK SC" font-weight="700" font-size="43" letter-spacing="0" fill="#112f46" text-anchor="middle">查得越多，就能决定得越多吗？</text>
<path d="M29 671H264 M1016 671H1251" fill="none" stroke="#d1b69a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M640 706V871" fill="none" stroke="#d5bfa1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="143" y="753" font-family="Noto Sans CJK SC" font-weight="700" font-size="38" letter-spacing="0" fill="#112f46" text-anchor="middle">模型回一个词</text>
<path d="M270 739H321" fill="none" stroke="#174963" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M324 739l-12 -7v14Z" fill="#174963"/>
<text x="462" y="754" font-family="Noto Sans CJK SC" font-weight="700" font-size="43" letter-spacing="0" fill="#174963" text-anchor="middle">直接派单</text>
<text x="781" y="754" font-family="Noto Sans CJK SC" font-weight="700" font-size="43" letter-spacing="0" fill="#112f46" text-anchor="middle">追查十分钟</text>
<path d="M912 739H963" fill="none" stroke="#a14313" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M966 739l-12 -7v14Z" fill="#a14313"/>
<text x="1120" y="753" font-family="Noto Sans CJK SC" font-weight="700" font-size="40" letter-spacing="0" fill="#a14313" text-anchor="middle">能改报告吗？</text>
<text x="320" y="800" font-family="Noto Sans CJK SC" font-weight="700" font-size="26" letter-spacing="0" fill="#112f46" text-anchor="middle">一个队列名就够了。分错了，工单还能转。</text>
<text x="320" y="837" font-family="Noto Sans CJK SC" font-weight="400" font-size="24" letter-spacing="0" fill="#394e59" text-anchor="middle">换成直接退款，就得查这笔钱有没有退过，</text>
<text x="320" y="871" font-family="Noto Sans CJK SC" font-weight="400" font-size="24" letter-spacing="0" fill="#394e59" text-anchor="middle">还得查操作人有没有退款权限。</text>
<text x="960" y="796" font-family="Noto Sans CJK SC" font-weight="700" font-size="25" letter-spacing="0" fill="#112f46" text-anchor="middle">核实重复记录且能还原，负责人可核准重算。</text>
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
    "image": "34a505ae605fc602b1716b1607505ffd88e001c34ff085bf2086ee7c9c71e866",
    "source": "ac76c6db7adc254b2736b13ffce893905a8783f05206fb805a75fc3eb78ce023",
    "page": "eae4d8a20e4452334161312f058149b74be5bbe359588688a5b8dfdbf9d0f07f"
  },
  "action": "revise",
  "change": "同稿修订。保留两种用途与两支反向箭头，补上无有效判断时的处理，点明模型读准整页和团队摸清规律造成的相反变化。将核实重复与事后挑日期放在能否改报告这个共同问题下。",
  "links": [
    {
      "anchor": "队列名对分单程序已经够用",
      "inference": "首次分对队列并不意味着所有诉求都能用于统计。",
      "where": "左上同一句话分出派单与统计",
      "readback": "先送调查没错，但若只按队列名计数，退款诉求就漏了。"
    },
    {
      "anchor": "没拿到判断，和判断为“否”，得分开记",
      "inference": "没有可用结果，不能代填客户没有提出退款。",
      "where": "工单下方待确认条",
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
