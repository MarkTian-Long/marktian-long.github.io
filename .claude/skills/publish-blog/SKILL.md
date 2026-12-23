---
name: publish-blog
description: Blog 候选预览、授权后的公开预览及正式发布执行入口，复用唯一 Markdown、正式模板、图片契约与隔离构建；正式发布覆盖 metadata、HTML、搜索资产、审查、推送及线上验证。用户要求准备图文预览、部署预览、发布博客或继续未完成的发布时使用。
type: workflow
---

# 博客预览与发布

将“发布完成”定义为：源稿和生成资产已提交，远端分支已同步，线上文章返回 200 且标题正确，并已验证它可从博客目录中按预期被发现；若处于 RSS 最新条目范围，还需验证订阅入口。任何无法实际检查的环节都应标记为未验证，不能只凭构建成功宣称完成全部验收。

## 0. 按任务分流

先从 `tools/blog/governance/README.md` 读取当前阶段规范。此 Skill 执行生成与发布，不替代 SOP 的大纲、写作前认知反馈、正文审校和认知验收。

- **内部候选预览**：读取 `blog-preview-release-spec.md`，运行 `node tools/blog/build-preview.js --source drafts/blog/<slug>.md`；检查通过后加 `--write --out build/candidate-site/blog-preview/<slug>` 生成隔离候选。入口自动执行首图检查、派生 metadata、复用正式模板与公开资源。不要调用 `sync-post-metadata.js --write`，也不将 draft 加入正式索引。无理由跳过首图不受支持；既有例外的理由和证据参数按预览规范处理。完成当前可执行的构建与验收后，报告具体结果；内部准备不需要正式发布授权。
- **公开预览**：先完成上述候选和当前阶段验收，再核对作者是否已明确授权这次公开预览。授权覆盖时沿用，将同一候选页面及必要图源部署到稳定预览地址，按精确白名单登记；保持 noindex、未发布标识及正式索引隔离。只报告实际完成的部署、线上和视觉结果，不自动进入下面的正式发布步骤。
- **正式发布或已发布文章维护**：按以下章节执行；新文必须有正式发布授权，公开预览授权不能替代。纯局部维护按实际影响范围校验，不虚构新的写作或发布批准基线。

## 1. 预检

1. 按 `AGENTS.md` 顺序读取共享上下文，再从 `tools/blog/governance/README.md` 定位当前阶段规范，读取 `tools/blog/README.md`、`tools/blog/WRITING_GUIDE.md` 和 `docs/repository-policy.md`；从预览晋升时另读 `tools/blog/governance/blog-preview-release-spec.md`。
2. 确认当前文章只有一个 GitHub 工作稿，并已取得本次正式发布授权；公开预览授权不能替代正式发布授权。未发布文章可以位于 `drafts/blog/<slug>.md`；迁移前记录作者确认稿对应的完整 40 位 Git commit，再将唯一当前稿迁移为 `docs/blog/<slug>.md`，在同一发布变更中删除对应 draft，避免双版本。从最终文件名取得 kebab-case `slug`；批准稿与正式稿按第 3 节执行同源检查。
3. 运行 `git status --short --branch`、`git diff --name-only` 和 `git diff --cached --name-only`。保留用户已有改动，只处理本次文章相关文件。
4. 读取 `tools/blog/data/posts-meta.json`。使用 JSON 解析处理元数据，不做字符串拼接。
5. 判断恢复点：
   - 若文章已在本地提交且分支显示 `ahead`，核对最新提交包含本次文章及第 3 节必需验证的实际结果，再进入“推送 HITL”；缺少验证时只补相应检查，不重复生成或创建空提交。
   - 若本地与远端已同步，直接进入线上验证；线上也已通过时，只补齐本次尚未完成的统一规范复盘，再报告完成。
   - 只有文章资产缺失或存在真实内容差异时，才继续生成、验证和提交。
6. 新文章必须有严格 frontmatter；从 `drafts/blog/` 晋升时，确认稿必须与 `--approved-ref` 指定的完整 40 位 Git commit 逐字一致。图源和正文不得在发布迁移中擅自修改。完成图源准备后统一运行 `node tools/blog/publish.js --slug <slug> --approved-ref <已确认稿完整40位SHA> --prepare`；需要先检查执行计划时附加 `--dry-run`。该编排器负责 metadata 与 inline visuals 同步、正式 HTML、SEO/RSS/sitemap、旧预览跳转、draft→docs 迁移、批准稿等价检查、博客发布专项检查（`scripts/check-blog-release.js --release`）和 public-dist 构建/Smoke Test。它只准备工作树，不执行 git commit 或 git push。历史源稿若已有 `publish_handoff`，仅为兼容旧路径；新文章不得使用 handoff 或 `body_link_only`。
7. 真正执行材料检查或活人感审校时，读取 `.agents/skills/blog-human-writing/SKILL.md` 与当前阶段对应的 `references/`；该目录是长期权威源。已安装入口和 `.claude` 副本仅作运行/兼容用途，冲突时以 `.agents` 为准。统一规范沉淀复盘在第 5 节的实际发布验证完成后执行。

## 2. 生成发布资产

1. 读取最终 Markdown 的 frontmatter、H1、summary blockquote 和正文。Codex 只验证：category/tags/topics/concepts/share_quote/relations 均符合 `blog-taxonomy.json`，share_quote 在正文存在，H1/blockquote 与同步结果一致，slug/url 派生正确。不得改 category、创造或替换 tag/topic、追加 concepts、另造 share_quote，或从相似度/正文链接/推荐位推断 relations；冲突必须 fail。
2. 确认 metadata 包含 `slug/date/title/summary/share_quote/tags/topics/concepts/category/url`，且 `url` 为 `posts/<slug>.html`。已有文章保留 date 和 visuals；新文章由同步命令赋予实际 YYYY.MM。不要人工编辑这些语义字段。
3. 读取写作阶段已有的视觉规划和图源，在最终内容与元数据评审完成后、生成 HTML 前完成资产处理和验收；不把正文配图首次决策推迟到发布阶段：
   - 正文配图按 `tools/blog/VISUAL_GUIDE.md` 规划和登记；新文章的独立开篇首图必选，适用范围、位置及历史兼容按该视觉规范执行，OG 分享图不能替代。其他正文图按阅读任务选择，不因有图自动删正文。只有历史无图文章或作者明确确认的首图例外，在确无其他图片时才可省略 `visuals` 并使用默认分享图。
   - 按表达目的选工具：正文概念/场景插图和封面先按 `tools/blog/IMAGE_GENERATION_WORKFLOW.md` 的生成前必要性门槛判断是否调用生图；精确结构、数值与连线优先用可编辑 SVG/HTML 等确定性制作；截图取可核实原始来源。生成示意不充当数据或真实截图。内置生图不索取 API key，外部 CLI/API 回退须经用户明确选择。
   - 按 `tools/blog/VISUAL_GUIDE.md` 检查图源、文字、数字和关系，再看实际页面效果；生成式候选最多进行一次针对明确缺陷的定向修订，不生成开放式候选批次。该次数不限制确定性图形修错；未通过语义或阅读验收时必须修复、换表示或如实暂停，不能以修订次数耗尽作为通过依据。
   - 将选中的候选复制到 `build/blog-image-work/<slug>/`，不得只留在 Codex 的生成图片目录。记录每张最终图使用的完整 prompt 和生成模式。
   - 仅为实际需要的封面或正文图运行对应命令；正文图使用唯一、描述性的 kebab-case `name`：

     ```powershell
     node scripts/prepare-blog-image.js --slug <slug> --role cover --input build/blog-image-work/<slug>/<cover-candidate>
     node scripts/prepare-blog-image.js --slug <slug> --role inline --name <descriptive-name> --input build/blog-image-work/<slug>/<inline-candidate>
     ```

   - 将最终路径、尺寸、alt、caption 写入该文章的 `visuals`；声明的封面由生成器从元数据渲染，正文图同时按 `tools/blog/WRITING_GUIDE.md` 的 Markdown 图片语法放到确有解释价值的位置。
   - 生图或资产准备失败时，修复、采用权利明确的真实素材或确定性表示，仍不能满足首图要求则暂停并报告缺口，不能默认改成无图发布。需要改变已经确认的正文或图源时，回到同一稿件的相应审校与确认节点，不在发布迁移中擅自删图或换图。
4. 新文章的正式 HTML、SEO、RSS、sitemap 和旧预览跳转由 `tools/blog/publish.js` 在同一准备批次生成。不要再分别手动调用 metadata、HTML 和搜索资产写入命令；单项维护或已发布文章局部更新仍按实际影响范围调用底层脚本。

6. 不批量用旧 Markdown 覆盖历史文章 HTML，也不为 legacy 清单中的文章补图。交接脚本若改写了无关 metadata 的格式，先恢复这些无关差异，再继续生成；只保留本文章条目、关系和交接块剥离的真实变化。生成器触碰但 `git diff --name-only` 不显示的文件属于换行符状态，不纳入提交。
7. 生成器模板或搜索资产逻辑变更时，先运行对应 `--check` 与 contract fixture；除本次文章明确产物外，不得以写入模式批量重生历史 HTML。写入前先核对目标文件和既有公开页面 diff。

## 3. 验证与提交

新文章使用 `tools/blog/publish.js` 时，脚本已经执行批准稿一致性、博客发布专项检查、搜索资产检查和 public-dist 构建/Smoke Test；不要无条件重复运行同一批确定性检查。脚本完成后仍需人工复核实际 diff、文章 HTML 的 SEO/图片/链接和本地 HTTP 页面，并完成适用的桌面/移动与深浅主题视觉检查。若脚本中途失败，先检查工作树状态与具体失败项，只补执行缺失步骤，不盲目重跑或覆盖已有构建产物。

底层发布命令仍适用于局部维护或需要单独排查的情况。从 `drafts/blog/<slug>.md` 迁移发布时，批准稿等价检查由编排器调用；独立排查时使用：

```powershell
node scripts/check-blog-release-equivalence.js --approved-ref <已确认稿的完整40位commit> --slug <slug>
node --test scripts/blog-release-equivalence.test.js
```

该检查逐字核对批准稿与正式稿，并核对图片字节，只允许规定的路径迁移和换行符规范化。缺少确认 commit 时按权限取得该明确版本，不能用最新 main 冒充；检查器未覆盖的路径或图片例外，按预览发布规范记录差异并人工核准，不修改允许范围来通过检查。历史文章原位维护不要求虚构 draft 批准基线；同源检查不替代下面的发布校验，也不会自动发布。

**新文章通过 `tools/blog/publish.js` 准备时，上述确定性检查已经在同一批次执行，不要再次手工重复。** 编排器运行 `node scripts/check-blog-release.js --release`，覆盖 taxonomy、图片资产、搜索/SEO/RSS、Continue Reading、精选文章、历史正文保护、repository policy 和博客专项 Node tests；随后构建并 Smoke Test public-dist。全仓 `check-all` 仍用于脚本、模板、运行时、部署和安全边界等工程变更，不再因单篇文章内容发布重复执行。若脚本失败，只修复失败项并重跑受影响阶段；不要因为流程清单列出了命令，就无条件再跑第二遍。局部维护、脚本排查或编排器不可用时，按实际变更范围执行以下底层检查；taxonomy audit 仍只在本次实际修改 taxonomy 真源时触发。
只有本次发布/维护实际修改了 `tools/blog/data/blog-taxonomy.json`，才运行：

```powershell
node tools/blog/audit-taxonomy-impact.js --base-ref <真实的 taxonomy 变更前 git ref>
```

普通文章发布不得要求 taxonomy base ref，也不得运行带 placeholder 的 audit 命令。taxonomy 语义变更的审计必须给出真实、可由 Git 解析的变更前 ref；在检查和候选准备完成前，不得自动修改任何历史 metadata。

然后：

1. 检查新 HTML 包含正确标题、canonical、description、JSON-LD、OG/Twitter 图片元数据与完整正文；按 `tools/blog/VISUAL_GUIDE.md` 核验新文章首图，并核对已声明的正文图。页首封面与 OG 分享图按是否声明 `visuals.cover` 处理：已声明时核对封面及对应分享图；未声明时不渲染页首封面并使用全站默认 OG 图，与正文首图是否存在独立。
2. 对新增文章检查发现入口：`posts-meta.json` 的月份必须从新到旧；最新月份的新文应在博客目录首页的普通归档区或精选区被找到（不强制重复显示）；相应分类、标题与链接必须正确。若它位于 RSS 最新 20 篇范围，还应检查 `feed.xml` 包含该文且顺序正确。只检查 Markdown/HTML 文件存在、搜索资产和元数据彼此一致，不足以证明读者能找到新文章。此项排序与发现契约以 `tools/blog/WRITING_GUIDE.md` 为准。
3. 确认新图片进入 public-dist，`build/blog-image-work/` 候选没有进入；若输出目录已经存在且非空，改用新的显式同级目录，不隐式删除或覆盖。
4. 通过本地 HTTP 服务打开真实文章；在受影响的桌面/移动视口完成一次页面复核。如使用图片，再在明/暗主题下检查图片加载状态，并模拟一次图片加载失败，确认裁切、层级、间距、alt 回退、溢出和目录碰撞均正常。
5. 执行项目要求的 review。若本次 diff 只有内容、metadata 和生成资产，没有运行时、模板、CSS、JS、生成器、部署或安全边界改动，则完成主窗口 staged diff 审查和确定性检查，不让 delegated adversarial Agent 阻塞发布；其他情况执行完整 review。若 delegated review 被启用，等待上限为 60 秒，超时记录为“未完成”并继续，不重复轮询。
6. 只暂存 Markdown、文章 HTML、元数据、最终图片、真实发生内容变化的搜索资产，以及为支持该文章所需的生成器修复；不得暂存候选图或临时 public-dist。
7. 运行 `git diff --cached --check` 和 `git diff --cached --stat`，再按 `docs: <描述>` 提交。若检查后只发生格式修正，先重新确认 staged diff，再只重跑受影响的检查，不重复整套无关 QA。

## 4. 推送 HITL

`git push` 是危险操作。展示目标远端、分支和提交 SHA，核对已有明确授权是否覆盖本次目标与变更范围；已经覆盖时沿用授权，不重复询问。尚未获得该范围授权时必须等待用户确认，未经确认不得推送，禁止 force push。

确认后先尝试：

```powershell
git push origin <branch>
```

失败时按顺序处理：

1. 若直连 `github.com:443` 超时或重置，检查 `git status --short --branch`，确认提交仍为 `ahead`。
2. 探测本机代理。`127.0.0.1:7897` 可用时，先用相同临时代理执行 `git ls-remote origin HEAD`。
3. `ls-remote` 成功后，用临时代理推送，不修改全局 Git 配置：

   ```powershell
   git -c http.proxy=http://127.0.0.1:7897 -c https.proxy=http://127.0.0.1:7897 push origin <branch>
   ```

4. 若代理读取成功但 push 无输出退出，或 Git Credential Manager 报 `wincredman` 无法持久化凭据，请求用户批准系统级执行后重试同一命令。不得改用明文凭据存储、在聊天中索要 Token，或自动修改全局 Git 配置。
5. 若授权审查在命令启动前报 `Unknown parameter: input[...].namespace`，停止重复推送。说明这是 Codex 授权通道故障，建议重启 Codex 并以本仓库为工作区恢复；恢复后从状态核对继续。
6. 未配置 SSH key 时不自动切换 SSH。

### 已发布文章的定向修订

- 普通自动部署使用 GitHub Pages 成功部署回执与相符的 Actions 发布作业里的实际发布 commit 作为累计比较基准，而不是简单复用上一条 push；无可核验基准、非祖先版本或历史 HTML 正文变化时停止，不能通过混入工程文件、修改检查器、补写提交或伪造审批记录来发布。
- 已获作者明确批准的历史文章修订沿用原有 GitHub Actions 手动发布入口。先核对实际 Pages 基准 SHA、当前 main 目标 SHA、两者之间完整的文件差异及历史正文变化名单；比对作者批准的**准确版本与完整范围**，若包含任何其他尚未批准的变更或基准已变，停下来重新确认。不要把发布失败后当前 main 当作已发布基准。
- 在上述确认覆盖后、执行手动 Run workflow 时选择 main，填入已核对的 `expected_base_sha`、`expected_head_sha`（完整 40 位 SHA）与 `expected_historical_slugs`（历史 HTML 正文变化的精确 slug 列表，以逗号分隔；无变化则空）。这些输入只校验版本和声明范围，**不等于作者审批**，必须另有真实授权。执行全量检查、构建、Smoke Test 和线上核验；过时目标不得重新部署。未配置独立人工审查机制时，自动修订豁免仍关闭。其他既有人工全量运维发布也需要填入这两个准确 SHA；无历史正文变化时 slug 留空。

## 5. 远端与线上验证

1. 确认 `git status --short --branch` 不再显示 `ahead`。
2. 确认 `git log -1 --oneline --decorate` 同时显示 `HEAD -> <branch>, origin/<branch>`。
3. 用 `git ls-remote origin refs/heads/<branch>` 确认远端 SHA 等于本地 HEAD。
4. 从 `scripts/site-config.js` 和元数据 URL 组合线上地址。
5. 等待 GitHub Pages 刷新并请求文章 URL，确认 HTTP 200 且响应包含文章唯一标题。代理环境下可为 Node 临时设置 `NODE_USE_ENV_PROXY=1` 与 `HTTPS_PROXY=http://127.0.0.1:7897`；不得写入项目配置。
6. 打开线上博客目录并核验该文实际可被找到：普通归档首页或按规则配置的精选区、对应日期与分类、点进文章的链接；同时验证该文应进入的 RSS 条目。前端分页和订阅源顺序均须以当前线上结果为准，不能只凭文章直链 200 或仓库中 JSON 已更新宣称可发现性通过。因浏览器、网络或缓存限制无法验证时如实标记待验。
7. 页面尚未刷新时最多重试 3 次，每次间隔约 20 秒，并向用户报告进度。
8. 实际发布与线上验证完成后，按 `tools/blog/governance/blog-sop.md` 执行一次规范沉淀复盘；已有本次复盘结果时不重复执行。只将本轮验证过、跨文章可复用且职责明确的问题更新到对应真源；未完成发布验收时不预记复盘或发布成功。

## 6. 完成报告

报告提交 SHA、远端同步状态、线上文章链接、目录可发现性、RSS 核验及规范复盘结果；如使用图片，再报告每张图的最终公开路径、完整最终 prompt、生成模式，以及图片/生成器/SEO/public-dist/视觉检查结果。只完成生成、commit 或 push 中的一部分时，明确说明剩余步骤，不得声称“已发布”；目录未核验时不得声称“已在首页正常展示”。
