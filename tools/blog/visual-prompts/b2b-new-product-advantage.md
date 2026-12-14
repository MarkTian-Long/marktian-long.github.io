# B 端软件做新产品，如何判断自己的胜算？

## 正式图组 · 2026-12-14

- [正式文章](https://marktian-long.github.io/tools/blog/posts/b2b-new-product-advantage.html) · [唯一正式源稿](../../../docs/blog/b2b-new-product-advantage.md) · [发布提交](https://github.com/MarkTian-Long/marktian-long.github.io/commit/0aaa5b542f552afec4cbf1c5ec62e63d7f8fbec2)。确认稿 `ef8014880b7d93c3d09825a32ec39fd14e0f9bfc`，仅收窄推荐关系，图文及图片字节通过同稿检查。
- [线上浏览器核验](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49315319717)：桌面 1280、手机 390，明暗主题。核对 3 张文内图及 1 张回顾图的公开内容与展示，核对图片尺寸和文内图替代文本，检查回顾图缩放、关闭和首图加载失败的替代文本。

### 制作依据 · 2026-12-13

- 当时工作稿 [drafts/blog/b2b-new-product-advantage.md](https://github.com/MarkTian-Long/marktian-long.github.io/blob/8635af9e3981004cd485f85449eb5f5690e4e58a/drafts/blog/b2b-new-product-advantage.md)，生图依据 `8635af9e3981004cd485f85449eb5f5690e4e58a`，源 blob `afb6da42233d486ecf76baea75120c39a56cd696`。本轮仅调整插图、位置、alt、图注及 review_map。回填后 Markdown blob `63e556a13c8d32c5c11b0f5ac990b410f08827d2`。
- [原预览入口，现跳转正式页](https://marktian-long.github.io/tools/blog/previews/b2b-new-product-advantage.html) · 资产目录 `assets/images/blog/b2b-new-product-advantage/`。仅此节下的一组资产生效。旧图与制作细节见[上一提交的记录](https://github.com/MarkTian-Long/marktian-long.github.io/blob/8635af9e3981004cd485f85449eb5f5690e4e58a/tools/blog/visual-prompts/b2b-new-product-advantage.md)。
- 以[企业 Agent 工作组织](https://marktian-long.github.io/tools/blog/posts/multi-agent-work-organization.html)同职能图片为风格参考，使用其等比缩小图。每张单独调用内置图像模型一次，独立上下文，不携带父对话；主会话回显并统一审核。仅回顾图附本篇全文。评分顺序为任务、层级、构图、表现、系列、尺度，各 1–3 分。下列为编辑插图，依据为对应段落和图意，不作为原始证据。

### 单看回顾图能否复述全文

第一章先问为何现有方案仍留有缺口。第二章再查公司的技术与关系能否迁移到该任务。第三章以同样材料和标准比较实际结果。第四章追问首单谁付费，下一单能否复用。结语把四步落在 AI 质检上，已知的多模态能力不能越过后续验证，投入跟着证据最弱处走。

### review · cognitive-recall

- Brief：从质检一期复原四道递进判断和投入次序。风格参考 knowledge-review.webp（multi-agent-work-organization，仅取视觉语言）。
- Final Prompt

> 单张横版 4:3 中文认知回顾图。沿用参考图的暖纸、藏蓝、橙色、人物和排版，全部换题。标题「B 端新产品，胜算从哪里来？」核心判断「把自身积累变成客户愿买、企业能重复交付的改善」。左侧画团队核对营销报告，沿一条清晰向下的箭头链展开「找缺口｜现有方案为何没解决？」→「看积累｜技术和客户关系能迁移吗？」→「验差异｜同一批材料，谁的漏检和成本更低？」→「看成交与复用｜谁付费？第二家还要重做吗？」右栏「AI 质检，下一步投哪里？」写「一期已支持多模态」「缺口未明，先查客户流程」「效果未知，做同口径对照」「采购受阻，找预算和责任人」「定制过重，先降交付成本」。底栏「先补证据最弱的一环」。大字准确，不加其他字。以下全文只供理解。

附[同稿全文](https://github.com/MarkTian-Long/marktian-long.github.io/blob/8635af9e3981004cd485f85449eb5f5690e4e58a/drafts/blog/b2b-new-product-advantage.md#L11-L201)，从标题至文末。

- 原图判断与验收：页头。撤下工台隐喻，四个问题逐级相连。额外的“营销报告”“核心判断”“记住”是物件和导读标签，逐字核对后保留。
- alt：B 端新产品的判断顺序是先查客户缺口，再看积累能否迁移，用同一批材料验收差异，最后检查谁付费、下一家能否复用。右栏用 AI 质检说明各步缺证据时该做什么。
- caption：AI 质检一期已能处理多模态材料。客户缺口、同等质量下的成本、采购与复用仍待验证。哪一环证据最弱，就先把投入用在那里。
- 原始尺寸 1448×1086，cognitive-recall.webp 1280x960 webp 149802 bytes quality=82，SHA-256 `f6d03492e539658cc07db376de1167fc98f0556fd1cc6e8a0a5edfd249869993`，六项 3/3/3/2/3/2。

### inline · purchase-boundary

- Brief：开篇，质检产品应当补在哪一步。风格参考 opening-work-organization.webp（multi-agent-work-organization，仅取视觉语言）。
- Final Prompt

> 横版 16:9 无字开篇插画，沿用参考图的暖象牙色层叠纸雕、藏蓝与陶土橙。企业质检员一手拿放大镜核对同一份摊开的营销报告里的一段印刷纹理与橙色柱形图，另一侧产品经理指向电脑上高亮的对应证据，两人认真讨论。前景报告是视觉中心，不出现可读文字、数字、标志。

- 原图判断与验收：首图。采购方案对照离导语中的营销材料质检较远，换成两人核对同一报告。屏幕内容只示意证据位置。
- alt：质检员用放大镜检查报告，产品经理指向屏幕上与原稿对应的两处材料。
- caption：假设场景。一份营销报告送审时，哪些地方还要人来回翻查？先找出这一步，再判断客户愿意为什么改善付费。
- 原始尺寸 1672×941，purchase-boundary.webp 1280x720 webp 178146 bytes quality=82，SHA-256 `aa447a70ab350ca4eaf7f4f1cd1fd57bf9e2c5e8e2bf871e72eaf443f1e08bbf`，六项 3/3/3/3/3/3。

### inline · buyer-access

- Brief：第二节，已有客户与新买家。风格参考 role-capability-map.webp（multi-agent-work-organization，仅取视觉语言）。
- Final Prompt

> 横版 16:9 中文纸雕关系图，沿用参考图暖纸和蓝橙配色，全部换题。顶层一座楼「同一家药企」，向下分到两个不同人物。左蓝「商业部门」「已采购 CRM」，右橙「研发部门」「谁决策？谁出预算？谁授权数据？」两边没有横向箭头。下方醒目结论「认识老客户，不等于拿到新授权」。只写指定文字，字大清楚。

- 原图判断与验收：第二章。旧钥匙隐喻无法交代谁决策、谁付钱。两部门同属一家药企，不画跨部门授权。
- alt：同一家药企的商业部门已采购 CRM，研发部门的决策人、预算和数据授权仍要分别确认。
- caption：以药企为例。已有的商业部门客户关系能帮忙牵线，研发部门的采购权和数据使用权还得另行确认。
- 原始尺寸 1672×941，buyer-access.webp 1280x720 webp 81048 bytes quality=82，SHA-256 `4ab1f3ef4a2e81cb792ab50dde4bf2ef696c942c300653dcad78bdfc19d88bdf`，六项 3/2/2/2/3/2。

### inline · evidence-pair

- Brief：第三节，同一报告的两处数字怎样判定。风格参考 opportunity-handoff.webp（multi-agent-work-organization，仅取视觉语言）。
- Final Prompt

> 横版 4:3 暖纸浮雕中文示意图，沿用参考图清楚的蓝橙分支，全部换题。顶端「假设报告」左文稿「正文 30%」右图表「图中 18%」，两箭头汇入「对象、期间、单位、分母一致吗？」向下分叉，左橙「口径不明」→「待核实，先补证据」，右蓝「口径一致」→「程序比对，附原文和图表供人复核」。底部「数字不同，不能直接判错」。只写指定文字，大字清楚。

- 原图判断与验收：第三章。旧图只见数字。新图保留假设数值，补足口径核对及两种处置。口径明确不同时不直接比较。
- alt：假设报告中正文写 30%，图表写 18%。先核对对象、期间、单位和分母，口径不明就补证据，一致时再比对并交人复核。
- caption：两处数字可能各自成立。口径不明时先标为待核实，能比较时才把差异和原始证据一起交给复核人。
- 原始尺寸 1448×1086，evidence-pair.webp 1280x960 webp 105186 bytes quality=82，SHA-256 `2641b3111cc48f00a1c210c44c49a17cb42d9844e864d8f3ebdafa557d23669a`，六项 3/3/3/3/3/2。

### 预览核验

[隔离候选检查](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49097743881/job/151028541019)通过。预览 SHA-256 `205635ab96622f555d9fc4fb946fbd6358db76a19d02b42b3971bbc9b658bc1b`。桌面、手机各浅深两色，已查图像尺寸、替代文字、资源摘要、目录和 12 条参考链接，以及回顾图按需加载、原图地址、缩放、恢复适屏、Esc 和焦点返回。手机浅色及桌面深色截屏复核，主干可辨，小字宜放大。正式发布未授权。

**同址线上回归** · [Pages 部署](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49098024245)对应 `006858403447314ddc6213330f0714dc8e201509`。[线上浏览器检查](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49098248496/job/151030151323)通过。1280×900、390×844 各浅深两色核对 HTML、全部图片解码和尺寸、目录、参考资料、回顾图按需加载与交互、正式索引隔离。新图逐一比对线上 SHA-256。另复看手机浅色与桌面深色正文和回顾图截图，构图与候选一致。适屏看推理主干，次级文字可放大。深色正文图注沿用站点默认样式，反差较低。
