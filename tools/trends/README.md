# 热点快照

热点快照 v2 是一个可追溯的 AI 信号研判台。它把五个平台的榜单记录成带来源、观察时间、指标口径、行动分类和编辑判断的静态快照，不把静态数据伪装成实时热度。

## 页面能力

- 统一工作流：`1 信源 → 2 信号 → 3 分析 → 4 方法`，本页是第 2 步。左上角可返回主页工具区。
- 快照状态：`本期`、`建议复核`、`历史快照，不代表当前热度`；状态按运行日动态派生，旧 JSON 的持久状态不因日期变化阻断页面。
- 信号视图：按 `持续关注`、`横向对比`、`评估落地`、`继续深挖` 筛选。各板块显示匹配条数，切换板块保留行动条件，零匹配时可清除筛选并留在当前板块。核心信号按 `featured_id` 在原榜单内标注一次，遵循相同的筛选规则，排名保持来源顺序。
- 指标和出处：标题链接使用信号的 `url`。每条指标单独展示数值、类别、定义、限制和 `as_of` 日期，“指标来源”链接使用该指标的 `source_url`。外部链接可能指向已更新的页面。
- 判断视图：每条信号展开“变化、证据、影响、不确定性、下一步”，深挖信号还必须提供下一研究问题。
- 来源账本：优先列出当前板块，保留每个平台的介绍、排名依据、来源链接、来源记录日期和快照观察日期。返回信号时保留筛选和已展开的判断。
- 键盘操作：视图和板块均可用 Tab 聚焦、回车选择，也可用左右方向键切换，Home / End 跳到首项或末项。
- 错误态：数据不存在、JSON 无效、空板块都会显示可重试的错误信息。

页面只通过本地 HTTP 读取 JSON。直接用 `file://` 打开时，浏览器可能阻止 `fetch`，请使用任意本地静态服务器。

## v2 数据契约

公开 `tools/trends/data/trends.json` 必须满足 `tools/trends/contract.js`：

- 快照元数据：`contract_version`、`snapshot_id`、`snapshot_status`、`as_of`、`observed_at`、`reviewed_at`、`collection_mode`、`verification_level`、`review_scope`、`facts_verified_at`、`featured_id`。
- 板块：稳定 `id`、标题、图标、简介、`ranking_basis`、来源对象和非空 `items`。
- 来源：稳定 `id`、名称、HTTPS `url`、`as_of`。
- 信号：稳定 `id`、`rank`、标题、摘要、具体 HTTPS `url`、`source_id`、`observed_at`、`verification_level`、行动分类、指标和判断。
- 指标：`label`、`value`、`definition`、合法 `kind`、`as_of`、HTTPS `source_url`、`caveat`。
- 判断：`change`、非空 `evidence`、`impact`、`uncertainty`、`next_step`；包含 `deep_dive` 时还需要 `next_question`。
- 方法：`evidence_policy` 必须说明判断中的 `evidence` 是来源摘要/历史观察记录，还是有明确日期的事实核验记录；摘要复制品不能被标作独立事实证据。

复核状态必须把流程阶段写清楚：

- `review_scope=structure_only` 必须同时使用 `collection_mode=structure_checked`、`verification_level=structure_checked`，表示只完成结构与编辑字段检查，`facts_verified_at` 必须为 `null`；条目也必须是 `structure_checked`。
- `review_scope=facts_verified` 必须同时使用 `collection_mode=manual_fact_reviewed`、`verification_level=manual_fact_reviewed`，且每条信号都逐条完成事实核验并填写 `facts_verified_at`；只有这一状态可以进入公开写入。
- 候选数据使用 `collection_mode=candidate`、`verification_level=candidate`、`review_scope=candidate`，只能进入结构复核队列，不能直接发布。

`manual_fact_reviewed` 只代表存在逐条事实核验日期，不能用作结构检查的别名；旧的 `manual_reviewed` 状态不再是合法 v2 状态。当前历史快照是 `structure_checked` / `structure_only`，不是本轮事实核验结果。

不接受 `javascript:`、`data:`、HTTP 链接、榜单根页面、重复 URL、占位文本或未复核记录。顶层、来源、条目和指标日期不得晚于运行日；来源、条目和指标也不得晚于快照观察日期，快照日期不得晚于复核日期。日期按 UTC 日历计算，0–7 天为本期，8–30 天建议复核，超过 30 天为历史快照。

## 数据更新边界

默认命令只校验，不抓取、不写入：

```bash
cd scripts
node fetch-trends.js --check
```

需要把过期数据当作失败时，显式使用 freshness gate：

```bash
node fetch-trends.js --check --freshness
```

自动抓取只生成候选，候选文件必须落在 `build/candidate-site/`，失败板块保留诊断且不补占位条目：

```bash
node fetch-trends.js --discover --candidate ..\build\candidate-site\trends-candidate.json
```

候选元数据必须和实际采集器一致：GitHub 与 Product Hunt 使用各自的来源页面；HN 使用官方 `Top Stories` API 的返回顺序，并展示 story 的 `Points`；“出海 AI”只从 GitHub Trending 筛选；“国内 AI”只从 36Kr AI 频道整理。没有采集的媒体不会写入候选来源声明。

完成候选的结构检查，并逐条复核来源、时间、指标、行动和判断事实后，才允许写入 `tools/trends/data/`。公开写入必须使用 `review_scope=facts_verified`、`collection_mode=manual_fact_reviewed`、`verification_level=manual_fact_reviewed` 和非空 `facts_verified_at`；仅结构检查的快照会被写入门禁拒绝。写入前会再次验证完整 v2 契约，写入命令不联网：

```bash
node fetch-trends.js --write --input ..\build\candidate-site\trends-reviewed.json
```

如需测试其他公开目标，`--target` 也只能指向 `tools/trends/data/` 下的文件。候选目录或仓库外路径会被拒绝。写入前先完成路径校验、JSON 校验和事实复核状态校验，失败不会创建目标文件。

路径参数按 `scripts/` 当前工作目录解析。相对路径和绝对路径都可以使用，只要解析后的目标仍严格位于对应边界内；路径中出现 `..` 本身不构成逃逸，解析后真正落到边界外才会拒绝。`--candidate` 和 `--input` 的边界是 `build/candidate-site/`，`--target` 的边界是 `tools/trends/data/`。所有门禁通过后才会在目标同目录写临时文件并原子重命名，异常会清理临时文件并保留原目标。

## 当前快照限制

仓库内当前公开快照的 `as_of` / `observed_at` 是 `2026-05-19`，页面在 `2026-08-30` 显示“历史快照，不代表当前热度”。页面将其标成“本轮仅结构检查；历史事实未重验”：`reviewed_at=2026-08-30` 只表示契约和结构字段复核日期，`review_scope=structure_only`、`collection_mode=structure_checked`、`verification_level=structure_checked`、`facts_verified_at=null` 不表示事实已人工核验。历史记录中的数值、排序、事实和因果判断不能当作 2026-08-30 的当前事实。

来源排名只说明对应平台当时的排序或互动口径，不等于跨平台热度、用户留存、市场规模或因果结果。下一轮更新应保留可追溯的具体条目链接、来源日期和核验说明。

## 文件结构

```
tools/trends/
├── index.html        # 页面结构与操作区样式
├── app.js            # 安全 DOM 渲染、工作流视图和交互
├── contract.js       # v2 契约、URL 边界和 freshness 纯函数
├── data/
│   └── trends.json   # 公开快照；当前为仅结构检查的历史观察记录
└── README.md
```

页面通过相对路径加载 [信息工具公共样式](../../assets/css/information-tools.css)，使用本地字体。预览时以网站根目录提供静态服务，保留公共样式和四步导航的相对路径。

相关测试：

```bash
cd scripts
node --test trends-depth.test.js
node --test trends-depth.browser.test.js
```

浏览器测试拦截外站请求，使用固定时钟覆盖 `2026-08-30` 正常交互，以及快照观察日后的第 7、8、30、31 天状态。回归包括核心信号去重、组合筛选与空态恢复、键盘焦点、判断展开、指标与板块来源日期不同、账本往返、窄屏阅读，以及空板块、404 和无效 JSON 的重试。启动器优先使用 `PLAYWRIGHT_EXECUTABLE_PATH`，未设置时在 Windows 本机 Edge 路径中寻找 `msedge.exe`，最后才回退到 Playwright bundled Chromium。
