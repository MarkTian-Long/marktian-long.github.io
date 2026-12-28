# Blog 标签巡检与历史问题台账

<!-- taxonomy-review: last=2026-12-21 next=2026-12-28 monthly-next=2027-01-04 timezone=Asia/Shanghai -->

本文件是分类与标签维护的**单一运行入口和问题台账**，供 ChatGPT、Claude 和 Codex 使用。周期检查由 ChatGPT「个人网站综合维护」的[标签模块](../../docs/agent-context/maintenance.md#综合维护)执行。沿用原有 TAX 编号与检查基线，不增设调度或全站内容事实审计。

## 真源与职责

- [taxonomy](data/blog-taxonomy.json)：字段职责、合法值、词义、边界和数量要求的唯一真源。
- [SOP](governance/blog-sop.md) 的 Taxonomy change：新增、改名、定义调整、保留或退役的决策流程。
- [Checklist](governance/blog-review-checklist.md) 第六类：正文与标注、误标与漏标的终审。
- [发布指南](WRITING_GUIDE.md)：严格 frontmatter、运行索引和历史源稿例外。
- [前次治理复核](../../docs/plans/2026-10-15-blog-taxonomy-review.md)：2026-10-15 首次清理、缺口补齐与逐篇依据的历史记录；后续未结事项及复发记录统一回到本台账。

这里只维护检查节奏、操作步骤、提醒去重、问题状态和实际证据。不得把旧台账的标签结论置于当前正文与最新词典之上，也不得为维护旧标签而改写历史文章。

## 检查节奏

**每周一进行轻量巡检**：先读取本文件最新版本及上次成功检查的 ref，再读取完整当前词典和运行索引。核查新增、修改文章及未结事项；没有内容变化时不重复声称重新审过全部正文。第一轮失败必须记录覆盖缺口，不得用缓存结果冒充本次成功。

**每月第一次周检增加语义复核**：查看高占比、与栏目高度重合、反复误标、空值、未启用词及过期处理事项；先看完整 metadata，再精读真正相关的新旧文章、边界例和反例。不要每月强行重贴所有文章，也不按数量配额削减标签。

**事件触发**：词义/数量/状态变更时按 SOP 做全量 metadata 初筛与相关正文复核；读者指出错误、同一问题复发或源稿/索引不一致时立即进入当前问题，不等下次定时。

日期按北京时间核算。每次读取当前词典和台账，按实际任务设置运行。周检和语义月检分别验收，只有对应检查完成且台账写入核验成功才推进相应日期。若 `monthly-next` 已到或本月首检漏跑，下一次周检补查未完成部分。工程模块可复用同版检查证据，标签巡检不能重置全站月度完成日期。

## 每次执行

1. **确认输入**。记录实际执行时间、文章总数、默认分支 ref、taxonomy 语义版本、metadata SHA、发布产物和最新 CI 结论。对照上次成功基线，检查新增及修改稿、源稿与索引差异、分类、话题和标签的合法性、重复标签、标签数为 0 或 4、空话题、候选及退役词。列明未覆盖部分。
2. **跑只读检查**：在仓库根目录运行下面命令。健康脚本只统计和报信号，不写入文章、标签或台账；源码不完整时可以依据真实读取的完整数据做等价统计，但必须注明哪些原脚本未执行。
3. **检查语义而非仅数量**：单看高占比不能判错；对有实质变化和边界问题的条目读取当前线上正式页，无法加载时用最新成功部署产物/仓库发布 HTML，再看 Markdown。检查同标签是否共享有意义的主问题、有没有漏标，以及第二/第三个标签是否提供独立区分。
4. **回看已解决问题**：将当前证据与本台账旧判断比较。相同问题复用原 ID；新反证或范围变化时重开，保留原修复和这次变化原因，不能反复生成同名新问题。
5. **处置与验证**：确定性同步修复也要先确认真源；语义调整须有正文依据，并按授权边界操作。写入后回读 SHA、执行现有一致性检查，再核对对应提交的完整 CI/部署。只运行统计不能关闭源稿、语义或发布问题。
6. **原位回写**：更新本文件最近检查与相关问题卡。只保留当前状态和有意义的变更历史，不新建内容相同的周报/月报；失败或无变化时不要伪造新完成项。

```bash
node tools/blog/check-taxonomy-health.js --json
node tools/blog/check-blog-taxonomy.js
node --test scripts/taxonomy-health.test.js
```

词典发生语义变化时，再运行 `audit-taxonomy-impact.js`，参数使用实际变更前 Git ref，按 [发布指南](WRITING_GUIDE.md) 的命令契约执行。需要写入发布内容时继续执行完整仓库校验及构建；健康脚本不能替代这些步骤。

### 健康脚本能证明与不能证明的内容

`check-taxonomy-health.js` 复用现有词表校验，输出字段错误、标签总量、空话题、退役词误用、未使用有效词、全库及栏目内集中度。数值筛查阈值以脚本的 `REVIEW_THRESHOLDS` 为单一实现来源，仅用于选择复核对象，不是语义正确性的标准，不用于自动删除标签或自动退役词。

脚本返回 `complete-metadata-only` 只证明已检查完整元数据；正文语义、严格 frontmatter 一致性、推荐质量和线上部署仍须分别检查。错误记录不计入有效样本分母且标明覆盖不完整。`reviewSignals` 没有信号，不等于文章绝无误标/漏标。

## 提醒与授权

仅提醒首次发现、证据/范围/状态变化、到期仍未解决的事项，以及检查或回写阻塞。已接受且没有变化的集中度不每周报警；未结问题没有新增证据时最多每 14 天提醒一次。首次发现、最后核验、最后通知、计划复核日期分别记录。

信号 fingerprint 用于同一规则/标签/文章集合去重；同时检查 ref 差异和信号 details，避免成员不变而分母、词义、正文或规则已变时漏报。复发沿用原问题 ID，并保留旧 fingerprint。没有实际发送通知，不更新最后通知日期。

定时任务可以读取仓库、运行检查、原位维护本文件并提出建议。对证据充分、无语义歧义且已明确授权的低风险机械问题，按仓库分支、PR 和人工审批规则完成最小修复及验证，优先复用已有 PR。不得仅凭统计信号自动改词典、文章标注、关系或正文。词义、分类取舍、词条合并或退役、正文与作者偏好交给用户决定，不得援引技术整改权限合并此类 PR。标签模块无权自行修改脚本、UI 或 CI/CD。

通过综合维护统一汇报，保留本节去重标准。读取、测试、写入受阻时列明影响和未完成项。切换任务不重发 TAX-008 首轮验收消息，无送达证据不关闭该项。

## 状态与关闭条件

状态使用 `open`（新发现）、`reviewing`（正在核验）、`pending_decision`（等待实质决策）、`resolved`（已落实修复、待最终验收）、`closed`（已核验关闭）、`accepted`（有依据保留现状）。`accepted` 必须附重开条件，不是永久免检。

每条问题至少保留：ID、首次发现/最后核验日期、对象与证据、当前判断、已做操作、验收依据、下一步或重开条件。需要延期才填写目标日期；没有人实际承诺的日期只称计划，不冒充业务承诺。修复必须能说明改了什么，以及原问题如何不再成立；合并提交或统计变少本身不算关闭依据。

## 修复进行中（非周期巡检）

- **2026-12-07 手工修复推进（PR 创建时间 09:18:59 +08:00）**：以 main@`dec64b13139bf3e8375fc809d571e39a985ae1a0` 为输入，当前 taxonomy blob `915df20eb258ae808853ba3cde2c51e2fa62e837`、完整索引 58 篇／blob `050a910ae7c2067b8879873dce818f40d94d1948`。已创建[草稿 PR #16](https://github.com/MarkTian-Long/marktian-long.github.io/pull/16)，隔离分支 `fix/tax-009-011-label-repair-20261207`：提议 revision 7 的窄义「价值捕获」topic，给 `ai-innovation-value-capture` 补 topic 并移除同名 concept，严格 Markdown 与运行索引同步；给 `openclaw-brand-creation` 在产品设计之外增 Agent topic，保留竞争判断。改动仅在 PR 分支，**尚未合并、未部署、不能记为已修复**。已完整读取58条 metadata，分支上执行独立只读等价核查（分类/标签合法性、去重、数量0或4、concept 精确重复），定向复核相应发布 HTML 与价值捕获 Markdown；原始 `check-taxonomy-health.js`、`check-blog-taxonomy.js`、`taxonomy-health.test.js`、`audit-taxonomy-impact.js` 未在本地运行（github.com DNS 无法解析，缺完整克隆），历史推荐回放和正式线上页仍待复核；[草稿 PR CI run 47728226497](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/47728226497) 已完成且 Repository checks、Public build/smoke 均成功（Node tests 477/477、check-blog-taxonomy.js：58 篇索引和 51 份 Markdown 源稿）。这是 GitHub runner 实测，不等于本轮本地运行原始健康脚本或历史影响审查脚本。TAX-009 既有集中度 accepted 判断不变，新增漏标修复待合并后验收；TAX-011 保持 pending_decision，作者仍须确认定义及 Agent 交易/市场格局候选的取舍。TAX-008 不变。不调整定时巡检 last/next 日期，不另建任务。

## 最近检查

- **2026-12-28 周检（部分验收，日期不推进）**：固定 [main@bef64a6](https://github.com/MarkTian-Long/marktian-long.github.io/commit/bef64a6a3a922d649e8f0e061f4a76c8e247a328)；词典 revision 7 / blob `b4dc91c3b4b0e528980fa592920e61089ded895e`，完整正式索引61篇 / blob `8af4adc1389adaa9df1bbd419b279503ed001c02`，两者与12-21工程输入及索引与最新部署一致。独立读取完整 JSON，核对分类和 active 标签/话题、每字段数量、重复、concepts 泛词及重名，覆盖61条，未见上述错误；前台标签数1/2/3分别4/33/24，0或4均0；Agent 19、AI系统设计5、空话题3（价值捕获、AI加速、B端新品），无新增数量信号。原健康脚本、源稿校验和专项测试因本地无法克隆未实际执行，不冒充等价完整验收。12-23 SpaceX 正文/HTML 修正区分年化合同与确认收入，差异未改变算力基础设施估值主问题，索引不变；另有两份未发布预览更新，不计正式文章。未重新逐篇审全站正文。最新实际全量 [CI 51984236987](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/51984236987) 543/543（61 metadata/54 Markdown）；最新 [部署52050792752](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/52050792752) 定向215/215、263文件构建及部署成功；固定输入 [52202333393](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/52202333393) 仅分类，验证与部署跳过。公网直接读取失败，未独立核对线上正式页面。TAX-011 同题草稿 [PR #16](https://github.com/MarkTian-Long/marktian-long.github.io/pull/16) 仍未合并、当前不可合并，旧 CI 仅覆盖旧头 `effa873d38d0f1f2db60b55ccbf6cd049c1b2a45`，仍需作者确认、基于最新 revision 复审；TAX-013 留待1月4日既定语义复核。无新词、文章、关系或标注变更。未重发 TAX-008 首轮通知，未预记送达。保留原 last/next/monthly-next；候选台账回写及完整检查尚待验收。

- **2026-12-21 作者发起的 Agent 细分（独立于周检）**。以 [main@f293980b](https://github.com/MarkTian-Long/marktian-long.github.io/commit/f293980b7e74b491634786d2052cc1273a4296e4) 为变更前基线，词典 revision 6（`915df20eb258ae808853ba3cde2c51e2fa62e837`），正式索引 `24295381b03a951f7c24f64a0582858b06b73187`。新增话题见 TAX-012，Agent 边界见 TAX-009。本次不移动定期游标。
- [隔离检查](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/50700808809)执行 `check-blog-taxonomy.js`（61 条索引，54 份 Markdown），`check-taxonomy-health.js --json`（61/61 有效），`taxonomy-health.test.js` 和 `audit-taxonomy-impact.js --base-ref f293980b7e74b491634786d2052cc1273a4296e4 --json`。新增 topic 一项，初筛 61 篇，脚本改写 0 篇。按题目、摘要、栏目、标注和 concepts 选相关对象，依据同一提交发布 HTML 核对 21 篇 Agent 和相邻候选，未将初筛写成 61 篇全文重审。首次隔离测试发现 llms.txt 的前十话题已改变，调用仓库 buildLlmsIndex 同步，复跑 485 项测试和公开构建通过。前台 1/2/3 项分别 4/33/24 篇。三个空话题与技术判断集中度仍按各自卡片处理。

- **2026-12-21 周检（北京时间 07:57:17 启动；执行端时钟 08:02:48 +08:00）**：本次固定默认分支 main [`3c39041034dbb0e4c8a52ffac16abe41426b3227`](https://github.com/MarkTian-Long/marktian-long.github.io/commit/3c39041034dbb0e4c8a52ffac16abe41426b3227)，taxonomy semantic revision 6／blob `915df20eb258ae808853ba3cde2c51e2fa62e837`，完整正式索引 **61 篇**／blob `24295381b03a951f7c24f64a0582858b06b73187`。与12-14成功输入 `25667670fb8bc952de474a36bc82a91d384c159a` 比较 ahead 52／behind 0、128 路径；3 篇新增（ai-acceleration-outlook、b2b-new-product-advantage、gpt-6-3-astra），无删除，18条旧记录只改 visuals，分类/标签/话题/概念/分享句/关系均未变。前两篇已在12-18作者专项记录出现，不重复当成新发现；较12-18正式60篇再增 Astra 一篇。词典不变，无词义迁移。
- **全量等价检查**：读取当前 health、blog-taxonomy、check-blog-taxonomy、markdown-source 校验源码及完整新旧索引/当前词典，以独立只读程序核验61/61的合法分类、active词、数组基数与去重、跨字段精确重复与通用concept、分享句、slug/URL唯一性及格式、日期格式与降序、关系类型/目标/重复及双向邻域，错误0。技术26／产品16／行业9／商业8／实践2；密度1项5、2项36、3项20、0/4均0；空tags 8，空topics 3；未使用active词0、候选/退役词在用0，显式关系37、最大双向邻域4。按当前阈值复现五个健康信号（3个 topic-gap、技术判断16/26=61.5%、Agent21/61=34.4%）；产品设计9/16=56.3%不达栏目阈值。21份新增/修改的正式 Markdown 均核对严格 frontmatter 六语义字段、标题/摘要和分享句正文，21/21 一致；18份既有稿剥离 frontmatter 后与12-14正文完全一致，5份新增严格 frontmatter 属既有索引同步（非本轮修改）。18条旧索引变化仅视觉字段；未重新逐一比对所有历史HTML/图片或54份源稿。
- **增量语义及问题复核**：5个正式线上目标页（Astra、AI加速、B端新品、价值捕获、OpenClaw）读取失败，回退同 ref 成功部署对应的仓库发布HTML。Astra（HTML blob `d7d317984c97793b32ebe256350cda649cd1433f`）以音视频理解、三维编辑、持续推理和实物执行能力证据及边界为主，技术／技术判断／模型能力有据，工具与控制器的分工是重要边界例但主问题为模型能力变化，不自动增 Agent 或尚未启用的 AI系统设计；TAX-004未见具体复发。AI加速（`8ade08e4cbfdd9365d2bb20ae55bd2b968ca3d99`）第四、五节分析稀缺性、客户剩余、替代速度、回收窗口及持续净回报，属TAX-011窄义价值捕获的新增强正例候选，非科研自动化或Agent为主的文章；行业／市场格局／决策框架有据。B端新品（`fd7aa689ce95c508d90e125bba3fbb320e9dc187`）以一般软件新产品的机会、积累迁移、差异、采购与跨客户复用为主，商业／决策框架有据，AI质检仅为应用例；空topic是12-18已识别、此前未独立卡片化的不同对象缺口，记TAX-013，不以企业AI、产品设计或价值捕获兜底。旧价值捕获与OpenClaw核心证据仍成立；PR #16仍open/draft且未合并、无review批准，不另开PR。TAX-009集中度accepted不变，TAX-011范围实质增加，TAX-012待作者决策，TAX-008无送达证据保持reviewing且不重复首轮验收。其他既有问题无可证实复发，未见新增明确到期承诺。本周非月初；承接12-18专项审查，不冒称重新精读全部44篇。无符合确定性自动修复授权的故障，本轮不改词典、标注、关系、正文、UI、检查脚本或CI。
- **CI／执行限制**：本输入 [run 50608818069](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/50608818069) completed/success，classify、verify、focused blog source/release checks、build、smoke、upload、Pages deploy均成功；full repository checks skipped。已核验verify job日志：2026-12-20 17:41北京时间，check-blog-taxonomy 报61篇metadata／54份Markdown，定向Node tests 211/211、fail 0。Node v22.16.0本地可用，但实测 git ls-remote 因github.com DNS失败，无法取得完整克隆；本轮未本地执行 check-taxonomy-health.js --json、check-blog-taxonomy.js、taxonomy-health.test.js，不能声称全部测试通过。未独立下载部署ZIP、核对线上缓存、全库资源存在性或图片契约；当前原始CI日志是输入ref的真实远端验证，不是本轮本地重跑或台账新提交的CI。本轮为完整元数据等价核验＋增量源稿与相关正文复核，非仅统计。仅原位维护本文件，回写后单独回读SHA。下次周检2026-12-28，月初语义复核2027-01-04；不预记通知送达或最后通知日期。

- 2026-12-18 作者发起 Agent 专项审计，见 TAX-009 和 TAX-012。沿用原定巡检游标，未变更已发布标注。

- **2026-12-14 周检（北京时间 08:02:40 启动；执行端时钟 08:04:43 +08:00）**：本次输入 main [`25667670fb8bc952de474a36bc82a91d384c159a`](https://github.com/MarkTian-Long/marktian-long.github.io/commit/25667670fb8bc952de474a36bc82a91d384c159a)，taxonomy semantic revision 6／blob `915df20eb258ae808853ba3cde2c51e2fa62e837`、完整索引 58 篇／blob `050a910ae7c2067b8879873dce818f40d94d1948`，均与 12-07 成功检查输入 `93923f1f69cae0299c10c38a834c0329838bf165` 完全相同。Git compare ahead 28／behind 0，共 53 个变化路径，无正式 Markdown（docs/blog）或正式 HTML（tools/blog/posts）变化；两篇已有 noindex 预览及其配图、规范和测试的迭代不计入正式发布文章。新增、删除、变更索引记录均为 0；未发生词义迁移。已读当前 SOP、AGENTS.md 与仓库政策，按已授权台账维护和语义 HITL 边界执行。
- **全量数据等价核验**：读取当前 health、blog-taxonomy、check-blog-taxonomy 与 generate-search-assets 相关校验源码、完整词典与索引，逐条独立核对合法分类、active 词、数组基数/唯一性、tag/topic 交叉重复、concepts 通用词及精确重复、分享句非空且无首尾空白、slug/URL 唯一性及格式、日期格式及降序、显式关系类型/目标/重复及双向邻域；58/58 未见上述错误（34 篇未声明 relations，按原校验器 relations || [] 合法处理，非缺字段故障）。技术25／产品16／行业8／商业7／实践2；密度1项4、2项34、3项20、0/4均0；空 topic 1（价值捕获，TAX-011），空 tags 8；未使用 active 词0，候选或退役词在用0，显式关系33、最大双向邻域4。既有3项复核信号仍为 topic-gap、技术判断15/25（60%）、Agent21/58（36.2%），产品设计9/16（56.3%）；同一词典与索引 blob 意味信号对象、证据输入和范围均未变，不另造 fingerprint 或按占比调整标签。
- **正文与未结事项**：正式线上价值捕获、OpenClaw 两页读取失败，已重新读同 ref 仓库发布 HTML（分别 blob `a011b2dcf3e96970086a6eef60c35f4fb0df70ab`、`8be659d1313bddf2090671bedb7c47de49910dfb`）；价值捕获文严格 Markdown blob `4d4c1a56dd77650d15b5c86577cce95311391dc4` 的六个语义字段、标题/摘要与索引一致，分享句见正文；主要论证仍为互补资产、交易替代、成本风险、经营回报与融资反馈。OpenClaw 仍有自主执行/跨 App、工具状态和权限的独立主线证据，保留既有补标建议。其他正文/源稿承接 12-07 同 blob 与无正式文件变化的基线，不冒称重读 51 份源稿/58 篇正式 HTML；本周非月初，不重复月度抽查。现有 [草稿 PR #16](https://github.com/MarkTian-Long/marktian-long.github.io/pull/16) 仍 open/draft、未合并，head `effa873d38d0f1f2db60b55ccbf6cd049c1b2a45`，未查到 review 批准；沿用其方案，不另开 PR、不擅自合并。TAX-009 accepted 集中度判断不变，OpenClaw 补标仍需作者确认；TAX-011 pending_decision，窄义价值捕获 topic 及 Agent 交易/市场格局候选的取舍仍待作者确认，历史影响审查/推荐回放/部署验收未完成。TAX-001～007、010 无新增复发证据；TAX-008 reviewing（首轮验收已于10-26发出，暂无新增送达证据，不重复发出）；无新增明确到期承诺。未发现可独立执行的确定性整改，未改词典、标注、正文、关系、UI、脚本或 CI。
- **CI/执行限制**：输入 [run 49121139841](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49121139841) completed/success，classify success、verify/deploy skipped；其前 [run 49101408928](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49101408928) 同样仅 classify 成功。向前确认实际部署 [run 49100907232](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49100907232)，输入 `f02e4374c9072c7601d90dc8b7d3cc714f738d4f`，full repository checks、public build/smoke、artifact upload 及 Pages deploy 全部 success；部署 ref 的词典/索引 blob 与本轮相同。未独立下载部署 ZIP 或证实线上缓存。Node v22.16.0 可用，实际 git ls-remote 因 github.com DNS 解析失败，不能获得完整本地克隆；本轮未执行原始 `node tools/blog/check-taxonomy-health.js --json`、`node tools/blog/check-blog-taxonomy.js`、`node --test scripts/taxonomy-health.test.js`，不宣称本地原脚本或全部测试通过；未重新独立校验图片契约、全库文件存在性，沿用历史核验和本次 CI/差异证据。以上为完整 metadata 等价核验＋增量及未结正文复查，并非仅统计。此次只更新本台账；回写后另核对 commit/blob SHA 与 CI，不预称台账提交已验收。下次周检 2026-12-21，月初复核 2027-01-04。未发现需要新增提醒的实质变化；既有执行限制如实保留，未更新最后通知日期。

- **2026-12-07 周期巡检及月初语义复核（北京时间 2026-12-07 07:58 启动；执行端时钟实测 07:58:43 +08:00）**：默认分支 main 输入 [`93923f1f69cae0299c10c38a834c0329838bf165`](https://github.com/MarkTian-Long/marktian-long.github.io/commit/93923f1f69cae0299c10c38a834c0329838bf165)，taxonomy semantic revision 6／blob `915df20eb258ae808853ba3cde2c51e2fa62e837`，完整发布索引 **58 篇**／blob `050a910ae7c2067b8879873dce818f40d94d1948`；与11-30成功巡检输入 `72ba90f9992e816af609fa44103c6d3f1cdd22f1` 同一词典和索引 blob。Git compare ahead 41、behind 0，18个变化路径，无 docs/blog 发布源稿或 tools/blog/posts 正式 HTML 变化、无新增/删除/修改索引记录；两篇草稿/预览 ai-acceleration-outlook、b2b-new-product-advantage 不计入发布索引，未授权正式发布。承接上轮51份源稿/58份HTML路径核查，不冒称本轮重读全库。
- **完整数据等价检查**：读取本 ref 的 health、blog-taxonomy、check-blog-taxonomy 源码与完整 JSON，以独立只读程序验证全部58条的合法分类、active词、数组基数/去重、概念与前台词精确重复/通用词、分享句非空及首尾空白、slug/URL唯一性及格式、日期格式/降序、显式关系类型/目标/重复/双向邻域。58/58无上述错误；技术25／产品16／行业8／商业7／实践2；密度1项4、2项34、3项20、0/4均0；空话题1（TAX-011）、空tags 8；未使用active词0，非active在用0；显式关系33、最大双向邻域4。健康阈值对应三项信号：topic-gap、技术判断15/25（60%）、Agent21/58（36.2%）。产品设计9/16（56.3%）。重新读取价值捕获、Agent业务价值、Agent交易、SaaS买建、聊天界面5份严格Markdown，六个语义字段、标题、摘要逐项一致且分享句在正文；其余源稿以比较结果和上轮核验承接，38份历史稿无严格frontmatter的限制不变。未独立复跑图片契约或逐一重读所有资源。
- **月初边界抽查**：正式线上目标页（价值捕获、Agent业务价值、Agent交易、Perplexity）本次读取失败；以同ref仓库正式HTML为证据，抽读21篇不同正文的主论证、章节和相关段落（非全库精读）：上述价值捕获、Agent业务价值、Agent交易、SaaS买建、SaaS护城河、企业Agent/FDE、影视产业、SpaceX估值、市场格局、Perplexity、OpenClaw、Claude Design、企业Wiki、聊天界面、Agent规模Git、大模型下半场、动态对齐、多模态、Skill/Harness、业务语义层、RAG演进。技术判断正例 Git 选型以负载、约束与生命周期成本为判断依据，业务语义层讨论失效边界与建设门槛；反例多模态以概念辨析为主，RAG以迁移为主，未发现TAX-004具体误标复发。产品设计中 Perplexity 的引用/检索/对话决策、Claude Design 的用户与trade-off、OpenClaw 的入口与权限、聊天界面的任务阶段与持续状态具有独立依据；企业Wiki以知识职责区分为主，不能因产品栏目一律补产品设计（TAX-005 accepted）。Agent规模Git、模型与框架共同进化、动态对齐的持续系统治理有实际机制论证；聊天界面及企业Wiki的Agent为环境/使用方，不据AI出现强补。另发现值得作者复核的遗漏边界：OpenClaw全文明确研究agentic harness的自主跨App执行、工具/记忆/状态、全权限与企业审计取舍及OS原生替代，Agent不只是案例；现有竞争判断/产品设计两项保留有据，建议审议是否加Agent作为第三个前台项（TAX-009记录边界，不因集中度变动重开原误标问题）。未改文章。
- **TAX-011 月初决策材料**：建议候选topic「价值捕获」采用较窄经济机制边界：以技术或业务创造的价值如何经互补资产控制、交易安排、可信替代、成本与风险承担转化为各主体可持续保留的经济回报为核心对象；不泛化为所有价值创造、ROI测量、估值、竞争、采购或效率文章。原价值捕获文是明确正例（建议未来启用后加topic并删除同名concept）；Agent交易文第5、7节明确新增需求与渠道迁移、收入重新分配、抽成及全链成本，是强正例候选，但已有3项，需比较是否替代较泛的市场格局或决策框架、或有据保留4项，暂不自动改；市场格局文核心判断为Harness控制与生态价值分配，订阅补贴和平台定价是直接证据，已有2项，可作为另一正例候选。Agent业务价值文明确区分创造与捕获、涉及角色成本收益，但核心是上线归因、兑现与扩围投入；按窄定义暂不补。SaaS买建以采购边界、可信替代为主，SaaS护城河以自研替代与行业流程知识为主，企业Agent/FDE以组织复杂性吸收与产品复用为主，影视产业以制作链解耦、资产/创作反馈为主，SpaceX以算力业务验证及估值节奏为主；均为相邻边界/反例，当前不建议批量追加。保留 pending_decision，由作者确认定义和上述候选逐篇迁移；未完成启用影响审查、推荐回放或授权，不宣称已解决。
- **CI与执行边界**：输入 [run 47671237742](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/47671237742) completed/success，classify成功但verify/deploy skipped。向前核实最近实际部署 [run 47670832919](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/47670832919)，部署输入 `8e4939f903fa3f8a38ffc52d13ab2783ea19c1c4`，focused blog source/release checks、build、smoke、upload、deploy均success，full repository checks skipped；其词典及索引blob与本轮一致，至本轮仅增加一个研究台账/视觉提示提交。上轮已知实际全量部署 run 46274881098 的full checks及deploy再次核实成功；未独立获取部署ZIP/线上正式页，不能断言线上缓存一致。Node v22.16.0可用但 git ls-remote 因github.com DNS失败，未获得完整本地仓库；本轮未直接执行 node tools/blog/check-taxonomy-health.js --json、node tools/blog/check-blog-taxonomy.js、node --test scripts/taxonomy-health.test.js，不宣称本地原始脚本或全部测试通过。TAX-006/007/010无复发证据，TAX-008仍reviewing（首轮消息已发，未取得送达证据），不重复首次验收。无新增明确到期承诺。仅写本台账，未改其他文件；下次周检2026-12-14，月初语义复核2027-01-04。写后另行回读SHA与CI，未提前宣称台账提交部署成功。无可核实的实际额外送达动作，不更新最后通知日期。

- **2026-11-30 周期巡检（真实启动，北京时间 2026-11-30 08:03:25 +08:00）**：默认分支 `main` 输入提交 [`72ba90f9992e816af609fa44103c6d3f1cdd22f1`](https://github.com/MarkTian-Long/marktian-long.github.io/commit/72ba90f9992e816af609fa44103c6d3f1cdd22f1)；taxonomy semantic revision **6**／blob `915df20eb258ae808853ba3cde2c51e2fa62e837`（未变）；完整索引 **58 篇**／blob `050a910ae7c2067b8879873dce818f40d94d1948`。对照 11-23 成功巡检输入 `7759a464c584711a2690dcbbd43b922b73d5eb66`／索引 `0b832f61ffbe8e9118047a947e6862ed145f7b9f`，前进173个提交，新增3篇 `multi-agent-work-organization`、`agent-business-value-measurement`、`ai-chat-vs-other-interfaces`，无删除；旧55条中5条仅 visuals 变化（agentic-commerce-transaction-control、ai-riemann-math-milestone、agent-scale-git-infrastructure、fsd-optimus、ai-innovation-value-capture），其余50条逐字段不变。未发生词义迁移。
- **2026-11-30 全量数据等价与源稿增量核对**：依据本 ref 的 `blog-taxonomy.js`、`check-taxonomy-health.js` 和 `generate-search-assets.js`，对58条完整索引以独立只读程序核查分类、词表状态、数组基数/去重、概念通用词及精确重叠、分享句非空、日期格式/顺序、slug/URL 唯一及格式、关系类型/目标/双向邻域：58/58无字段错误；技术25／产品16／行业8／商业7／实践2；密度1项4篇、2项34篇、3项20篇，0/4均0；空 topics 1（TAX-011），空 tags 8；无未使用 active 词、非法/候选/退役词在用、重复、关系越界；显式关系33条，最大邻域4；58个发布 HTML 路径全部存在。目录对照上轮48份 Markdown：当前51份，43份路径和 blob SHA 完全相同（承接上轮核验，不冒称本轮重读）；新增/变化8份均重新读取，严格 frontmatter 六个语义字段、标题、摘要与索引一致，分享句存在于正文。结合上一轮同 SHA 基线共13份严格稿、38份历史稿（历史稿不能进行同等字段核验）。批量尝试重读全部51份遇单次工具调用数上限，采用上述可复核 SHA 增量对照；未独立复跑完整图片契约。
- **2026-11-30 增量正文和历史问题**：正式线上三篇新文及价值捕获文无法访问，读取同 ref 仓库发布 HTML，并核对新稿与索引；组织工作文围绕角色委托、共用执行能力、职责及交接条件，产品／决策框架／Agent／人机协作有据（产品设计亦相邻，但已有三个前台标签，暂不机械叠加）；业务价值衡量文以价值主体、流程、归因、兑现及边际投入四步为核心，商业／决策框架／Agent 有据；聊天界面文讨论行动阶段、聊天与直接操作、持续状态及可迁移设计选择，产品／决策框架／产品设计／人机协作有据，不因使用 AI 就加 Agent。另复核价值捕获、Agent交易及 SaaS 买与建的发布 HTML。健康信号仍3项：topic-gap（TAX-011）、技术判断15/25（TAX-004，无具体复发）、Agent **21/58（36.2%）**（TAX-009，新增两篇有核心对象证据）。产品设计9/16，新增聊天界面文有独立设计依据（TAX-005）；不因集中度判错。TAX-011 有新证据：新业务价值衡量文 concepts 含「价值捕获」，正文明确区分价值创造与捕获，直接承接原价值捕获文；第四章区分潜在产能与实际经济回报。它是候选 topic 的新边界例，但主要贡献仍是上线归因与投入决策，并非跨主体交易分配机制，建议纳入正反例讨论而非立即补标；原价值捕获文仍是明确正例，Agent交易文涉及控制点及收益分配，SaaS 买与建仍以采购经济性为主。保留 pending_decision，不另建 TAX ID、不改变正式词表。TAX-005/009 accepted，TAX-006/007/010 closed，TAX-008 reviewing（首轮消息已发出，无新增送达证据），无证据重开其他问题。未见明确到期承诺。
- **2026-11-30 CI 与覆盖边界**：输入提交 [run 46279424764](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46279424764) success（北京时间11-29 23:37:16），实际仅 classify 成功，verify/deploy skipped；不能将工作流 success 等同重新部署。[run 46276080170](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46276080170) full repository checks success、deploy skipped；其后的 [run 46277454291](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46277454291) focused checks success、deploy skipped。向前核实最近实际部署 [run 46274881098](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46274881098)，北京时间11-29 22:50:43工作流完成，verify full checks、build、smoke、upload、deploy 均 success；部署输入 `4abd446657811940c917126abb920c6cc747ab44` 的 metadata blob 与本次完全一致（58篇），未独立获取 ZIP 或证明线上缓存/正文一致。Node v22.16.0 可用，但 git ls-remote 因 github.com DNS 失败，未获得完整本地仓库；本轮未直接执行 `node tools/blog/check-taxonomy-health.js --json`、`node tools/blog/check-blog-taxonomy.js`、`node --test scripts/taxonomy-health.test.js`，没有宣称全部本地原始测试通过。只检查新增和关联边界正文，不重新精读所有旧文；未修改词典、文章、关系、UI、脚本、CI。下次周期及月初语义复核 **2026-12-07**，重点复核 TAX-011 新边界例和集中度具体反例。台账写入后独立回读 SHA；新提交的工作流状态另查，不预称通过。首轮验收不再发出，无实际送达证据不关闭 TAX-008，不更新最后通知日期。

- **2026-11-23 周期巡检（真实执行，北京时间 2026-11-23 08:05:49 +08:00）**：默认分支 `main` 输入提交 [`7759a464c584711a2690dcbbd43b922b73d5eb66`](https://github.com/MarkTian-Long/marktian-long.github.io/commit/7759a464c584711a2690dcbbd43b922b73d5eb66)；taxonomy semantic revision **6**／blob SHA `915df20eb258ae808853ba3cde2c51e2fa62e837`；完整索引 **55 篇**／blob SHA `0b832f61ffbe8e9118047a947e6862ed145f7b9f`。对照最近一次**成功周期巡检** 2026-11-16 的输入 `88f529016855586544df35035de4fc9928e3731f`、索引 SHA `ebc5ec34428eb3c9dedfa019b4c3968929e68f69`：输入前进114个提交，新增 **2 篇** `agentic-commerce-transaction-control`、`ai-riemann-math-milestone`，无删除；原53篇索引记录逐字段未变。词典 revision 5→6，新增 active topic「AI数学」、澄清「科研自动化」，已在11-22事件审查由作者确认、完成真实基线审查与部署验收（TAX-006/007），本轮不二次迁移或机械重标。
- **2026-11-23 全量元数据与源稿等价核查**：以当前 `blog-taxonomy.js`、`check-taxonomy-health.js`、`generate-search-assets.js`、图片契约的现行字段/阈值为依据，对完整55条逐项只读核对：**55/55合法**，分类 技术25／产品14／行业8／商业6／实践2；前台密度 1项4、2项33、3项18，0项/4项均0；空 topics **1 篇**（`ai-innovation-value-capture`，TAX-011）、空 tags 8篇；active tags 7、active topics 18，未使用有效词0；非法分类/标签、候选/退役词在用、重复 slug/URL/字段值、概念/前台词精确重复、关系类型/目标/邻域越界均0；显式关系30条，全部55个仓库发布 HTML 路径及24项图片元数据指向的资源路径存在。已从 GitHub 逐份读取 `docs/blog` 根目录 **48份 Markdown**：**10份严格 frontmatter** 的 category/tags/topics/concepts/share_quote/relations、标题、摘要与索引一致，分享句出现在各自正文；其余**38份历史源稿**无严格 frontmatter，只确认已读取，不能冒充相同字段级源稿核验；另有子目录辅助文档12份不属于发布源稿校验范围。
- **2026-11-23 增量语义、信号及历史问题**：正式线上页三个目标地址均无法通过本次读取工具访问，按证据优先级读取两篇新文仓库发布 HTML 与 Markdown，并复核价值捕获文发布 HTML；新商业文以 Agent 交易协调、授权/责任/收益与不同参与方市场位置为主线，「商业／市场格局／决策框架／Agent」有独立正文依据（并给出可迁移的「3+1」判断视角）；AI数学新文研究 RH 成果证明、独立核验与里程碑评价，「技术／技术判断／AI数学」匹配主问题，不误当科研自动化。两篇新文严格源稿、发布 HTML 章节/标题与索引一致。健康信号共 **3项**：旧 `topic-gap / ai-innovation-value-capture`（TAX-011 `pending_decision`，无新增作者决策）；`category-concentration / tags:技术判断:技术` **15/25**（TAX-004 已核验边界，无具体复发）；`corpus-concentration / topics:Agent` **19/55**（34.5%，新增成员已在11-22事件复核，TAX-009 `accepted`）。高占比仅为复核信号；TAX-005 `accepted`，TAX-006/007/010 `closed`，TAX-008 `reviewing` 且无首轮验收通知送达回执；无证据重开旧问题、无到期新承诺，不再发送首轮通知。
- **2026-11-23 CI、执行限制与下一步**：输入提交的 [Pages run `45051312977`](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/45051312977) 于北京时间 **2026-11-23 01:48** 完成 `success`：Verify site 的 `npm run check`（日志显示 **415/415 tests、fail 0**）、构建、公开产物 Smoke、Pages 部署步骤均成功；但这是输入提交 CI，不是本次台账写入后的 CI，也不是本次本地运行。当前执行端虽有 Node v22，`git ls-remote` 因 `github.com` DNS 失败而不能克隆完整仓库，**本轮未直接运行** `node tools/blog/check-taxonomy-health.js --json`、`node tools/blog/check-blog-taxonomy.js`、`node --test scripts/taxonomy-health.test.js`；上述只读元数据等价核查、10份严格源稿对照与 CI 证据**不能表述为本地全部原始脚本通过**。正式在线页面及独立部署 ZIP 未取得，未全文重新精读另外53篇旧正文。**下次周期检查 2026-11-30**；月初语义抽查 **2026-12-07**，重点复核 TAX-011 作者词义决策及已有集中度的具体反例。仅回写本台账，不改词典、正文、文章标签、关系、UI、脚本或 CI；本记录提交触发的部署结果须独立核实，不提前宣称成功。

- **2026-11-22 AI数学启用与流程修订验收**：实现提交 [`7a6540d5d8f5757798132552210ad2784b901328`](https://github.com/MarkTian-Long/marktian-long.github.io/commit/7a6540d5d8f5757798132552210ad2784b901328) 的 17 个目标文件已逐一回读并核对内容与 blob SHA，Git tree 差分确认无范围外修改。Pages run [`45039108019`](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/45039108019) 于北京时间 2026-11-22 23:36 完成 success：402/402 测试、Verify site、143 文件公开产物构建、Smoke 与 Pages 部署均通过；两项仓库 Skill 的兼容副本检查及本地发布迁移/流程检查通过。线上带本次 commit 核验参数的 metadata 已返回 RH 的 `topics: ["AI数学"]`，它证明新数据已被公开服务，不据此宣称普通地址的旧缓存已全部刷新。TAX-006／TAX-007 的词义、状态、源稿同步及发布数据修复已核验关闭；本记录提交仅补录验收，不再修改词典、文章或推荐逻辑。周期巡检日期不变。

- **2026-11-22 AI数学启用（作者已确认，非周期巡检）**：作者接受新增「AI数学」及「科研自动化」定义澄清，并说明后续 AI 数学文章可能较少；不将未来篇数作为启用条件。基线 main `2f0c0ace1afde1973fb3a2f391ded5583aaaa2eb`，taxonomy blob `cee8c0b150a7f8c1e3e5763afaaf2ba66a1e9b33`，metadata blob `a2fa62e6016d86a732dae858b7636b80edf9b753`。semantic revision 5→6；仅 RH 源稿及同步索引增加 topic「AI数学」，保留 tag「技术判断」；其他 54 条记录、正文和 relations 不变，「前沿研究」保持 deprecated。TAX-006 已核验关闭（见本节验收记录）；TAX-011 不在本次授权范围，仍待决。
- **本次影响与本地验证**：完整 55 篇 metadata 筛查，定向核对 RH、RSI、自动化科研和物理世界四篇当前发布 HTML，只有 RH 需要新标注。用真实前置 taxonomy 执行 `audit-taxonomy-impact.js --before .audit/before-taxonomy.json --json`，完整候选池 55、mutationCount=0；当前词典/索引校验及 55 项相关测试通过。本地仅包含 RH 一份严格 Markdown 源稿，不冒充已检查全部历史源稿。全站 1,485 对文章的 topic 重叠计数均不变，四候选使用真实正文内链回放结果不变；其余推荐输入未变，因此本轮不改变继续阅读。SEO/feed/sitemap 生成比较无变化，不提交多余生成资产。提交回读、完整 CI、部署及浏览器状态须按实际结果另记，不提前宣称通过。

- **2026-11-22 第一轮实现验收（AI数学启用前）**：修复提交 `2a0d20eeae1dda9e2715d5dd418cdef604016ad5` 的 7 个变更文件已逐一回读 SHA，Git tree 对照确认仅修改这 7 个文件。Pages run [`45036585033`](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/45036585033) 于北京时间 2026-11-22 23:09 完成 success：完整仓库 402/402 测试、Verify site、公开产物构建、Smoke 和 Pages 部署均通过；本地四组相关测试 55/55、元数据 55/55 有效。该 CI 证据对应实现提交，后续台账补录属于文档变更；未由此声称浏览器独立视觉验收。该轮词典与文章标签未变化，TAX-006／TAX-011 的语义方案当时待决；TAX-010 已核验关闭，TAX-006 后续启用见本节最新记录。

- **2026-11-22 标签机制全面复核（事件触发，非周期巡检）**：输入 main `afaee0d1699903d99248e089715f41d57bd74493`，taxonomy semantic revision 5／blob `cee8c0b150a7f8c1e3e5763afaaf2ba66a1e9b33`，索引 55 篇／blob `a2fa62e6016d86a732dae858b7636b80edf9b753`。回看退役提交 `b343460fcfe6197991b682ce3857c76328dbbe96` 和此前词义演变；全量 metadata 初筛，定向完整阅读 9 篇仓库发布 HTML：RH、自动化科研、RSI、物理世界、价值捕获、SaaS 买与建、Agent 交易、视频世界模型、FSD/Optimus。线上页面读取不可用，采用同 ref 发布 HTML；其余 46 篇未重新全文精读，本轮不重新核验历史正文全部外部事件。
- **本轮机器检查与统计**：在 GitHub 原文件按 blob SHA 核对后组成的局部执行目录，真实运行 `check-taxonomy-health.js --json`：55/55 元数据有效，字段错误 0；栏目 技术25／产品14／行业8／商业6／实践2；有效 tags 7、topics 17，全部在用，其中 8 个 topic 仅一篇。前台合计 1项5篇、2项32篇、3项18篇，0/4项均0；空 topics 两篇、空 tags 八篇。健康信号 4 项：RH 与价值捕获的话题缺口；技术判断 15/25 技术文；Agent 19/55。后两项是集中度复核信号，不能据统计删标。输入提交 Pages run `45034872894` 为 success；它不是本轮修复提交的 CI。本轮局部测试、完整仓库 CI 和线上验证分别记录，不把局部目录无全部源稿时的检查当成全仓库一致性通过。
- **本轮判断与处置**：不直接恢复「前沿研究」，但确认退役不能同时取消“研究成果分析”的阅读需要。历史评审已明确单篇可以有独立准确话题，纠正此前以“等多篇”搁置缺口的倾向。SOP 与 Checklist 在既有节点补足候选定义、正反例、退役原因复核和缺口实际处置；新增「AI数学」及「科研自动化」定义澄清仅形成待决方案（TAX-006），未写入正式词典。价值捕获缺口转入独立当前问题 TAX-011，不再只停在周期流水。校验器候选状态放行与历史影响审查漏报进入 TAX-007／TAX-010；词典 revision、55 篇文章标注、正文、关系、UI 和推荐策略保持本轮输入值。

- **2026-11-22 事件触发修复（非周期巡检）**：用户反馈新发布的 `ai-riemann-math-milestone` 三标签与正文主问题不一致。核对 GitHub 当前 taxonomy semantic revision 5、严格发布 Markdown、发布 HTML 和完整运行索引（当时 55 篇）；发现「科研自动化／模型能力」只在工具、参与和研究过程上有关联，非本文的核心研究对象；进一步发现此前推荐的「前沿研究」已 `deprecated`，不能使用。将该文章 topics 暂改 `[]`（保留「技术判断」），记录有据的真实话题缺口，恢复 TAX-006 和 TAX-007 的追踪；强化 SOP 推荐时的状态核查和 Checklist 语义反证，不改变 taxonomy 或其他文章。输入分支 ref `56917b8387b037af096100c14c3ff1faf7c2c643`，taxonomy blob SHA `cee8c0b150a7f8c1e3e5763afaaf2ba66a1e9b33`，原 metadata SHA `5dece11b5c831828c81d081467c1f9226419b992`。本项不是全库逐篇语义巡检，仓库写入与 CI/部署状态以下次独立回读为准；待确认本次提交完整验证后记录执行结果。

- **2026-11-16 周期巡检（真实执行，北京时间 2026-11-16 08:10:59 +08:00）**：默认分支 `main` 的输入 commit `88f529016855586544df35035de4fc9928e3731f`；taxonomy semantic revision 5／blob SHA `cee8c0b150a7f8c1e3e5763afaaf2ba66a1e9b33`；完整索引 **53 篇**／blob SHA `ebc5ec34428eb3c9dedfa019b4c3968929e68f69`。对照最近一次成功巡检输入 `df9f91c8d84e012b7bc9a04bd4418464ed3772e2`／索引 SHA `415c91a7799867b0ef2f7eaa431bd92f593e8d15`：当前分支前进 79 个提交；**新增 2 篇** `agent-scale-git-infrastructure`、`fsd-optimus`，无删除，旧 51 篇索引记录逐字段未变；taxonomy、健康脚本、taxonomy 一致性脚本及其专门测试未变。预览文件不计入发布数。
- **2026-11-16 完整 metadata 等价检查和增量正文审查**：从 GitHub 读取完整词典、53 篇索引及当前字段验证/健康信号代码，按现行分类、标签、话题、概念、关系、索引顺序、slug/URL 和密度约束只读核对，**53/53 有效**；栏目 技术24／产品14／行业8／商业5／实践2；tags+topics 密度 1项4篇、2项32篇、3项17篇、0项和4项均0；非法分类/标签、重复 slug/URL/字段值、概念与标签精确重复、候选或退役词在用、未使用 active 词、关系对象/类型/范围越界均0，显式关系28条、关联邻域最多4。健康信号仍两项：① `topic-gap / ai-innovation-value-capture`（原文无变化、topics=[]，延续11-09已有正文审查的暂接受结论）；② `corpus-concentration / topics:Agent` **18/53（34.0%）**，较前次17/51新增成员 `agent-scale-git-infrastructure`；新文以大量编程 Agent 的代码协作负载、后台源码管理重构与取舍为主，Agent 不是偶然案例，保留 Agent 话题、工程演进和技术判断的正文依据，TAX-009 继续 `accepted`，不以占比自动判错或重开。另一新文 `fsd-optimus` 的主线为驾驶能力与机器人操作的迁移、证据与边界，技术栏目／技术判断／模型能力均有正文支撑；不因涉及厂商竞争就自动加竞争判断。两篇仓库发布 HTML、Markdown 均已读取，**两份严格 frontmatter 的 category/tags/topics/concepts/share_quote/relations 与索引逐字段一致**，标题、摘要、原文分享句亦一致；各自两处视觉引用在发布 HTML 中可找到。仓库路径 53/53 发布 HTML 存在，`docs/blog` 有46份 Markdown；其余44份原稿和51篇旧发布正文未逐篇重新精读，无证据外推为整站语义复审。
- **2026-11-16 CI、限制、历史问题与下一步**：输入 commit `88f52901` 的 Pages run `43662897478` 于北京时间 **2026-11-15 09:25:38** 结束，`success`（Verify site 的 `scripts/npm run check`、Build、Smoke、Deploy 步骤均成功）；该证据只说明该输入提交的 CI，不代表本轮本地重跑。正式线上新增两篇页面及旧空话题页访问失败，按优先级使用与成功部署输入 ref 对应的仓库发布 HTML／Markdown；未独立下载已部署 artifact。运行端 Node v22 可用，但本地 `git ls-remote` 因 `github.com` DNS 解析失败，无法取得完整仓库，**未本地执行** `node tools/blog/check-taxonomy-health.js --json`、`node tools/blog/check-blog-taxonomy.js`、`node --test scripts/taxonomy-health.test.js`；上述数据核对和两份严格 source 等价检查**不能称为全部原始脚本通过**。TAX-001/002/003/004/006/007 未从索引增量或新增正文发现有据复发；TAX-005 `accepted`（产品设计仍8篇且标注未变）；TAX-009 `accepted`（新增 Agent 成员已审，无具体误标）；TAX-008 `reviewing`（首轮聊天验收已于10-26发出一次，但仍无可验证送达证据，不补发、不关闭）。**下一次周检 2026-11-23**，下次月初边界语义抽查 2026-12-07；如后续发现相同空话题文章再按 SOP 评估词库缺口，通知仅按新增实质问题／变化／到期阻塞规则去重。本台账写入后的新提交 CI 状态需与输入提交的成功部署区分，不能预先写为通过。

- **2026-11-09 周期巡检（真实执行，北京时间 2026-11-09 08:09:38 +08:00）**：默认分支 `main` 输入提交 `df9f91c8d84e012b7bc9a04bd4418464ed3772e2`，词典 semantic revision 5／blob SHA `cee8c0b150a7f8c1e3e5763afaaf2ba66a1e9b33`，完整索引 **51 篇**／blob SHA `415c91a7799867b0ef2f7eaa431bd92f593e8d15`。对照最近一次成功巡检的输入 `524924b4293def50f873d3f648e7357b95b22e53`／索引 SHA `bfae877a9a6911895773d3c539b3b3311128a884`：当前分支领先 65 个提交；已发布文章新增 1 篇 `ai-innovation-value-capture`，无删除，`ai-saas-build-vs-buy` 仅修改 visuals 图片元数据及相应源稿/发布 HTML 的插图呈现；其余 49 篇索引记录未变，taxonomy、健康脚本及 taxonomy 一致性脚本未变。新增的 `tools/blog/previews/fsd-optimus.html` 是预览稿，不计入已发布数量。
- **2026-11-09 完整元数据等价检查与增量正文核查**：读取当前完整 taxonomy 和 51 篇 posts-meta，依据 `blog-taxonomy.js`、`check-taxonomy-health.js` 和 `generate-search-assets.js` 的现行字段与信号规则逐项做只读等价校验：**51/51 metadata 有效**，栏目 技术22／产品14／行业8／商业5／实践2；tags+topics 密度 1项4篇、2项31篇、3项16篇，0项/4项0篇；非法栏目/标签、重复 slug/URL/标签/概念、无效或过量字段、候选或退役词在用、未使用 active 词、关系对象/类型/范围越界均为0（索引显式关系24条）。健康复核信号两项：① `topic-gap / ai-innovation-value-capture`（新增、topics=[]）；② 原 `corpus-concentration / topics:Agent`，17/51（33.3%，成员及词义未变，分母+1）。新增商业文章发布 HTML 和严格 frontmatter／Markdown 核对，正文主要讨论 AI 技术链条的**价值创造与捕获、互补资产、议价条件、融资反馈**；「商业」分类及「市场格局」标签均由正文主线支持。现行 topics 的「企业AI」「产业史」「算力基础设施」等均非其独立核心话题，因此 **topics=[] 暂接受为审查后空值**，不为凑数强贴，也不因单篇缺口擅自建词；如后续出现多篇相同核心对象，再按 SOP 评估词典缺口。另核 `ai-saas-build-vs-buy` 严格 frontmatter／标题／摘要／share_quote 与索引一致，新增图像路径与仓库 HTML 引用相符；其栏目、tags/topics/concepts/relations 均未改。仓库 `docs/blog` 目录存在 44 份 Markdown、`tools/blog/posts` 有 51/51 发布 HTML 路径。**本轮逐文件内容核验聚焦新增及变更两篇**，其余 42 份 Markdown 未重新逐篇读取；2026-11-02 已核验的五份严格 frontmatter 中，除本次修改的 SaaS 外其余未在 diff 变化，38 份历史稿未采用严格 frontmatter，不能冒充逐字段全量源稿等同。
- **2026-11-09 问题复核、CI、限制与下一步**：新 `topic-gap` 信号已依据发布正文审核为暂可接受，不因统计信号自动生成修复或改稿；TAX-001/002/003/004/006/007 未发现可证实复发，TAX-005 保持 `accepted`（产品设计仍 8 篇）、TAX-009 保持 `accepted`（Agent 17篇原成员无变化，原 fingerprint 与重开条件仍有效）；TAX-008 保持 `reviewing`（2026-10-26 一次性验收消息已发出，仍没有可验证的用户送达确认，不重发）。正式线上两篇页面及运行索引访问失败，按证据优先级回退到仓库已发布 HTML／Markdown，未独立下载本轮 Pages 部署产物。运行端 Node v22 可用，但 `git ls-remote` 因 `github.com` DNS 无法解析，**未本地执行** `node tools/blog/check-taxonomy-health.js --json`、`node tools/blog/check-blog-taxonomy.js`、`node --test scripts/taxonomy-health.test.js`；上述是从 GitHub 读取完整元数据后的数据等价核查及定向源稿检查，**不是原始脚本本轮全量通过**。输入 commit 对应的 GitHub Pages run `42493444925` 于北京时间 **2026-11-08 23:11:47** `success`（Verify site、Build public artifact、Smoke、Deploy 均成功）；台账新提交的 CI 另待验证。下一次周检 **2026-11-16**，下次月初语义抽查 **2026-12-07**；TAX-008 仅有明确送达证据才考虑关闭，不创建第二个周期任务。

- **2026-11-02 周期巡检／月初语义抽查（真实执行，2026-11-02 08:03:49 +08:00）**：默认分支 `main` 读取输入 commit `524924b4293def50f873d3f648e7357b95b22e53`；taxonomy 语义版本 5／blob SHA `cee8c0b150a7f8c1e3e5763afaaf2ba66a1e9b33`；完整 posts-meta 索引 50 篇／blob SHA `bfae877a9a6911895773d3c539b3b3311128a884`。对比上一次**成功周期检查的输入** ref `2e35993c19e56216798aef00666e43470d0b760e` 及同一索引 SHA，当前分支领先 3 个提交，仅变更 `tools/blog/research_backlog.md` 与本台账：**无新增／删除已发布文章、词典、标注、Markdown、发布 HTML 或校验脚本变化**，研究 backlog 更新不当作新发布。
- **2026-11-02 只读等价检查及源稿对照**：读取完整 50 篇索引及现行词典，对照 `blog-taxonomy.js`、`check-taxonomy-health.js`、`generate-search-assets.js`、图片契约及 source parser 的字段与阈值逐条核验：50/50 有效；栏目 技术22／产品14／行业8／商业4／实践2；tags+topics 密度 1项3篇、2项31篇、3项16篇，0/4项0篇；空话题、重复 slug/URL/字段值、概念与标签精确重复、非法或超量标签、失效/候选词在用、未使用 active 词、无效关系/单篇关系越界均为 0（索引显式关系 22 条）。健康复核信号仍仅 `corpus-concentration / topics:Agent` 17/50（34.0%），成员、定义及索引均未变；高占比不能直接判错。通过 GitHub **重新读取全部 43 份** `docs/blog/*.md`：其中 5 份严格 frontmatter 逐字段与索引核对，并核对标题、摘要、share_quote 在正文中出现，0 差异；其余 38 份历史稿未采用严格 frontmatter，不能由此证实逐字段原稿/索引等同。仓库已发布 HTML 路径 50/50 存在，月初边界抽查读取其中 20 篇 HTML 正文（含 Agent／产品设计、栏目重叠、技术判断／概念解析／工程演进及漏标候选），并核对 12 篇 HTML description 与索引摘要一致。
- **2026-11-02 月初语义判断与历史状态**：对 `personal-agent`、`ai-software-operator-shift`、`enterprise-agent-governance`、`ai-work-system-competition`、`agent-vs-workflow`、`enterprise-agent-fde`、`perplexity-analysis`、`manus-agent-analysis` 等 Agent/产品/商业/行业交界正文，以及 `ai-arbitration-layer`、`human-ai-boundary-shift`、`personal-harness`、`alignment-under-change`、`harness-engineering`、`agent-three-problems`、`ai-saas-build-vs-buy`、`ai-poc-financial-b2b-guide`、`rag-evolution`、`skill-system-and-harness`、`multimodal-unification`、`tech-obsolescence` 定向检查主问题、反例与第二标签独立性：未找到可证实的新误标或漏标；产品设计共 8 篇、均位于产品栏目（8/14），但正文涉及独立产品职责/用户任务，不据重合率删标；商业采购的 `ai-saas-build-vs-buy` 不是产品设计；产品类 `ai-arbitration-layer`、`human-ai-boundary-shift` 未因栏目自动补该话题。TAX-001/002/003/004/006/007 未观察到复发；TAX-005、TAX-009 维持 `accepted` 与原重开条件，TAX-008 维持 `reviewing`，没有送达回执，不重发已完成的一次性首轮验收。20 篇抽查不等于其余 30 篇本轮均经语义逐句精读。
- **2026-11-02 执行限制、部署与下步**：正式线上文章页 7 次目标访问尝试均失败，按优先级回退到已成功部署同 ref 对应的仓库发布 HTML；未独立下载本轮 Pages 部署产物。运行端 Node v22 存在，但 `git ls-remote` 因 `github.com` DNS 解析失败，无法拉取完整仓库，**未在本轮本地执行** `node tools/blog/check-taxonomy-health.js --json`、`node tools/blog/check-blog-taxonomy.js`、`node --test scripts/taxonomy-health.test.js`；上述是完整 metadata 与严格 source 的可核对等价检查，绝非声称全部原脚本通过。当前输入 ref 对应最新成功 Pages run `41298609738`：2026-11-01 18:43:20 +08:00 完成 Verify site（`npm run check` 含 Node 测试）、Build、Smoke 和 Pages 部署；本台账写入的新提交 CI 仍需另核对。下次周检计划 2026-11-09；下次月初语义抽查计划 2026-12-07；TAX-008 仍须可验证通知送达证据（例如用户明确确认）才能关闭。

- **2026-10-26 周期巡检（真实执行，2026-10-26 08:08:29 +08:00）**：默认分支 `main` 输入 commit `2e35993c19e56216798aef00666e43470d0b760e`，taxonomy 语义版本 5／blob SHA `cee8c0b150a7f8c1e3e5763afaaf2ba66a1e9b33`，完整索引 blob SHA `bfae877a9a6911895773d3c539b3b3311128a884`。以最近一次已完成治理核验 ref `b343460fcfe6197991b682ce3857c76328dbbe96`（当时索引 SHA `342c0e6f4663e83de8016c047da061582f286b48`）为基线，当前 50 篇（较基线 +2：`personal-agent`、`ai-saas-build-vs-buy`；无删除；`multimodal-unification` 仅 visuals 字段变化）。全量元数据依照现行 `validateSemanticMetadata`、健康脚本阈值及索引合同做只读等价核查：50/50 合法；栏目 技术22／产品14／行业8／商业4／实践2；合计标签密度 1项3篇、2项31篇、3项16篇，0/4项0篇；空 topics、slug/字段重复、未知值、retired/candidate 在用、未使用 active 词和关系越界均为 0；唯一健康复核信号 `topics:Agent` 17/50（34.0%，沿用 TAX-009，非自动判错）。
- **2026-10-26 检查覆盖与限制**：通过 GitHub 读取 `docs/blog` 顶层 43 份 Markdown，5 份严格 frontmatter 对照索引（字段、标题、摘要和正文 share_quote）未见差异，另 38 份为无严格 frontmatter 的历史原稿，不能据此证明历史源稿与索引逐字段相同；定向查看新增 `ai-saas-build-vs-buy`、`personal-agent` 及只改图片的 `multimodal-unification` 仓库发布 HTML／Markdown，均含对应索引标题、摘要、分享句，新增两篇的主问题支持现有分类和话题／标签。仓库发布 HTML 文件 50/50 均存在。三篇正式线上页面尝试访问失败；本轮未下载最新 Pages 构建产物，亦未重新精读全部历史正文。当前运行端有 Node 但 GitHub 域名 DNS 不可达，无法拉取完整仓库，故**未本地执行** `node tools/blog/check-taxonomy-health.js --json`、`node tools/blog/check-blog-taxonomy.js`、`node --test scripts/taxonomy-health.test.js`；前两者采用上述数据／严格源稿等价核查，不能冒称原命令全通过。最新同一输入 ref 的 Pages run `40206625940` 于北京时间 2026-10-25 23:24:12 成功完成 `npm run check`（其 `node --test` 覆盖仓库测试）、公开构建、产物 smoke 与 Pages 部署；CI 证据不等同本次本地重跑。
- **2026-10-26 问题结论与计划**：TAX-001/002/003/004/006/007 无观测到可证实的复发；TAX-005 `accepted`，产品设计仍 8 篇、无新商业竞争误标反例；TAX-009 `accepted`，Agent 成员保持 2026-10-18 已人工核验的 17 篇，分母变化 49→50；未据高占比做自动调整。TAX-008 保持 `reviewing`，真实周期检查已执行，通知送达仍无证据；2026-10-19 前轮台账写入曾被拦截，不能计作成功。下一次 2026-11-02 周检增加月初边界语义抽查，同时复核 TAX-008 通知证据和回写连续性。

- 检查日：2026-10-15；执行范围：完整 48 篇 metadata、下列边界文章的正式部署正文、保护字段和推荐变化对照。
- 变更前 ref：`545a6972e19959c8f07ce03f0d7ea56e074960e2`；对应成功部署 run `38720561488` 的实际产物用于正文核验。
- 本次语义版本：5；涉及 5 篇标签/topic 调整；其余文章和全部正文、URL、日期、摘要、concepts、显式关系、精选及 UI 代码保持不变。
- 本地 8 项健康脚本测试通过；48/48 metadata 合法。实现提交 `b343460fcfe6197991b682ce3857c76328dbbe96` 的 Actions run `38737665514` 已完成全部校验、公开构建和 Pages 部署。下载实际部署产物后，与变更前成功产物逐文件对照：只有 `posts-meta.json` 变化，48 篇 HTML、全部 UI/运行时/图片、精选、RSS 和 Sitemap 均一致。
- 标签总量：1 个 3 篇、2 个 29 篇、3 个 16 篇；0/4 个 0 篇。技术判断 12，决策框架 10，工程演进 3；这些是内容判断的结果，不是目标配额。
- 推荐函数以变更前后完整索引回放：8 篇的名单或顺序变化，显式关系全部保留；科研自动化不再把物理世界文章仅凭“前沿”拉入同组。此为代码对照，不是点击率改善的证据。
- 最近输入 fingerprint：`0eabfd947b08c74ced9f7e62d5292a55ca614fc679ed75fd09bfc77adb0a9dc6`。
- 首次周期检查计划：2026-10-19；下一次月度语义检查计划：2026-11-02。无真实周期执行记录时，不把本次人工检查计作定时任务已经运行。
- **2026-10-18 手工预检（非定时任务执行）**：读取 GitHub 最新 49 篇完整 metadata（SHA `fd14a4f20656bd90075798afb6ce7a74d9ec9425`）、taxonomy（SHA `cee8c0b150a7f8c1e3e5763afaaf2ba66a1e9b33`），按字段与在用词表等价检查，未发现格式/合法值或 concepts 与标签精确重复的问题；话题空值 0，合计 0/4 个 0 篇，1 个 3 篇、2 个 30 篇、3 个 16 篇。最新已查主分支 `ba9a903905f4cffc0343fbf9a2e2b7bc2a594d51` 的 Pages 工作流 `39130220984` 为成功。此次未在真实完整本地仓库运行 health/一致性脚本、未重新核验所有历史正文，不能代替首次自动周期执行。新文 `personal-agent` 已定向阅读仓库已发布 HTML，保留产品设计与 Agent 的语义判断。

## 当前问题与历史处理

### TAX-001｜宽泛标签和场景标签误用

- 首次发现/最后核验：2026-10-15；状态：`closed`（早前修复）；本次新增边界事项见 TAX-004。
- 症状：技术类近似默认「技术判断」，个人协作误用「企业AI」，有结构就贴「决策框架」。
- 历史证据：[逐篇治理](../../docs/plans/2026-10-15-blog-taxonomy-review.md) 与提交 `6e2229f252d5e194c4238f75daa8897a5907cf7b` 的成功部署。
- 处理：按主要问题重新标注，允许有依据的空 tags，明确错误实例和适用边界。重开条件：新文章再次仅按栏目/工作场景/流程图打标，而不是因占比上升就自动重开。

### TAX-002｜已提出的新词遗漏落地

- 首次发现/最后核验：2026-10-15；状态：`closed`。
- 对象：「概念解析」「影视产业」「技术生命周期」已提议但未写入，历史候选未同步。
- 处理和核验：提交 `545a6972e19959c8f07ce03f0d7ea56e074960e2` 新增三词，10 篇按正文补标，去除一处 concepts/topic 精确重复；run `38720561488` 部署成功。本轮检查三词仍在且两个原话题缺口已补齐。
- 重开条件：新增词与历史回溯没有同时落实，或回滚造成词库/索引不一致。

### TAX-003｜标签密度可能从零个到四个

- 首次发现/最后核验：2026-10-15；状态：`closed`。
- 处理：提交 `4db563d808a9ae28df306a07f94158a3d3c3e0ed` 将合计密度及人工复核写入 taxonomy、SOP、Checklist；run `38714096274` 成功。
- 本轮补上只读脚本 signal；0/4 触发复核，1 或3不为了好看凑成2。重开条件：新条目合计异常而无审查记录，或用数量掩盖词典缺口。

### TAX-004｜技术判断的边界复核

- 首次发现/最后核验：2026-10-15；状态：`closed`；实现提交 `b343460fcfe6197991b682ce3857c76328dbbe96`、run `38737665514` 及实际部署产物已核验。
- `rag-evolution`：正式正文主要由 naive RAG 的四类瓶颈和五条工程迁移方向组成，tag 改为「工程演进」，保留 RAG/技术生命周期两个主题。
- `enterprise-ai-data-security`：主体是组织治理、数据处理责任和企业采用约束，技术可靠性比较不是主要产出，移除「技术判断」，保留产品/企业AI；风险类文章仍可能适用技术判断，不能据本例建立“风险不属于技术”的规则。
- `skill-system-and-harness`：长期可靠性、复用、评估及价值边界构成主要评价，保留「技术判断」，不因开头有定义对比就改为概念解析。
- 保护：不为改变标签改写原文，也未验证或更新旧文引用的历史法律、新闻和数据。重开须有具体正文/定义变化，不因 12 篇仍显得多就再删。
- 2026-11-22 事件复核：技术判断现为 15 篇／技术栏目 25 篇，触发 category-concentration；新 RH 文确有独立可靠性与能力外推边界的主要评价，不因达到统计阈值撤标。保持原关闭判断，发现具体正文反例才重开；本轮未重新精读全部 15 篇。

### TAX-005｜产品设计是否重复栏目

- 首次发现：2026-10-15；最后核验：2026-12-07；状态：`accepted`。
- 复核 7 篇：`ai-software-operator-shift`、`agent-boundary`、`perplexity-analysis`、`claude-design-blog`、`manus-agent-analysis`、`openclaw-brand-creation`、`memory-system`。
- 判断：产品职责、Agent 分工、交互/功能取舍、用户任务和记忆方案均有实质论证，不是仅因产品栏目而打标。保留名称与7篇标注；未借本次整理扩充产品话题词库。
- 2026-10-18 手工增量复核：新增 `personal-agent` 正文围绕持续委托场景、产品职责、服务周期与验证标准展开，产品栏目及「Agent／产品设计」都由主线支持。当前匹配 8 篇，`accepted` 继续有效；发现后续仅谈商业竞争却贴产品设计的反例才重开。
- 2026-11-02 月初复核：索引 8 篇产品设计均属于产品栏目，但回看 8 篇中相关发布正文及产品栏目中未标「产品设计」的边界反例，未找到仅靠栏目兜底或仅市场叙述却误标的事实；保持接受判断。
- 重开条件：新增文章只有市场竞争叙述却贴产品设计，或读者寻找同类内容时出现具体反例。栏目相关性高本身不构成误标。

- 2026-11-30 增量：聊天界面文研究任务阶段与交互设计，产品设计标注有独立依据；9/16，保留 accepted 与重开条件。

### TAX-006｜前沿研究混合研究成熟度与对象

- 首次发现：2026-10-15；最后事件核验：2026-11-22；状态：`closed`（作者已确认，词典/源稿/索引回读、真实基线影响审查、完整 CI 与线上发布数据均已核验；验收见本节记录）。2026-10-15 修复提交 `b343460fcfe6197991b682ce3857c76328dbbe96`、run `38737665514` 当时已核验，原处理历史保留。
- 原处理：退役「前沿研究」，新增准确话题「科研自动化」；旧定义仅保留历史，不建立等义映射。`ai-rd-self-acceleration-rsi` 与 `automated-research` 确以科研执行与判断循环为主要对象；`physical-world-llm` 研究物理模型的反馈条件，不迁移。
- **本次复发（2026-11-22）**：新文 `ai-riemann-math-milestone` 主问题是判断由 AI 参与的黎曼猜想证明为何具有里程碑意义，核心证据是数学成果、形式化复核与专业共同体回应；它不是科研流程自动化的系统分析，也不是 Claude 模型能力的通用测评。原索引 `topics: ["科研自动化", "模型能力"]` 是主问题与背景手段错位；作者指出「科研自动化」突兀，审查确认两个 topic 均不足以承担主线。当前 `前沿研究` 为 `deprecated`，不能拿作替代值。只将此文的 `topics` 原位修正为 `[]`，保留 `tags: ["技术判断"]`；现有 active 话题没有精确覆盖“重大数学成果的独立可信性／里程碑判断”，记录 `topic-gap / ai-riemann-math-milestone`，不为凑两个标签误用相邻词。
- **首次纠偏**：SOP 在推荐标签阶段核查词条状态、确认主对象；Checklist 6.4 增加反证性语义检查。当时保持词典语义 revision 5，先改正误标并形成真实缺口；其后作者确认的词典修复见下。
- **2026-11-22 全面复核**：退役前共三篇使用前沿研究；科研自动化只承接 RSI 与自动化科研两篇，物理世界模型不迁移。旧定义混合研究成熟度与对象的理由仍成立，建议保留退役；同时承认原词曾承载“具体研究成果分析”，这一阅读需要不能因退役而消失。历史评审明确“单篇也可以值得拥有独立准确主题”，因此修正此前“等稳定话题集合”的隐含篇数门槛。独立回放退役前后推荐：整次旧提交有 8 篇推荐变化，仅隔离此前沿研究迁移时是 3 篇，不将全部变化或读者体验提升归因于退役。
- **已确认并落实的方案（2026-11-22）**：新增 active topic「AI数学」，定义为“以 AI 在数学问题求解和数学研究中的方法、成果与边界为核心对象，包括猜想探索、证明发现与构造、形式化及成果的独立核验”。不含仅讲模型所用数学原理、数学教育产品，或只把数学案例用于一般能力、科研系统和产业竞争论证的文章。正例是本篇 RH 成果与里程碑评价；反例是 RSI 研发循环和一般自动化科研。55 篇 metadata 初筛与相关正文复核后，当前有充分依据直接新增标注的仅 RH：技术栏目，技术判断 tag，AI数学 topic；不为扩大成员给旧文补标，不生成显式关系。
- **相邻定义已澄清**：原「科研自动化」的“AI 参与……结果验证”比名称和历史迁移依据宽，易被读成所有 AI 科研成果。本次经作者确认，在 taxonomy 将主对象明确为 AI 承担研究环节的自动化执行、研究分工、反馈闭环与研究判断边界，并加入只评价单项成果可信性/学科意义的反例；现有 RSI 与自动化科研两篇仍适用，未批量迁移。完整定义以 revision 6 词典为准，本卡不另维护词义。
- **验收与重开条件**：已完成真实基线的历史影响审查、相关发布正文复核、源稿同步及推荐不变性核验，未以未来连载承诺或标签总量作为启用依据；提交后回读与完整 CI run `45039108019` 均通过，线上新版本 metadata 已核验。后续若将数学工具、偶见案例或一般科研自动化误作 AI数学 主对象，或仍以科研自动化覆盖单项成果评价，继续在本 ID 重开。

### TAX-007｜未使用词不等于当前可用词

- 首次发现：2026-10-15；最后事件核验：2026-11-22；状态：`closed`（建议阶段状态核对、机器校验与本次真实启用均通过；active 新词已获明确授权，词典与源稿/索引回读、完整 CI run `45039108019` 及线上新版本 metadata 已核验）。历史实现提交 `b343460fcfe6197991b682ce3857c76328dbbe96`、run `38737665514` 保留原成功结论。
- 原问题：独立开发、冷启动、出海没有已发布文章匹配，已从 active tags 移入 `reserved_tags`，作为 candidate 保留。当前发布校验仅接受 active 标签。
- **2026-11-22 新证据**：讨论 `ai-riemann-math-milestone` 标签时，先前错误推荐了处于 `deprecated` 状态的「前沿研究」，未核对完整词条 `status` 就把名称命中当成当前可用值。用户对该候选的局部认可不能替代全词典启用授权，亦不得静默创建等义映射。
- 修复：不更动 `blog-taxonomy.json` 退役状态；在 SOP 的建议阶段和 Checklist 的终审阶段分别强制完整词条状态核验（决策路由与结果检查，不维护两份词典）。重开条件：又出现非 active 词被推荐为可直接上线，或发布索引出现退役/候选词。本次真实标注已核对完整词条状态及作者授权，提交后 CI 与回读已完成；保留上述重开条件。
- **2026-11-22 实现核查**：发现 `blog-taxonomy.js` 仅特别拒绝 deprecated，若 candidate 直接列入 tags/topics 会被误接受，未知 status 及同一词表重名也缺少明确拦截。现修复为 candidate 和未知状态在新稿及历史索引路径均拒绝，加载词典时检查词表状态和内部重名；缺省 status=active 及已有 deprecated 历史兼容路径保持。已用先失败后通过的回归测试验证，不扩大为取消历史兼容政策；当前索引本来没有候选或退役词在用。

### TAX-008｜周期执行与历史台账脱节

- 首次发现：2026-10-15；最后核验：2026-12-21；状态：`reviewing`（真实周期巡检、完整索引核查、台账回读和一次性聊天验收消息均已完成；通知送达尚无可验证证据）。
- 处理：本文件、只读健康脚本与测试、跨 Agent 维护入口链接及 ChatGPT「Blog 标签巡检」任务。任务已创建，不另建 GitHub 定时工作流；首次计划执行后再记录 last_run 和实际覆盖。
- 已核验：2026-10-26 在周期任务中实时读取 main 最新 50 篇 metadata，完成等价元数据检查、相关发布 HTML 与源稿核查，并在本文件记录 ref、SHA 与不可访问项；2026-10-19 任务曾核查但回写遭拦截，不算成功。推送与邮件通知接口均未启用，不能由此推断用户终端设置，也不能承诺已送达。
- 2026-10-18 已校正唯一已有巡检任务：计划统一为每周一北京时间 08:00（`DTSTART;TZID=Asia/Shanghai:20261019T080000`），避免旧起始时间与 RRULE 不一致。首次真实成功运行后增加一次性验收通知，即使无异常也报告输入 ref、检查覆盖和台账回写结果；往后恢复仅异常提醒。未另外创建同类周期任务。
- **2026-10-26 首轮验收消息发出（北京时间 2026-10-26 08:09:39 +08:00）**：本次周期核查及台账首写已完成，首写 commit `653bc92312aac0c2efd69c9372b9972f04115add` 的 blob SHA `11dd973e4c2ac8ffc300f5a17c12c913b6a31832` 已通过 GitHub 回读一致性核对；随后确已在本任务对话输出**一次**短中文验收信息，包含执行时间、输入 ref、覆盖、写入状态和限制。仅能记录对话发出动作；没有设备推送／邮件的送达回执（运行环境两者开关为 false），不能声称用户收到，也不能关闭 TAX-008。该首轮验收不再重复发送，今后按新问题／实质变化／到期／阻塞去重提醒。
- **2026-11-16 连续执行复核**：新输入53篇、两篇新增均已定向审查且完成台账写入核对；仍无用户确认收到此前验收通知的证据，保留 `reviewing`，不重复发出一次性验收。2026-11-23 已再次完成全量55篇索引及台账写入核对，未获取此前通知的送达证据，继续 `reviewing`；不补发10-26首轮验收。此前2026-11-09复核记录如下。
- **2026-11-09 连续执行复核**：已读取 51 篇完整索引、增量检查新文与更新插图，并在本文件记录本轮输入和覆盖；无用户明确收到通知的回执或等效送达证据，不能关闭。单次聊天验收已于 2026-10-26 发出，本轮不重复发送。
- **关闭条件**：①真实定时执行记录（不同于手工预检）；②读取当时最新完整索引与词典并真实检查、如实说明覆盖缺口；③原位回写台账且核实 GitHub SHA；④已实际发出一次性验收通知，并有可验证的通知送达证据（如用户确认收到）。任何一环失败维持 `reviewing` 并记录阻塞。
- 2026-12-07 周期及月初复核：输入仍58篇，完整索引等价核验及21篇相关正文抽查，无新增送达回执；保持 reviewing，首轮消息不重复。
- 2026-12-14 周检：58篇索引及词典未变，已完成本次等价核验和相关正文复查；无新增送达证据，继续 reviewing。
- 2026-12-21 周检：61篇索引等价核查、21份严格源稿同步与相关正文复查；无新增送达证据，继续 reviewing。
- 下一步：2026-12-28 再核对回写连续性与送达证据，2027-01-04 月初语义抽查；不重复首轮验收，不创建第二个任务。没有实际送达证据时维持 `reviewing`。

### TAX-009｜Agent 集中度信号的去重基线

- 首次发现：2026-10-15；最后核验：2026-12-21；状态：`accepted`；最后通知：无独立告警（历史汇总说明）。
- 信号：`corpus-concentration / topics:Agent`，此前 16/48（33.3%）；2026-10-18 最新手工预检 17/49（34.7%）。新增成员 `personal-agent` 的已发布正文确以持续代理机制与产品角色为主线，未发现因这次增长形成的具体误标，不按30%筛查阈值自动删除。旧 fingerprint 为当时已接受基线，不冒称对 49 篇重算了同一 fingerprint。
- 2026-11-09 复核：17/51（33.3%），与 2026-11-02 完整索引的成员及词义相同，仅因新商业文章使分母 50→51，属于原集中度信号，无新增实质反证；未重新精读全部 17 篇。
- 2026-11-16 增量复核：18/53（34.0%），新增 `agent-scale-git-infrastructure` 的仓库发布 HTML／严格 Markdown 说明编程 Agent 的并发源码读取、提交、测试及源代码管理重构为正文核心问题，命中 Agent 并非偶然提及；保持 `accepted`，仅统计成员扩展、不据占比重开。既有 fingerprint 保持历史记录，不冒称仍代表当前成员集合。
- 已接受 fingerprint：`f0116d1fd9e5bcb6fc074c3b3d2c10cfef3e5d7cf2ef109c25bcb8be63bee304`（保留早期原 fingerprint，非当前索引重算值）。
- 重开条件：新增成员、定义或正文发生实质变化且形成具体语义问题；仅同一信号每周再出现不通知。小幅分母变化更新统计即可，不等于发现新误标。
- 2026-11-22 事件复核：Agent 19/55（34.5%），新增 `agentic-commerce-transaction-control` 已读发布 HTML，Agent 作为消费者委托代理者协调跨商家交易是正文主对象。保持 `accepted`，不据集中度自动删标；当前 fingerprint 为 `9ec5a06c6115ca217588dcc58261becd88b419a9495ac58acc97ac161d4fbdb8`，早期 fingerprint 留作历史。

- 2026-11-30 增量复核：Agent 21/58（36.2%），新增组织工作及业务价值衡量两文均以 Agent 委托、执行/交付或上线经营效果为核心，维持 accepted；未重算历史 fingerprint，保留原重开条件。

- 2026-12-07 月初复核：21/58成员及词义不变，保留accepted集中度判断及原重开条件。OpenClaw旧文（blob `8be659d1313bddf2090671bedb7c47de49910dfb`）对自主跨App执行、工具/状态、权限取舍与平台原生替代有实质论证，Agent可能提供独立主题聚合价值；建议作者复核现有竞争判断、产品设计之外是否追加第三项Agent，未判定必须补标，不以占比抑制补标，保留既有集中度fingerprint历史。

- **2026-12-07 手工推进（未合并）**：[草稿 PR #16](https://github.com/MarkTian-Long/marktian-long.github.io/pull/16) 在独立分支给 OpenClaw 增补 `Agent` 话题，保留产品设计与竞争判断，正文 agentic harness、跨 App 工具执行、状态/权限和 OS 替代的原始证据不变。旧集中度 accepted 判断及重开条件不变；PR CI 已通过，但仍须作者批准、正式合并、发布索引与线上生效确认后才能记作修复落地。

**2026-12-18｜Agent 专项复核**

**范围。** 作者提出 Agent 过宽和 AI 系统设计检索需求。本次为事件复核，不改周期游标。输入 [main@cf30337a](https://github.com/MarkTian-Long/marktian-long.github.io/commit/cf30337af8b51b09ae219439fad501c869809f0e)，词典 revision 6（`915df20eb258ae808853ba3cde2c51e2fa62e837`），正式索引 `71aea8e678b90bcde08aa720cb3131425821ce87`。[输入提交部署成功](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/50323406674)。比 12/14 多了 AI 加速与 B 端新品两篇，原 58 条索引记录未变。全量 60 篇按标题、摘要和标注初筛，另逐篇核对 21 篇 Agent 与 23 篇邻近未标文章的论证。正式页批量读取仅市场格局页返回正文，统一以同 ref 的 44 份发布 HTML 核对，未将预览计入。

**TAX-009 维持 `accepted`。** Agent 21/60（35%，产品 7、技术 6、行业 4、商业 3、实践 1），其中 7 篇只有这一个话题，只有《三大工程问题》没有额外分析标签。话题覆盖多个阅读目的，确有区分不足。逐篇问去掉委托执行或围绕它形成的平台后，文章主要问题和关键解释还能否成立。以下 21 篇均建议保留，四个边界例若相关机制退为单纯背景则重开，不按占比删标。

| 发布正文 | 保留依据 |
|---|---|
| [企业多 Agent](posts/multi-agent-work-organization.html) | 岗位委托、执行分工与正式交接相互制约。 |
| [业务价值](posts/agent-business-value-measurement.html) | 复核队列与扩围成本决定代理可接多少任务。 |
| [代付与交易](posts/agentic-commerce-transaction-control.html) | 独立代理跨商家组织交易，抽掉委托主体就改变问题。 |
| [Git 与编程 Agent](posts/agent-scale-git-infrastructure.html) | 边界保留。并发提交和验证改变协作平台设计，普通 Git 教程不命中。 |
| [个人代理](posts/personal-agent.html) | 用户离开后仍要恢复状态、继续履约。 |
| [使用与操作软件](posts/ai-software-operator-shift.html) | Agent 接管操作，改变任务入口与业务对象的关系。 |
| [个人 Harness](posts/personal-harness.html) | 工具权限、上下文路由与状态恢复服务于持续执行。 |
| [动态对齐](posts/alignment-under-change.html) | 边界保留。模型之外的记忆和 Skill 更新能改变后续行为。 |
| [企业纳管](posts/enterprise-agent-governance.html) | 区分单体可变策略与企业统一授权。 |
| [办公竞争](posts/ai-work-system-competition.html) | 边界保留。编程代理向办公执行平台扩张贯穿竞争解释，一般办公整合不命中。 |
| [业务流程与架构](posts/agent-boundary.html) | 用目标、独立状态和授权决定哪些节点需要独立代理。 |
| [WorkBuddy 与 FDE](posts/enterprise-agent-fde.html) | 客户入口、执行状态回流与交付机制共同决定代理产品落地。 |
| [主动请求](posts/ai-arbitration-layer.html) | 发起权转给自主执行者后，多方请求需要仲裁。 |
| [人机边界](posts/human-ai-boundary-shift.html) | 验证反馈决定代理执行到哪一步才需人接手。 |
| [大模型下半场](posts/llm-second-half.html) | 边界保留。代理框架与后训练互供数据和能力，超出训练背景。 |
| [工作流辨析](posts/agent-vs-workflow.html) | 谁决定下一步是定义和应用的核心。 |
| [Manus](posts/manus-agent-analysis.html) | 通用代理的任务边界、失败模式与产品取舍直接相关。 |
| [Harness 工程](posts/harness-engineering.html) | 多步执行需要工具抽象、状态传递和错误恢复。 |
| [三大工程问题](posts/agent-three-problems.html) | 按可靠性、成本与可控性配置路由、检查点和审批。 |
| [开放与封闭](posts/market-landscape-2026.html) | 平台控制代理框架与工具接入，改变第三方产品经济性。 |
| [Skill 系统](posts/skill-system-and-harness.html) | 可复用执行单元如何被识别、调用、跟踪和迭代。 |

**漏标与反例。** [OpenClaw](posts/openclaw-brand-creation.html) 的跨应用执行、工具状态与全权限代价足以支撑补标，沿用 [PR #16](https://github.com/MarkTian-Long/marktian-long.github.io/pull/16) 已有候选，不重复迁移。另 22 篇暂不增 Agent。聊天界面、采购、个人工作、Wiki、科研自加速、金融 POC、业务语义、智能客服、SaaS 护城河、Perplexity、评测、自动科研、硬件、FDE 咨询、数据安全、Claude Design、企业 AI 阶段、记忆系统、技术消亡、RAG、微调与提示工程各有独立问题。例如 [客服链路](posts/llm-customer-service-tech-guide.html) 的固定路由和检索同样能成立，[记忆系统](posts/memory-system.html) 的写入、检索与冲突处理也适用于普通聊天。

**数据检查。** 以当前源码的 `validateSemanticMetadata`、`analyzeHealth` 函数在内存核对索引所需字段，60 条通过，前台标注 1/2/3 项分别为 5/35/20。Agent 集中度 fingerprint 为 `660b04853ca69e3109424234d40e5fd67ce50eef6b8e930beaf73b733c473a3e`。另有技术判断 15/25 和三个空话题信号，留给相应专项处理。未在此只读复核中执行完整源稿与发布 CLI 或正式词义迁移。

- **2026-12-21 周检**：Agent 21/61（34.4%），相对12-18仅分母60→61，成员与词义未变，Astra主问题为模型能力变化，暂不加Agent。OpenClaw补标证据及草稿PR #16未变；保留12-18 fingerprint及原重开条件，不因集中度判错。

- **2026-12-21 作者专项复核（晚于周检）**。维持 `accepted`，不改 Agent 词义。以前次表格为对照，重看固定工作流能否替代自主执行、抽掉代理后哪一步论证失效，再看主要取舍更适合由哪个现有词承接。21 篇中替换两处，另有四篇保留 Agent 并增加第二话题，其余 15 篇保持。调整后 19/61（31.1%），fingerprint `9ae4ec38ef423915d743708b3a5dbd5daf2fc12583d4ae843766adceb88ef6a3`。单一 topic 从 7 篇降至 2 篇。其余按第二话题分为企业AI 5、人机协作 4、产品设计 4、AI系统设计 3、模型能力 1。交易控制和平台格局仍以委托主体、框架控制和生态经济性为主，保留单 topic，未把待定的价值捕获混入本次变更。原重开条件不变。
- Git 和个人 Harness 的旧判断各有依据，但此前把触发变化的因素和读者要作的判断看得同样重。Git 第五节从并发负载推到保留、局部改造和替换成熟系统的条件。把触发负载换成其他高频写入，兼容性、迁移风险和长期成本的判断仍成立。个人 Harness 第四至六节比较上下文按需加载、判断留存和权限，换成固定路由也得处理这些取舍。具体标注见 TAX-012。

### TAX-010｜历史影响审查的可用性迁移与证据边界

- 首次发现／最后核验：2026-11-22；状态：`closed`（实现提交 `2a0d20e`、55 项定向测试及完整 CI run `45036585033` 已核验）。
- 证据：`audit-taxonomy-impact.js` 将 category 的 active/legacy 合并后只比较词条字段，原样在两集合间移动时报告无变化；未提供 before/base-ref/focus 时也可能输出“历史 audit 完成，无需迁移”。前者漏掉新稿可用性的变化，后者把没有比较误说成完成审查。
- 处理：分类集合迁移独立报告 availability_changed，并让完整 metadata 进入候选筛查；无基线且未指定复核范围时明确报告未进行比较及历史影响审查，仅指定 categories 时区分“已准备分类范围候选池”和“未进行词典差异比较”，保留默认只读成功退出。真实相同基线的无变化结论仍保留，tag/topic 状态和词义变更原有的全量筛查不重写。
- 验收／重开：分类双向移动、无比较输入、同内容基线及仅分类筛查均有回归用例；本轮四组相关测试真实通过 55/55，脚本不自动重标文章。若未来新的可用性存储形式绕过影响审查，或无输入再次被报告为完成，按本 ID 重开。

### TAX-011｜价值捕获文章缺少准确话题

- 首次发现：2026-11-09（此前已记录在最近检查）；独立建卡：2026-11-22；最后核验：2026-12-21；状态：`pending_decision`。
- 对象与证据：`ai-innovation-value-capture` topics=[]，发布正文以互补资产、替代选择、交易承诺及融资条件如何决定企业捕获价值为主。现有企业AI、产业史和算力基础设施均不能准确承载主问题；空值有依据，但不代表缺口已解决。
- 候选与边界：可独立评估 topic「价值捕获」，涵盖创造的价值怎样经资产控制、交易与替代选择被分配和持续保留；它不是商业栏目所有文章的默认标签。Agent 交易文是重要历史候选，需判断既有三标签之外是否提供独立信息；SaaS 买与建是采购经济性的相邻反例，不只因出现议价就补标。其他竞争／市场文尚需定向正文核查，不批量迁移。
- 2026-11-30 新证据：agent-business-value-measurement 明确区别创造与捕获、直接引用原文，并在价值兑现章节区分实际经济回报和潜在产能；concepts 已含「价值捕获」。它是候选话题的边界例，主线为部署后的结果归因与增量投资而非交易价值分配；暂不改标，建议在12-07月初抽查一并明确候选词是否涵盖经营兑现，与原文正例、Agent交易文及 SaaS买与建反例比较。
- 2026-12-07 月初复核：建议以主体可持续保留的经济回报形成/分配机制为窄定义，原文正例、Agent交易及Agent市场格局为强候选；业务价值衡量、SaaS买建/护城河、FDE、影视产业、SpaceX估值为相邻反例或边界，不因ROI/竞争/收入字样补标。详细逐篇依据见最近检查；作者未确认，不启用词条。
- 下一步：作者确认候选定义与正反例、逐篇迁移及Agent交易文3项现有标注的取舍；不以尚未多发文章作为暂缓的唯一理由。若启用同名 topic，价值捕获文 concepts 中的精确同名项须同步移除，余下五项仍合规。本轮不改词典与文章。
- **2026-12-07 手工推进（未合并）**：[草稿 PR #16](https://github.com/MarkTian-Long/marktian-long.github.io/pull/16) 已在独立分支提出 active `价值捕获` topic（拟 semantic revision 7）并为明确正例 `ai-innovation-value-capture` 修改严格 Markdown/索引，删除重名 concept。未批量迁移强候选 `market-landscape-2026`、`agentic-commerce-transaction-control`，也未将业务 ROI 等反例硬补；作者尚须确认新定义、强候选取舍与正式合并。原始 `audit-taxonomy-impact.js`、推荐回放与实际部署验收未完成（PR CI 47728226497 已通过），状态继续 `pending_decision`，不得记为 resolved/closed。

- **2026-12-21 增量证据**：已正式发布的 `ai-acceleration-outlook`（12-18专项已记录空topic，HTML blob `8ade08e4cbfdd9365d2bb20ae55bd2b968ca3d99`）第4、5节的稀缺性、客户剩余、替代及回收窗口、持续经济回报构成窄义价值捕获的独立主线。建议将它加入原待作者决策的强正例（原价值捕获、Agent交易、市场格局之外）；现有两个tags可保留，若批准topic，须同步移除同名concept并核对历史推荐，不能自动修改。B端新品的主线为选择竞争方向与验证采购交付，价值捕获相邻而非核心，另记TAX-013。PR #16未合并，待确认后复用并基于最新ref重新审查，不直接推进。

### TAX-012｜AI系统设计的跨文章阅读入口

- 首次发现 2026-12-18，最后核验 2026-12-21，`closed`。12/18 提案为窄义 topic **AI系统设计**。当文章主要解释模型、程序、数据、工具或状态之间如何分配职责、传递信息、约束执行或恢复错误，且能据此比较设计取舍时采用。Agent 关注自主行动者及其系统，模型能力关注模型本身能做什么，产品设计关注用户任务与体验。扩宽三者会混入纯模型评测、交互和竞争文章。退役的「架构设计」是分析标签，本次不恢复旧词。「AI 工程」还会吸纳训练、算力和基础设施，范围更宽。
- 首轮建议仅增补上述记忆系统、Harness 工程、三大工程问题、Skill 系统四篇，保留各自现有词，合计前台标注不超过三项。记忆系统是无需 Agent 的正例，Git 文是反例，其主问题在代管代码的平台负载。客服链路、业务流程与架构、个人 Harness、工作流辨析和业务语义层也有设计内容，但已占两个话题，暂保留现有入口。模型与程序分工稿单独按终稿核定。
- 取四篇实际正文内链，按本次索引调用 `article-runtime.js` 的 `selectContinueReading` 对照回放。只增上述四处时，Harness 工程、三大工程问题与 Skill 的前两项从 Git、动态对齐或大模型下半场换成彼此，记忆系统前三项不变。若另强行把客服的 RAG 换掉，会挤出原来的 RAG 演进推荐。回放只说明排序变化，尚无读者效果数据。
- 未修改词典、正式标注与推荐算法。批准后以变更前 ref 做历史影响审查，逐篇同步适用源稿及索引并复核推荐与部署。暂不批准则保留现有词、concepts 和必要内链，在下次系统设计文章无法通过现有入口被发现时复核。未独立通知，随本次作者审阅反馈。

- **2026-12-21 增量边界**：Astra文以模型能力变化及实证适用边界为中心，虽讨论模型、程序、工具、控制器职责分工，但不是跨文章系统设计的主要研究对象；不纳入首轮四篇迁移，不预先启用候选。12-18建议及待作者决定状态不变。

- **2026-12-21 作者要求细化并全量推进**。启用 [AI系统设计](data/blog-taxonomy.json)（revision 7），沿用先前定义和四篇正例，另外按主对象复核下表的三个边界。不设话题父子关系，不恢复架构设计。原草稿 PR #16 中尚未落地的提案保持独立，未来合并须按当时主分支重新编号和复审。

| 发布文章 | 本次 topics | 逐篇依据与同步范围 |
|---|---|---|
| [记忆系统](posts/memory-system.html) | 产品设计、AI系统设计 | 事实与推断分开，比较会话记忆和分层存储的冲突处理代价。普通聊天同样成立。仅索引。 |
| [Harness 工程](posts/harness-engineering.html) | Agent、AI系统设计 | 提示优化无法代替执行状态传递、工具抽象和错误恢复。仅索引。 |
| [Agent 三大工程问题](posts/agent-three-problems.html) | Agent、AI系统设计 | 比较调用成本、检查点和人工审批，决定由谁处理失败。仅索引。 |
| [Skill 系统](posts/skill-system-and-harness.html) | Agent、AI系统设计 | 执行单元的路由、复用和观测都决定工具能否进入执行过程。仅索引。 |
| [个人 Harness](posts/personal-harness.html) | AI系统设计、人机协作 | 核心是如何把过去的判断带到下一次协作，工具能执行是起点。源稿无严格 frontmatter，仅索引。 |
| [业务价值](posts/agent-business-value-measurement.html) | Agent、企业AI | 除任务重开、人工接管，第 1、3、4 节独立讨论投入基线、部署归因和扩围对旧队列的影响。严格源稿与索引。 |
| [Git 与编程 Agent](posts/agent-scale-git-infrastructure.html) | 技术生命周期 | 解释成熟系统哪部分仍值得保留。替换 Agent，保留工程演进与技术判断。严格源稿与索引。 |

- 前四篇在基线均没有同名 docs/blog 源稿。按历史例外保留原 HTML 和原文。企业纳管、架构拆分、工作流与客服链路仍各有更能定位读者问题的两项入口。动态对齐重在谁批准长期改变，Wiki 讨论企业知识的持续有效性，多模态与 Astra 讨论能力边界。均不因包含系统组件加标。未发布的[模型与程序分工](previews/ai-model-program-division.html)预览先列 AI系统设计，第 3、4 章分别研究自主选路和执行后果，故仍并列 Agent，保留决策框架。正式标注在终稿时核定。
- **推荐回放**。用 61 份发布 HTML 的正文链接调用现行 selectContinueReading，比较原索引、仅首轮四篇和七篇方案。七篇变更使 13 篇的推荐列表内容或次序改变（其中 8 篇未改标）。三篇工程文的前两席均变成彼此，记忆和个人 Harness 的前三席不变，业务价值的前三席转向 FDE、纳管和办公竞争。Git 的两条显式关系不变，新增的第三项是 RAG 演进。技术消亡、微调和提示工程文首项变成 Git，RAG 的第二项也变成 Git，代价是各文原先末位的其他技术对照不再展示。企业部署的三篇相邻文章也会增加业务价值入口。保留这些跨场景比较，不调推荐算法。排名变化不能证明阅读收益。若读者持续找不到同类比较、检索混入仅调用模型的文章或一个次要话题挤掉主要入口，按原 ID 重开。

- **2026-12-21 验收完成**。[变更 07ba9f91](https://github.com/MarkTian-Long/marktian-long.github.io/commit/07ba9f91fdd2d062c3c1f07e4b5f1cc9fd7b8c46) 已逐项回读。词典 blob `b4dc91c3b4b0e528980fa592920e61089ded895e`，索引 blob `21b10fce4136778e8bacab78c8387b1b480e70e2`。[Pages](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/50701435485) 通过 484 项主干测试、61 篇 SEO、RSS、sitemap、llms.txt 与部署。[公网浏览器验收](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/50701700454) 在 390 和 1280 px 宽度检索新话题，均准确返回五篇正式文章。七篇改标与另外八篇推荐有变的页面，逐一对照标注、链接及次序，全部一致。线上的 posts-meta.json、llms.txt 与仓库逐字节一致。预览及四图与候选同源，未进入正式索引、RSS 和 sitemap。独立回顾图按需加载，手机适屏 364×273、桌面 864×648，放大至 1280×960，实测平移、原图链接、收起返回焦点、失败提示及明暗主题。专题随本轮向作者说明，不重置周期通知。

### TAX-013｜一般 B 端软件新产品战略的话题缺口

- 首次信号：2026-12-18（TAX-009专项的三空话题统计）；独立核验：2026-12-21；状态：`reviewing`。对象 `b2b-new-product-advantage`（正式发布HTML blob `fd7aa689ce95c508d90e125bba3fbb320e9dc187`），topics=[]，商业／决策框架。
- 证据：第1至4节依次检查客户缺口、既有积累能否迁移、同等条件可验收差异、采购与重复交付。正文明确方法不只适用于AI软件，质检是例子，不据此贴企业AI；主问题不是用户交互设计，也不同于TAX-011的经济回报分配机制。当前词典无精确topic，保留空值与现有concepts，非非法元数据或强制补标故障。
- 下一步：2027-01-04月初复核一般软件/B端竞争战略的实际聚合需求及正反例；若作者需要独立阅读入口，再集中提交窄义候选定义、历史影响与推荐回放方案，未获确认不启用。若后续没有独立聚合价值，可有依据接受空topic；不以篇数机械定词，不改文章。未预记通知日期。
