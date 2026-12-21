# Agent 上线后，怎样量出真实业务价值？｜视觉 Prompt Packet

## 认知回顾 · 2026-12-20

[页头「认知回顾」](https://marktian-long.github.io/tools/blog/posts/agent-business-value-measurement.html) · [完整发布稿](https://github.com/MarkTian-Long/marktian-long.github.io/blob/bb1c332b20c9ab583b90d0a1df1709e7cc71b120/docs/blog/agent-business-value-measurement.md) · [当前成图](../../../assets/images/blog/agent-business-value-measurement/knowledge-review.webp) · [原制作记录](https://github.com/MarkTian-Long/marktian-long.github.io/blob/bb1c332b20c9ab583b90d0a1df1709e7cc71b120/tools/blog/visual-prompts/agent-business-value-measurement.md)

本次只更新已发布文章的独立回顾图。正文和文内配图沿用。下列输入记录对应更换图注前的原稿。

### 全文输入与图面校订

- 入口为已发布文章页头。固定版本 [docs/blog/agent-business-value-measurement.md 第 11–201 行](https://github.com/MarkTian-Long/marktian-long.github.io/blob/bb1c332b20c9ab583b90d0a1df1709e7cc71b120/docs/blog/agent-business-value-measurement.md#L11-L201)，blob `7f01383f70ffb5c4f916e96681d75537aec124c8`。目标 `assets/images/blog/agent-business-value-measurement/knowledge-review.webp`。
- 单图独立调用 image_gen，唯一实附视觉与密度参考 `assets/images/blog/gpt-6-3-astra/knowledge-review.webp`，SHA-256 `f65ef8d6a9acdaad8a8773ecd4084bcb0f942d52f34df806b72e7de6fa29d4a5`。未显式带入其他候选和历史；模型侧隐含历史不可见。
- 首轮实际指令如下。紧接两个换行及上述 blob 第 11–201 行原文文本，从标题至参考资料末，保留表格、图注及链接。

```text
请通读下附原文，创作一张独立的横向 4:3 简体中文认知回顾图，用最大可用分辨率。正文是唯一内容源，请自主设计场景、图解和阅读顺序，使读者能从画面找回原文的判断、推理依据与适用条件。唯一附图仅参考视觉风格和信息密度，借鉴暖白、深海军蓝与铜橙的自然光写实杂志质感，图文融合，在动作或差异旁用局部图解、前后对比就地解释。不要复制参考图的事实、文字、主体、标识和固定版式。比参考图适当减密，短标题与关键判断用醒目的大字，手机适屏可读，放大能看清决定判断的证据。避免细小密字和重复解释，不做章节卡片拼贴、网页或摘要海报，不虚构数据、产品界面和证据。以下是正文全文。
```

- 首轮 PNG 1448×1086，SHA-256 `d525f0a59480bf1482531e2419dbc9e578d859b8f9cbdc5a08b04612059e7749`。C 类模型执行偏差，页眉出现与本篇无关的桥梁和没有数据依据的增长图。唯一一次定向编辑仅附首轮图，实际指令如下。

```text
仅修改所附候选图最上方页眉右侧的插画区，约为画面右侧 40%、顶部 12%。将桥梁、城市远景和有增长图的电脑替换为暖色晨光下的客服中心实景风格编辑插画，近景桌面有一副写实耳麦，远处有虚焦的工作人员，所有屏幕只见背面，不出现文字、图表、标志。沿用原图自然光和色彩，左边缘自然淡入原有暖白纸面。完整保留其他区域、位置、分区、图解、箭头、前后对比、文字、表格、画幅与比例。仅输出一张横向 4:3 成图。
```

- 定向编辑 PNG 1448×1086，SHA-256 `4aa4dfbee41859031a9d46a17d3ebdda1d7d3235b402093bfe6989e25f8962a0`。仅采用其页眉客服中心与耳麦插画，其他区域沿用首轮构图。共 2 次模型调用，未采用仿真仪表盘或参考图桥梁。编辑插画为本篇生成，场景均为示意。
- 首轮校订发现页眉步骤与导航不一致、左上表格没有呈现成本、算例未标假设、页脚缺少原队列验收条件。用 Chromium、Noto CJK 及 sharp 在原位置重排字层和算例表，收短解释，保留导航、客服角色与指标、上下两条工作路径、授权与风险分叉、两路汇合验收、三组指标、五项对照条件、核算式与三种方案。逐区放大复查时又清除诊断图边缘残字、括号，分隔易相连的指标标签。保留首轮人物、靶心、齿轮、工具、计算器等局部插画和箭头。
- 导出后逐区回查原文第 27–61、63–87、89–123、125–178 行。适屏图重点为同口径比较交付、扩围要划算且原队列仍达标。放大可读人工协助、审批与接管的差别，失败、超时及转人工保留在分母内，无法追踪的重开与补救成本为未知。多项同步改变先归于整套改造。省时与现金节省有别，毛利中已计入的节省不可重复算。假设采用相同质量、每周 20 件复杂单，原支出 20 × 50 = 1,000 元，扩围 20 × 35 = 700 元，原队列加班 400 元会使变动支出相对现状多 100 元。底栏同时要求核算额外支出、两条队列等待和质量达标，超出标准调整后再测。
- 实测 4:3 WebP 1280×960，质量 82，246054 字节，SHA-256 `0621864e76ebc8a1ef5df976cf316dd9368c66f7476586012073e8d0b439018b`。334 像素宽缩图可辨标题与主判断，细表需放大。

### 独立盲读与正文复核

适屏可见四步复盘及原队列也要达标。放大能指出失败、超时和转人工仍在分母里。20 件合计从 1,000 元降至 700 元，若再加 400 元加班费，反而多花 100 元。换成客服分流，先查原队列等待和工单重开情况。

### 最终登记

- 替代文本为「工单改由人和 Agent 协作，沿验收结果追查接管和重开。20 件复杂工单省下 300 元，原队列若多花 400 元，合计反而多花 100 元。」
- 图注为「AI 生成示意图。算例假设每周增加 20 件复杂工单，在同等质量下比较两种方案的变动支出。即使合计省钱，两条队列的等待时间和结案质量也要达标。」
- 正式文件为 `assets/images/blog/agent-business-value-measurement/knowledge-review.webp`，WebP 1280×960，246054 字节。SHA-256 为 0621864e76ebc8a1ef5df976cf316dd9368c66f7476586012073e8d0b439018b。
- 本地浏览器验收通过。以 1280×900 和 360×844 两个视口检查明暗主题，页头入口点击前不请求图像，打开后核对图片字节、替代文本、图注和原图地址。适屏无溢出，手机放大可滚动查看边角，复位、关闭、焦点返回和键盘退出均正常。

## Article identity

- Article title: Agent 上线后，怎样量出真实业务价值？
- Article slug: agent-business-value-measurement
- Repository: MarkTian-Long/marktian-long.github.io
- Branch: main
- Unique draft: drafts/blog/agent-business-value-measurement.md
- Prompt Packet: tools/blog/visual-prompts/agent-business-value-measurement.md
- Current noindex preview: https://marktian-long.github.io/tools/blog/previews/agent-business-value-measurement.html
- Packet status: 2026-11-29 四张独立 WebP 已选定并在本篇预览变更中同步登记。
- Session mode: 同一会话按开篇、框架、流程、指标顺序独立生成。
- Shared visual anchor: 暖米白背景；深海军蓝主色；克制陶土橙与支撑蓝点缀；轻 3D / 纸雕与编辑图形混合质感；柔和真实光照；清晰焦点和充足留白。避免通用机器人头像、霓虹科技装饰、漂浮 UI、无意义数据流和密集矩形卡片。

## 当前配图与逐图生成记录

本轮四张均为生成式编辑图片。首图为概念示意，其余三张按图中文字和关系逐项核对。

### 图 1 · opening-work-system

- 当前资产：`assets/images/blog/agent-business-value-measurement/opening-work-system.webp`
- 制作记录：内置生图模型独立生成，首轮目视采用。源 PNG 1672×941，成品 WebP 1280×720，74022 bytes。
- Alt：业务请求沿连续工作台经过 Agent 与业务工具处理，由人工复核后形成带验收标记的交付件
- Caption：业务请求从进入到验收经过工具和人工判断，Agent 的价值要在这条完整工作流中衡量。

实际提交的 Prompt

```text
独立横向 16:9 无文字编辑概念插图。一条连续的业务工作系统场景从左到右：纸质业务请求从左侧进入；中部有 Agent 工作台与业务工具协同处理纸张和文件；右侧由一位人类审核人员复核并作出判断；最右端形成整齐的夹页交付件，带独立的无文字勾形验收标记。用连贯的台面、文件的流转以及前后纵深连接环节，表现完整工作系统，有空间层次，清晰简洁。专业中文科技与商业博客的编辑插画，暖米白背景、深海军蓝主色、陶土橙与支撑蓝点缀，轻 3D、纸雕与插画混合质感，柔和光照，适当留白。图上完全没有标题、文字、字母、数字、水印、矩形流程卡片、通用机器人头像、霓虹或无意义数据流。输出纯独立成品插图。
```

### 图 2 · four-step-map

本轮候选只保留四步导航。使用线上四步图作为底图进行一次定向编辑，移除两条辅助带。已核对四步标签、三个连接箭头及实际图意。规范化为 1280×960 WebP，95,926 bytes。首轮修订通过候选页检查，作者已授权更新原在线预览。

候选 Final Prompt

```text
仅编辑所附的图 2「Agent 业务价值的四步衡量框架」。把最底部整条蓝色「技术诊断」与整条米橙色「硬护栏」辅助带及其文字完全移除。保留原图标题、四步顺序、各步文字、四个立体小图标和三个向右箭头，不改任何称呼或措辞。用去掉辅助带后空出的空间重新平衡上下留白，让四步主体填满适合网页正文的独立横向 4:3 构图，暖米白纸雕底色、深海军蓝和橙蓝配色维持原样。底部留小段干净边距，只保留标题和这四步，不加文字、图例或其他图表。
```

- 稳定资产路径：`assets/images/blog/agent-business-value-measurement/four-step-map.webp`
- 上一轮制作记录：内置生图模型独立生成，首轮目视采用。源 PNG 1448×1086，成品 WebP 1280×960，117444 bytes。
- Alt：Agent 业务价值的四步衡量框架：价值目标与主体、工作系统变化、结果证据与归因、价值兑现与投入决策
- Caption：四个阶段依次确定价值目标与主体、梳理工作系统变化、验证结果与归因，再判断价值兑现与后续投入。

上一轮实际提交的 Prompt

```text
生成一张独立横向 4:3 信息图，主题仅是四步衡量框架。专业中文科技与商业博客编辑视觉，暖米白背景、深海军蓝字、陶土橙与支撑蓝点缀，轻 3D 纸雕图标，柔和光照，清晰简洁。现代高对比中文正文字体，保证汉字正确，字号尽量大，适合嵌入正文；让图标大小服从文字可读性。使用紧凑边距。顶部标题原样排印「Agent 业务价值的四步衡量框架」。主体四个等宽且等权模块从左到右，模块之间只用三个细右箭头相连。每一个模块都有不同的小纸雕图标，依次为目标与人群、互通的工作台、对照的文件和放大镜、收益与投入的秤；每个标题和说明原样排印，允许适当断行：
「01 价值目标与主体」
「谁受益、谁付款、谁承担风险？」
「02 工作系统变化」
「任务、人机分工和交接怎样改变？」
「03 结果证据与归因」
「相对基线，结果是否改善？」
「04 价值兑现与投入决策」
「收益是否实现，扩围是否仍值得？」
主体下方两条简洁的横向浅色辅助带均跨越四步，无步号亦无连接箭头。逐字排印：
「技术诊断：正确性 · 可靠性 · 延迟 · 成本」
「硬护栏：授权 · 安全 · 质量 · 合规」
仅此文字与构图。不添加案例、其他指标、图例、页码、通用机器人头像、霓虹或无意义数据流。
```

### 图 3 · workflow-before-after

- 当前资产：`assets/images/blog/agent-business-value-measurement/workflow-before-after.webp`
- 制作记录：内置生图模型独立生成，首轮目视采用。源 PNG 1448×1086，成品 WebP 1280×960，71604 bytes。
- Alt：Agent 介入前后双车道对照：授权与风险条件均满足时执行工具，任一不满足则由人工判断或暂停，两条路径汇入交付核验
- Caption：示意流程。Agent 处理后，只有在授权范围内且风险可接受时才执行工具。工具执行与人工判断两条路径都以状态核验和交付收尾。

实际提交的 Prompt

```text
一张独立横向 4:3 的双车道业务流程对照图，中文文字逐字准确、高对比易读。暖米白底、深海军蓝文字和主箭头、陶土橙人工路径、支撑蓝工具路径，轻 3D 纸雕小图标，柔和光照，清晰留白。上方浅色车道的标题精确为「引入前：人工主导」。上方车道只有从左到右的四个节点「请求进入」→「人工分流」→「判断与操作」→「复核与跟进」。
下方车道标题精确为「引入后：Agent 与人协作」。靠左「请求进入」→「Agent 处理」→一个明显的菱形。在同一菱形内部两行原样排印「在授权范围？」和「风险可接受？」。菱形只有一个入口和两个出口；出口都朝右，分别通向上下错开的两个节点。上方出口的路径标签为「两项均是」，其箭头指向「工具执行」。下方出口的路径标签为「任一为否」，其箭头指向「人工判断或暂停」。最后，两节点各自用一根向右箭头指向下方车道最右侧的同一终点「状态核验与交付」。两条路线均明确到达同一终点，终点只有一个。没有其他连线，没有跳过判断的线路，没有两个问题之间的分叉，也没有将两项条件表现成任选。两个车道不相连。图标服务于阅读，真人小图标表现人工判断，Agent 用工作台/软件工具符号，无机器人头像。只放上述文字，不额外加总标题、指标、框架、装饰流线。
```

### 图 4 · measurement-evidence-map

- 当前资产：`assets/images/blog/agent-business-value-measurement/measurement-evidence-map.webp`
- 制作记录：内置生图模型独立生成，首轮目视采用。源 PNG 1448×1086，成品 WebP 1280×960，98982 bytes。
- Alt：业务结果、流程机制和 Agent 诊断三条并列指标带，下方是共用的归因条件与硬护栏
- Caption：业务结果、流程变化和 Agent 自身表现分别回答不同的问题。基线、对照、分母和观察窗口用于归因，授权、安全、质量和合规构成硬护栏。

实际提交的 Prompt

```text
生成一张独立横向 4:3 的指标诊断信息图。专业中文科技与商业博客编辑风格：暖米白背景、深海军蓝文字、陶土橙与支撑蓝点缀、轻 3D 纸雕小图标、柔和光照。清晰高对比简体中文排版，汉字一律逐字准确，留白适度，图标小，正文可读性优先。
顶部主标题「指标有不同职责，不能互相替代」
副标题「分别观察经营结果、流程变化与 Agent 自身表现」
中部为堆叠排列的三条同宽、同高、等权、互相平行的横向诊断带。每一条左侧为小立体纸雕图标，右侧是标题和清单，逐字排印：
「业务结果指标」
「成本 · 合格吞吐 · 收入 · 客户结果 · 风险」
「流程机制指标」
「覆盖 · 分流 · 周期 · 交接 · 接管 · 返工 · 重开」
「Agent 诊断指标」
「最终状态 · 完整验收 · 可靠性 · 延迟 · 工具错误 · 调用成本」
底部两条更浅的横向通栏，逐字排印：
「归因条件：基线 · 对照 · 分母 · 观察窗口」
「硬护栏：授权 · 安全 · 质量 · 合规」
三条诊断带是并列视角，不画箭头、连线、阶梯、编号或层级指示。不得添加其他文字、指标、步骤、额外标题、通用机器人头像、霓虹或无意义数据流。
```

<details>
<summary>历史生产记录（已由本轮配图替代）</summary>

## Single-session handoff prompt

Copy this whole handoff block into **one new ChatGPT conversation inside the Blog Project**. It is the session orchestration prompt, not an image-generation prompt. The assistant must only send the active image block's Final Prompt to image_gen.

```text
你现在接手 Blog Project 中一篇已存在文章的视觉生产。请不要重新选题、研究或改写正文，也不要生成整篇总结图。

【文章身份与唯一工作源】
- 文章标题：《Agent 上线后，怎样量出真实业务价值？》
- GitHub 仓库：MarkTian-Long/marktian-long.github.io
- 分支：main
- Slug：agent-business-value-measurement
- 唯一工作稿：drafts/blog/agent-business-value-measurement.md
- 唯一视觉 Prompt Packet：tools/blog/visual-prompts/agent-business-value-measurement.md
- 当前 noindex 预览：https://marktian-long.github.io/tools/blog/previews/agent-business-value-measurement.html
- 本轮保留现有开篇首图 assets/images/blog/agent-business-value-measurement/opening-work-system.webp，不重新生成、不覆盖。
- 本轮只重制正文中的三张 SVG 图，目标是同名 WebP；不要新增第四张图或第五张总览图。

【先读取当前规范和源文件】
先读取 tools/blog/governance/README.md，再按当前 GitHub main 的最新版本读取：
1. tools/blog/governance/blog-sop.md
2. tools/blog/IMAGE_GENERATION_WORKFLOW.md
3. .agents/skills/blog-image-prompting/SKILL.md
4. .agents/skills/blog-image-prompting/references/prompt-recipes.md
5. tools/blog/IMAGE_REVIEW_CHECKLIST.md
6. tools/blog/VISUAL_GUIDE.md
7. tools/blog/governance/blog-charts-spec.md
8. drafts/blog/agent-business-value-measurement.md 中与当前图对应的局部章节
9. 本 Prompt Packet 中当前激活的图片块

GitHub 当前内容和 SHA 是唯一事实源。不要依赖旧会话摘要或过期缓存。不要把整篇文章复制给 image_gen；文章全文只用于助手核对上下文，模型只接收当前图片的局部 Final Prompt。

【单会话、多图顺序推进】
这是同一篇文章的一个完整视觉生产会话。你必须在本会话内依次完成以下三张图，不要要求我为每张图另开会话，也不要把三张图合成一张：
1. Image 02 — four-step-map
2. Image 03 — workflow-before-after
3. Image 04 — measurement-evidence-map

任务队列只用于安排顺序，不是图片内容。任何时刻只有一张图处于 Active。每张图都必须单独回显任务摘要和本次实际提交的完整 Prompt，单独调用 image_gen，单独验收。当前图通过单图门、资产门后，更新 Packet 状态并明确关闭，再激活下一张。前一张图片只允许作为后续图片的风格参考，不得复制其主体、布局或逻辑。

【每张图的执行门】
- 先读取当前图块，不要一次性把三个图块都作为图像生成上下文。
- 回显当前图片的阅读任务、唯一视觉命题和本次实际提交的完整 Prompt。
- 检查实际 Prompt 与 Packet Final Prompt 一致，只对应当前这一张图，没有混入其他图、文章其他章节或总结海报要求。
- 然后只生成这一张独立图片。普通修订最多再做一次定向编辑/重生成。
- 检查中文、节点、箭头、分支、数字、画幅、清晰度和实际阅读尺度；未通过不能入稿。
- 每次失败记录归因：A = Prompt scope 越界；B = 会话上下文污染；C = Prompt 正确但模型执行偏差。
- 同一会话连续两次出现全文海报、多模块总览、网页截图等范围/媒介错误，停止本会话剩余生图，不再继续消耗循环；不要自动新开多个会话，改用精确 SVG、表格或正文文字承载，并说明原因。
- 不要每次都向我请求确认；除非图片内容需要改变文章事实、逻辑或作者立场，否则自行完成单图生产与验收。

【完成后的资产与预览交付】
三张图全部通过单图 QA 后：
1. 将最终图规范化为 VISUAL_GUIDE 允许的 WebP 资产，检查真实像素和文件大小，不用插值放大掩盖低清。
2. 上传至 assets/images/blog/agent-business-value-measurement/，使用四步图、前后流程图、指标图各自的同名 .webp。
3. 更新同一工作稿 drafts/blog/agent-business-value-measurement.md 的三处图片引用与 alt/caption；开篇首图保持原样。
4. 移除已被替换且不再被引用的 SVG 前，先检查所有引用和构建依赖。
5. 从同一工作稿和图源更新 tools/blog/previews/agent-business-value-measurement.html、public-dist 白名单和所需构建产物。
6. 更新并部署同一个 noindex 预览 URL，不创建新预览地址，不正式发布文章。
7. 回读 GitHub 文件和部署状态；区分 commit、Pages deploy、URL 可访问和浏览器视觉验收，不虚报完成。

【现在只激活第一张图】
当前 Active：Image 02 — four-step-map。
它只服务于本文的四步衡量框架，不是全文总览。

唯一视觉命题：从价值目标与主体出发，经过工作系统变化和结果归因，最终判断价值是否兑现与投入是否值得。

必须呈现的局部结构：
- 小标题：“Agent 业务价值的四步衡量框架”
- 四个等权阶段，从左到右：
  01 价值目标与主体｜谁受益、谁付款、谁承担风险？
  02 工作系统变化｜任务、人机分工和交接怎样改变？
  03 结果证据与归因｜相对基线，结果是否改善？
  04 价值兑现与投入决策｜收益是否实现，扩围是否仍值得？
- 底部两条横向辅助带：
  技术诊断：正确性 · 可靠性 · 延迟 · 成本
  硬护栏：授权 · 安全 · 质量 · 合规

视觉与布局要求：
- 独立横向 5:4 信息图，建议最终输出 1280×1024 WebP。
- 四步是唯一主线；底部技术诊断与硬护栏是横跨四步的辅助带，不是第五、第六阶段。
- 每步配一个简洁、语义准确的小符号；四步之间用方向清楚的箭头连接。
- 中文标签与问题必须准确、足够大，四个阶段等权，留白充分。
- 使用暖米白、深海军蓝、陶土橙与支撑蓝，轻 3D 纸雕/编辑图形风格。
- 不要大标题 Banner、长解释、案例、KPI 清单、其他章节内容、网页边框、UI 截图或多栏文章总结海报。

本图唯一 Final Prompt：
生成一张独立的横向 5:4 四阶段衡量框架图，只表达 Agent 业务价值的四步顺序。顶部仅用小标题“Agent 业务价值的四步衡量框架”；主体严格从左到右呈现四个等权阶段，每个阶段包含一条准确标签和一条短问题：01“价值目标与主体”／“谁受益、谁付款、谁承担风险？”；02“工作系统变化”／“任务、人机分工和交接怎样改变？”；03“结果证据与归因”／“相对基线，结果是否改善？”；04“价值兑现与投入决策”／“收益是否实现，扩围是否仍值得？”。四个阶段之间用清楚的左到右箭头连接，每阶段配一个简洁语义图标。底部只放两条横向辅助带：“技术诊断：正确性·可靠性·延迟·成本”和“硬护栏：授权·安全·质量·合规”；两条带横跨四步，不构成新的阶段。采用暖米白背景、深海军蓝文字、克制陶土橙与支撑蓝、轻 3D 纸雕编辑信息图风格；标签清晰、留白充足。不要文章标题海报、其他章节、案例、KPI 模块、网页截图或无关卡片。

现在请先回显本图任务摘要和实际提交 Prompt，然后直接生成第一张图；通过验收后，在同一会话继续第二张、第三张，直至三张图与同一预览页面全部完成。
```

---

## Session queue

### Image 02 — four-step-map

- Status: Closed — prior four-step candidate reopened for asset QA under revised criteria; SVG retained until verified replacement
- Current source asset: assets/images/blog/agent-business-value-measurement/four-step-map.svg
- Intended final asset: assets/images/blog/agent-business-value-measurement/four-step-map.webp
- Insertion position: 开篇导语之后、第一章之前
- Reading task: 让读者先理解本文的四步衡量顺序。
- Single visual proposition: 从价值目标与主体出发，经过工作系统变化和结果归因，最终判断价值是否兑现与投入是否值得。
- Local context: 本文把 Agent 业务价值衡量归纳为四步；这是本文工作框架，不是行业统一标准。
- Exact content:
  - Title: Agent 业务价值的四步衡量框架
  - Step 1: 价值目标与主体｜谁受益、谁付款、谁承担风险？
  - Step 2: 工作系统变化｜任务、人机分工和交接怎样改变？
  - Step 3: 结果证据与归因｜相对基线，结果是否改善？
  - Step 4: 价值兑现与投入决策｜收益是否实现，扩围是否仍值得？
  - Cross-cutting diagnostics: 技术诊断：正确性·可靠性·延迟·成本
  - Cross-cutting guardrails: 硬护栏：授权·安全·质量·合规
- Evidence boundary: 四步是本文归纳的工作框架，不是行业统一标准；不添加成功率、财务数字或其他阶段。
- Composition: 横向 5:4，四步横排、两个底部辅助带；建议 1280×1024。
- Final Prompt:

生成一张独立的横向 5:4 四阶段衡量框架图，只表达 Agent 业务价值的四步顺序。顶部仅用小标题“Agent 业务价值的四步衡量框架”；主体严格从左到右呈现四个等权阶段，每个阶段包含一条准确标签和一条短问题：01“价值目标与主体”／“谁受益、谁付款、谁承担风险？”；02“工作系统变化”／“任务、人机分工和交接怎样改变？”；03“结果证据与归因”／“相对基线，结果是否改善？”；04“价值兑现与投入决策”／“收益是否实现，扩围是否仍值得？”。四个阶段之间用清楚的左到右箭头连接，每阶段配一个简洁语义图标。底部只放两条横向辅助带：“技术诊断：正确性·可靠性·延迟·成本”和“硬护栏：授权·安全·质量·合规”；两条带横跨四步，不构成新的阶段。采用暖米白背景、深海军蓝文字、克制陶土橙与支撑蓝、轻 3D 纸雕编辑信息图风格；标签清晰、留白充足。不要文章标题海报、其他章节、案例、KPI 模块、网页截图或无关卡片。

- Attempt log: 2026-11-29 — 初始生成 1/2；独立四步构图、两辅助带，未发现跨章节范围错误。实测源文件 PNG 1402×1122，1,702,043 bytes，低于 Visual Guide 原始宽度至少 1600 px 门槛；拒绝入稿，C（模型输出规格偏差）。内置入口未提供可核验的实际内部 Prompt，已逐字回显 Packet 指定 Final Prompt，不宣称上下文技术隔离。下一次仅针对原生分辨率定向重生成，不插值放大。
- Revision Prompt (attempt 2): 仅重生成当前四步框架图，保持上一张的四个等权阶段、全部原有中文标签、三枚向右箭头、两条横向辅助带以及暖米白和海军蓝纸雕风格不变。唯一修改目标：原生输出横向至少 1600 像素，优先 2048×1638 的 5:4 清晰画幅，不做后期插值放大，不添加任何新文字或模块。
- Attempt 2 result: 2026-11-29 — 定向重生成仍为 PNG 1402×1122（1,794,943 bytes）；C（原生输出规格偏差），未出现全文/媒介范围错误。两次调用预算用尽，拒绝两个候选，不放大、不入稿。现有 four-step-map.svg（blob c04b4ca1430fd0ebac0593294e01dee52c0a5f2b）逐项核对四步标签、三个向下连接及两条辅助带，保留可编辑、准确的纵向回退，未声称新增 WebP 或页面视觉验收通过。
- Final decision: Historical resolution rejection superseded by author feedback and Visual Guide 2.7; first candidate normalized locally to 1280×960 WebP, 137668 bytes, quality 92; not uploaded. Existing SVG retained.

---

### Image 03 — workflow-before-after

- Status: Closed — visual candidate selected; repository asset pending
- Current source asset: assets/images/blog/agent-business-value-measurement/workflow-before-after.svg
- Intended final asset: assets/images/blog/agent-business-value-measurement/workflow-before-after.webp
- Insertion position: 第二章“Agent 实际改变了哪段业务工作？”中
- Reading task: 说明 Agent 进入后，任务分工、授权判断和交付路径如何变化。
- Single visual proposition: Agent 承担授权范围内的执行，人工保留例外判断与风险把关，最终汇入状态核验与交付。
- Exact nodes and relations:
  - 上方车道标题：“引入前：人工主导”
  - 请求进入 → 人工分流 → 判断与操作 → 复核与跟进
  - 下方车道标题：“引入后：Agent 与人协作”
  - 请求进入 → Agent 处理 → 决策节点（两行）：“在授权范围？”／“风险可接受？”
  - 只有两个条件均为“是”才进入“工具执行”
  - 任一条件为“否”则进入“人工判断或暂停”
  - 两条分支最终汇入“状态核验与交付”
- Evidence boundary: 通用示意，不代表某家企业实测流程；不得暗示人工岗位消失或完全自动化。
- Composition: 独立横向 5:4 上下两车道流程图，唯一一个判断节点、两个分支、一个汇合终点；建议 1280×1024。
- Final Prompt:

生成一张独立的横向 5:4 上下双车道业务流程对照图，只解释 Agent 介入前后工作方式的变化。上方车道标题“引入前：人工主导”，按顺序连接“请求进入”→“人工分流”→“判断与操作”→“复核与跟进”。下方车道标题“引入后：Agent 与人协作”，连接“请求进入”→“Agent 处理”→一个菱形判断节点，节点两行文字为“在授权范围？”和“风险可接受？”。只有两个条件均为“是”时走向“工具执行”；任一条件为“否”时走向“人工判断或暂停”；两条分支最后汇合到“状态核验与交付”。所有箭头方向、是/否标签和汇合路径必须准确；不能暗示人工消失。使用暖米白、深海军蓝、陶土橙与支撑蓝的清晰轻 3D 编辑图形风格，文字足够大，留白充分。只呈现这两条流程和一个判断节点，不加其他章节、性能数字、网页截图或文章总结模块。

- Attempt log: 2026-11-29 — 首次调用输出仍为已关闭的 Image 02 四步框架，而非当前上下双车道；B（会话上下文污染，依据可见输出与指定局部 Prompt 的差异；实际内部 Prompt 不可独立核验）。实测 1402×1122 PNG，1,953,012 bytes。范围错误连续计数 1；拒绝候选。仅一次定向重生成。
- Revision Prompt (attempt 2): 重新生成且只生成本轮 Agent 介入前后工作流对照图，忽略上一张四步框架的主体和构图，仅继承暖米白、深海军蓝、陶土橙、支撑蓝与轻 3D 纸雕材质。上方车道“引入前：人工主导”：请求进入→人工分流→判断与操作→复核与跟进。下方车道“引入后：Agent 与人协作”：请求进入→Agent 处理→唯一一个菱形判断节点（在授权范围？风险可接受？）；两项均是→工具执行，任一否→人工判断或暂停；两条路径汇入状态核验与交付。横向 5:4 独立图，原生宽度至少 1600 px，全部文字和箭头准确。不要四步框架、技术诊断带、硬护栏带、指标图或全文总览。
- Attempt 2 result: 2026-11-29 — 再次误生成已关闭的四步框架；连续两次范围错误，B（可见输出与当前任务不符，内部提示词不可核验）；拒绝。
- Author intervention: 作者明确放宽原始像素门并要求重新处理四个现有图位，准许新一轮有界尝试；不将历史错误候选当成合格流程图。
- New-round scoped prompt (4:3): 独立横向 4:3 编辑流程插图：Agent 介入前后工作流对照。上下两条车道。上方「引入前：人工主导」：请求进入 → 人工分流 → 判断与操作 → 复核与跟进。下方「引入后：Agent 与人协作」：请求进入 → Agent 处理 → 菱形判断「在授权范围？」「风险可接受？」；两项均是 → 工具执行；任一否 → 人工判断或暂停；两路汇入「状态核验与交付」。中文清楚、路径完整。暖米白底、海军蓝文字、陶土橙和支撑蓝、轻纸雕质感。只画这两条车道及其节点。
- New-round result: 2026-11-29 — 1448×1086 PNG (1590558 bytes), visual content matches upper/lower lanes, decision with AND/OR branches and shared verification end; labels correct. Minor robot pictogram/style deviation does not prevent reading. Candidate selected under revised quality rules; WebP normalization, repository and page QA pending.
- Final decision: Visually usable candidate; normalized locally to 1280×960 WebP, 116220 bytes, quality 92; not uploaded. Independent SVG fallback now has explicit AND/OR branches; generation closed.

---

### Image 04 — measurement-evidence-map

- Status: Closed — deterministic SVG fallback; generated candidate rejected
- Current source asset: assets/images/blog/agent-business-value-measurement/measurement-evidence-map.svg
- Intended final asset: assets/images/blog/agent-business-value-measurement/measurement-evidence-map.webp
- Insertion position: 第三章“怎样证明业务结果确实因 Agent 而改变？”开头
- Reading task: 区分业务结果、流程机制和 Agent 诊断三类指标的职责。
- Single visual proposition: 三类指标分别回答不同问题；归因条件和硬护栏横跨整个衡量过程。
- Exact content:
  - Title: 指标有不同职责，不能互相替代
  - Subtitle: 分别观察经营结果、流程变化与 Agent 自身表现
  - Parallel diagnostic lens 1: 业务结果指标｜成本·合格吞吐·收入｜客户结果·风险
  - Parallel diagnostic lens 2: 流程机制指标｜覆盖·分流·周期·交接｜接管·返工·重开
  - Parallel diagnostic lens 3: Agent 诊断指标｜最终状态·完整验收·可靠性｜延迟·工具错误·调用成本
  - Cross-cutting attribution: 归因条件：基线·对照·分母·观察窗口
  - Cross-cutting guardrails: 硬护栏：授权·安全·质量·合规
- Evidence boundary: 三类指标是并列诊断职责，不是因果链、成熟度等级或前后步骤；不添加数值、因果箭头或未定义指标。
- Composition: 独立横向 5:4，三条平行诊断带 + 两条横向辅助带；建议 1280×1024。
- Final Prompt:

生成一张独立的横向 5:4 指标诊断图，只说明三类指标的不同职责。顶部小标题“指标有不同职责，不能互相替代”，副标题“分别观察经营结果、流程变化与 Agent 自身表现”。主体为三条视觉并列、互不构成因果顺序的诊断带：第一条“业务结果指标”，下方短词“成本·合格吞吐·收入｜客户结果·风险”；第二条“流程机制指标”，下方短词“覆盖·分流·周期·交接｜接管·返工·重开”；第三条“Agent 诊断指标”，下方短词“最终状态·完整验收·可靠性｜延迟·工具错误·调用成本”。三条诊断带只作并列观察视角，使用相同层级和视觉权重，不画连接箭头、不表达成熟度或单向因果。底部设置两条横向辅助带：“归因条件：基线·对照·分母·观察窗口”和“硬护栏：授权·安全·质量·合规”，明确它们横跨三类指标。采用暖米白背景、深海军蓝文字、克制陶土橙与支撑蓝、轻 3D 纸雕编辑图形风格；文字大而清楚，留白充足。不要数据数值、额外章节、网页截图或全文总结海报。

- New-round scoped prompt (4:3): 独立横向 4:3 编辑信息图。标题「指标有不同职责，不能互相替代」，副标题「分别观察经营结果、流程变化与 Agent 自身表现」。三条等权平行横带，不用箭头：业务结果指标：成本·合格吞吐·收入·客户结果·风险；流程机制指标：覆盖·分流·周期·交接·接管·返工·重开；Agent 诊断指标：最终状态·完整验收·可靠性·延迟·工具错误·调用成本。底部两条跨域辅助带：归因条件：基线·对照·分母·观察窗口；硬护栏：授权·安全·质量·合规。暖米白、海军蓝、陶土橙与支撑蓝，轻纸雕质感，文字清楚。三类指标是并列观察视角。
- Attempt log: 新一轮首次输出三图组合，B（可见输出跨任务），拒绝，不裁切冒充独立资产。
- Targeted retry prompt: 单张 4:3 指标诊断图，标题「指标有不同职责，不能互相替代」。三条等宽横带纵向排列：业务结果指标（成本、合格吞吐、收入、客户结果、风险）；流程机制指标（覆盖、分流、周期、交接、接管、返工、重开）；Agent 诊断指标（最终状态、完整验收、可靠性、延迟、工具错误、调用成本）。底部两条横带：归因条件（基线、对照、分母、观察窗口）；硬护栏（授权、安全、质量、合规）。不画任何连接箭头。暖米白背景，海军蓝与陶土橙纸雕风格，文字大而清晰。整个画面仅此一张指标诊断图。
- Final decision: New-round second output again combined three diagrams; B scope contamination. Stop further calls. Retain independent SVG fallback (three equal-weight bands, no arrows).

## Asset and preview rules

- Existing hero: keep `opening-work-system.webp` unchanged.
- Final WebP target paths: `four-step-map.webp`, `workflow-before-after.webp`, `measurement-evidence-map.webp`.
- The current draft still references the three SVG source files. Do not change Markdown paths until each corresponding WebP has passed the image review gate and has been uploaded.
- The current noindex preview is a previous version. After all three replacements pass, regenerate and update the same preview URL; do not create a second preview file or formally publish the article.


### Latest author request — four existing slots (2026-11-29)

- Opening slot: existing opening-work-system.webp retained because generation stopped before opening retry. Future independent brief: 单张横向 16:9 无文字编辑插图；连续纸质业务请求经过工作台、工具执行与人工核验，最终成为可交付结果；暖米白背景、海军蓝与少量陶土橙，轻纸雕立体感，单一场景而非流程总览。此提示词仅保存，未调用。
- Four-step and workflow generated candidates are locally normalized but not committed: current connector accepts base64 content, while generated files are available as opaque references or local bytes; no verified transfer path established. Do not replace references before binary upload is verified.
- Metric generation failed twice by combining multiple diagrams; stop condition enforced. Existing opening and four-step assets retained; workflow and metric SVG semantics and accessibility captions revised in the same draft/preview. Full four-image generated replacement not completed.
- Quality change: Visual Guide 2.7, Image Review Checklist 1.5, Workflow 2.3; 1600px source width is a recommendation only. Page deployment and actual browser visual QA require separate verification.

</details>
