# Agent Context Maintenance

<!-- monthly-review: last=2026-08-27 next=2026-09-27 -->

This file owns cross-agent maintenance state for qiuzhi. Both Claude and Codex
should read this file instead of using private memory comments as the only
monthly-review source.

## Monthly review check

At session start:

1. Read the `monthly-review` comment above.
2. Compare today's date with `next`.
3. If today is on or after `next`, remind the user:
   `月度维护已到期（next=YYYY-MM-DD），可输入 /monthly-review 执行。`

The previous Claude private memory marker was:

```text
monthly-review: last=2026-06-16 next=2026-07-16
```

The shared marker was reset on 2026-07-10 so both Claude and Codex now use one
repository-visible schedule.

## 综合维护

ChatGPT「个人网站综合维护」按北京时间每周一 10:00 执行，具体时间和启停以任务设置为准。一次运行负责标签和工程两项检查，分别验收，汇总通知。日常会话的到期提示只作兜底。增长报告、选题、写作和发布仍独立处理。

1. **固定输入**。读取默认分支最新提交，按 `AGENTS.md` 读取项目规范与共享上下文。两项检查共用本轮输入 SHA、完整文章索引和词典、已有维护 PR、最近真正执行全量校验的 Actions 步骤及实际部署。分别记录源码和部署版本。先核实可用环境与权限，已有免费检查可直接使用，不增加付费项目或修改账单。
2. **分开执行**。先确定两项检查的到期范围，再分别按下表执行。同一输入、相同检查条件和覆盖范围的实测结果只取一次，引用证据并补齐差额。失败、权限不足或缺少必读规则时，停止受影响的操作，保留缺口，继续其余可独立验证的部分。任何一项成功都不能替另一项报完成。

| 模块 | 每周 | 加做与补查 |
| --- | --- | --- |
| 标签 | 按[标签台账](../../tools/blog/taxonomy-maintenance.md)对照上次成功基线，更新 TAX 记录 | 每月第一次周检加做语义复核。漏跑或未完成时按 `monthly-next` 补查 |
| 工程 | 按[技术周检](../../.agents/skills/code-health-check/SKILL.md)核查入口、失效链接、sitemap、robots、feed、部署及恢复、全量 CI、公开边界、Skill 登记和副本、异常报告信号与未结 HEALTH 问题 | 每月首次周检或 `monthly-review` 到期时执行[完整月检](../../.agents/skills/monthly-review/SKILL.md)，本月已验收且未再到期则复用。季度架构快照到期或缺验收证据时补做 |

**验收与回写**。使用各模块自己的上次成功基线和问题编号。按下文授权边界执行整改。同一路径由一处汇总修改，写入前复读最新版本，遇并发变更先合并并重验，写后回读 SHA。未核验的写入保留为待验。分别记录覆盖、缺口和下次补查，月检未完成时保留其到期标记，后续周检继续补做。只在全站月检全部必做项实际执行并验收后推进本文件顶部日期。沿用同月维护报告，不另建标签报告或综合报告文件。

**通知**。只在新问题、证据或状态实质变化、整改已验证、到期未完成或执行阻塞时发一份中文摘要。按模块去重，标签沿用原提醒周期和 TAX-008 的一次性记录。无变化静默。先列各模块完成情况，再分列已修复及验证证据、台账更新、未修原因、需要用户决定的选项与影响、阻塞及未覆盖范围。附输入 SHA、相关来源、PR、合并与部署状态。

**合并通知与补查**。摘要首句给出影响和需要决定的事项，再列标签、工程及到期专项各自的已验范围和缺口。按模块、问题编号、影响范围及验证阶段比对上次记录。同一轮只报一次，持续阻塞按原周期简述未完成项与下次核查条件，避免重复粘贴日志。PR 已开、CI 通过、已合并和线上可见分别核实。若提交已前移，撤回旧版本的合并判断，重新核对变更和完整检查。仅改规则或校对文档不推进验收标记。

### Website technical health cadence

The owner has delegated routine technical decisions and authorized
deterministic technical fixes with validation. On 2026-11-29 the owner explicitly
authorized merging routine low-risk technical fixes into main after full CI
passes and review confirms the exact head and scope. Use isolated PRs, check
for concurrent changes, merge only verified revisions, and verify main CI and
actual deployment when applicable. Do not push directly to main.
No automatic changes to credentials, publication/privacy scope,
article positions, taxonomy meaning, CI/CD configuration or deletion of files.
Report-only signals require evidence and classification before remediation.
Prioritize independent open items. Reuse an existing in-scope PR or create a
minimal fix with regression coverage on a separate branch. Leave the PR open
if any required check is missing or fails. Respect the existing human approval
rules for architecture, privacy, and public content. Technical merge authority
never covers a PR containing editorial or taxonomy decisions, even if CI passes.

## Recurring checks

Run both checks after changes to shared agent context, skill policy, repository
ownership, or entry files:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/sync-agent-context.ps1
node scripts/check-repository-policy.js
```

The default mode is read-only. `scripts/sync-agent-context.ps1 -Write` is the
explicit one-way synchronization command for project-owned Skill compatibility
files; it copies from `.agents/skills/` to `.claude/skills/` and never deletes
extra files.

## Maintenance checklist

- Confirm `CLAUDE.md` and `AGENTS.md` both require reading
  `docs/agent-context/*`.
- Confirm durable private-memory lessons have been summarized in
  `docs/agent-context/memory.md`.
- Confirm skill edits were made in `.agents/skills/`.
- Confirm real `.claude/skills/*` directories did not drift from
  `.agents/skills/*` unintentionally.
- Confirm new project rules that affect all development are in `CONVENTIONS.md`,
  not only in private agent memory.
- Confirm project-owned `.agents/skills/` entries are tracked, their
  `.claude/skills/` compatibility files match, and no local-only file is tracked.

## Blog taxonomy maintenance

For blog classification and label maintenance, read
[`tools/blog/taxonomy-maintenance.md`](../../tools/blog/taxonomy-maintenance.md).
It owns the current review checkpoint, recurring-check procedure and historical
issue ledger; `tools/blog/data/blog-taxonomy.json` remains the only vocabulary
source. Read this ledger during blog maintenance or the existing monthly review.
The [combined task](#综合维护) reads the current ledger and applies its notification
rules before composing a single update.

Do not reset the project-wide monthly-review marker after a taxonomy-only check.
Do not create duplicate review files or alter public labels merely to reduce a
statistical concentration signal.


## Technical health issue ledger

This section is the current operational backlog, not another monthly report.
Use stable IDs; update an existing row rather than opening another copy.
Status: open / investigating / candidate / merged / verified / accepted / blocked.
A merged change is not necessarily deployed; close only after the relevant
acceptance evidence is recorded. A test signal is not a confirmed defect.
Record the input ref, source links, actual check coverage, next action and
remaining blockers in each material update. Monthly completion remains
independent of individual issue closure.

Initial baseline: 2026-11-29, [PR #10](https://github.com/MarkTian-Long/marktian-long.github.io/pull/10)
merged as `b4de6a0`. [PR CI](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46216964365)
ran 466 tests (466 pass, 0 fail), 546 tracked-file policy checks, 10 Skill
compatibility checks and a 152-file public build/smoke test.
The [main verification](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46217727437)
ran full repository checks successfully; public build/deployment correctly
skipped because the change did not modify the public artifact.

| ID | Priority | Status | Evidence / next acceptance gate |
| --- | --- | --- | --- |
| HEALTH-001 | P1 | verified | PR #10 added inventory enforcement. At 2026-12-21 input `d0e07b7`, all 11 registered Skills have matching canonical directories and 19 matching compatibility blobs; exact-main run 50710480096 passed 11-Skill compatibility and 724-file policy. Reopen on drift. |
| HEALTH-002 | P1 | verified | PR #11 (`7d9b601`) adds same-origin absolute and directory route regression tests and smoke coverage. Main [run 46218776849](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46218776849) built/smoke-tested 156 public files and deployed successfully. Reopen on resolver regression; this is not a complete external crawl. |
| HEALTH-003 | P1 | investigating | PR #11/#12 improve scope reporting and safe DOM rendering. Historical main [run 49448693206](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49448693206) reports 298 signals: published 106 innerHTML + 152 evidence; repository-only 25 innerHTML + 15 evidence; no workflow injection. Two new evidence matches are in B2B article lines 137–138, explicitly denying publicly available comparative accuracy data and describing an evidence checklist; not confirmed security defects. The prior +1 innerHTML is a fixed literal in article-runtime.js:233. Continue remaining sink-by-sink tracing, not mechanical removal or an assertion of vulnerabilities. |
| HEALTH-004 | P1 | verified | All three travel pages remain explicitly allowlisted direct links, outside homepage tools. Existing Hangzhou add commit `d06308f`, Liyang explicit public release `b31ab8b`, Yichun existing maintenance README confirm historical scope. PR #14 added missing repository-only maintenance READMEs for Hangzhou/Liyang; current tree confirms 14/14 tool READMEs. No changes to public pages, manifest, sitemap or scope. Any new privacy restriction/expansion requires owner decision. |
| HEALTH-005 | P1 | merged | [Lighthouse baseline](https://app.openseo.so/p/f44b21e9-b35a-45e1-bf49-ae4561b73a80/audit?auditId=1560c828-3aa8-462d-b689-1f98f279d089): mobile archive 70, sampled articles 64–85, home 98; external Google Fonts render-blocking. [PR #13](https://github.com/MarkTian-Long/marktian-long.github.io/pull/13) pilots nonblocking font CSS with no-JS fallback in archive and agent-boundary HEAD. Both new browser tests passed at initial candidate; full CI failed a generated-article consistency test when the template changed. Template restored at `4c50b33`; PR #13 merged after full CI and visual review recorded in PR. Compare Lighthouse before expanding scope. No claim of performance gain yet. |
| HEALTH-006 | P2 | merged | PR #13 pilots contrast-specific secondary text and clay text tokens, preserving decorative brand color, and tests computed key text contrast at mobile/desktop in light/dark. Actual loaded-font screenshots and full CI recorded in PR #13; broader accessibility review pending; historical articles not bulk rewritten. |
| HEALTH-007 | P2 | investigating | Main CSS has non-token color candidates; identify actual declarations, legitimate illustration exceptions and generated styles. Make small visual-regression-tested changes, no mass replacement. |
| HEALTH-008 | P2 | investigating | Architecture inventory at `2f227cc`: 550 tracked files; 156 built public files per main run; lockfile v3 with 191 package entries and 7 direct dependencies. `scripts/equivalence/site-matrix.js` retains approved 73-file/49-route snapshot; `prepareSnapshots` explicitly enforces that frozen inventory. Do not silently rebaseline, and do not treat ordinary CI as full-site equivalence. Read-only npm advisory audit blocked by registry DNS in current environment; no clean bill or dependency upgrades claimed. Complete architecture review and an online advisory audit. |
| HEALTH-009 | P2 | investigating | PR #10/#11 add inventory, route resolver, report scope and governance-trigger regression coverage. PR #18 merged as `a96589a25c7d9a09c8281ef002d5c8de138e4d3f` after 482/482 exact-head tests and 181-file public build/smoke; main 484/484, new duplicate-key regression passed, no public source or deployment change. Duplicate publicProjects subfinding verified. Full planned-vs-checked live URL inventory and periodic coverage remain open; previous external crawl reached 50 pages with 26 untested. |
| HEALTH-010 | P3 | open | SEO description/heading signals: distinguish language-specific advisory from errors; generated heads come from site-config/metadata; preserve approved historical bodies, source sync and publication scope. |
| HEALTH-011 | P1 | blocked | December monthly review and overdue quarterly architecture review incomplete; last verified 2026-08-27, next 2026-09-27. On 2026-12-21 Git and live-site DNS failed, registry lookup returned no address and PowerShell was unavailable. Preserve due marker and complete missing checks. |
| HEALTH-012 | P2 | investigating | Prior duplicate Pages artifact incident recovered. Dec 8 [run 48094865742](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/48094865742) failed repository checks on Skill compatibility, so no build/deploy; [48095640323](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/48095640323) recovered 481/481; Dec 14 [49314852531](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49314852531) deployed 189 public files after 483/483. No new deployment failure established. Continue monitoring; no CI config change. |

The weekly task uses this ledger and the current Skills, not a frozen count.
Only notify on new or materially changed evidence, validated fixes, overdue
work or actual blockers. Content, growth and taxonomy retain separate scopes.
A monthly review may retain documented nonblocking debt, but must not
claim checks or visual tests that did not run.


### 2026-11-29 verified remediation checkpoint

- PR #10, #11 and #12 merged. [Combined main run](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46218576750): 471 pass, 0 fail, public artifact smoke and Pages deployment success. Later main `2f227cc` run also passed 471/471, checked 550 tracked files and deployed 156 public files.
- Read-only inventory: the largest public HTML files include service-agent (~166 KB), memory-system (~136 KB) and llm-customer-service-tech-guide (~117 KB). Size alone does not justify decomposition, especially for approved historical articles. Preserve frozen content boundaries. Architecture review remains incomplete.
- No monthly checkpoint reset: advisory network, complete online URL coverage, broader security tracing, visual validation and remaining monthly review steps are not complete.


### 2026-12-07 partial technical health checkpoint

- Input `f840dcd1ba79814dfd840f46356d25b14ed24eb2`; latest [main full CI](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/47960251444) actually executed Node tests (481/481, zero failures), 589-file policy and 10-Skill compatibility; public build and deployment skipped. Latest [actual deployment](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/47958478584) at `5c563b6`: 477/477, 181-file public build, smoke and Pages deployment succeeded. The four subsequent commits change scripts and governance Markdown only. No claim of independent live HTTP verification.
- HEALTH-004: PR #14 merged; tree confirms all 14 tool directories have README and index, with Hangzhou/Liyang documentation repository-only. No scope change by that PR.
- HEALTH-005/006: PR #13 merged; PR records 12 reviewed screenshots (390x844, 1440x900, light/dark) and computed contrast for archive/agent-boundary; current main CI passes. Comparable post-deploy Lighthouse and broader accessibility still pending; no quantified performance gain or sitewide acceptance.
- HEALTH-003: latest full CI reports 296 signals (published 106 innerHTML + 150 evidence, repository-only 25 innerHTML + 15 evidence, no workflow injection match); unchanged from 2026-11-29 latest full run 46276080170. Sink-by-sink tracing remains pending.
- HEALTH-009: `scripts/site-config.js` declares identical `publicProjects` twice; JavaScript silently overwrites the first. Candidate removes only the duplicate declaration and adds a source-level top-level literal key regression to existing search-foundation tests; no semantic or public scope change. Exact head full CI/review required.
- Tree independent inventory: 589 blobs, 10 registered canonical Skills and 15 matching project compatibility blobs; 82 explicitly listed public paths exist; 58 published HTML and metadata records; 68 unique sitemap locs and 21 RSS link elements resolve to tracked pages. robots sitemap reference matches. This is not a full independent public artifact build, link crawl or privacy audit.
- HEALTH-008/011: December monthly review and overdue quarterly architecture snapshot incomplete. Git CLI and live site HTTP DNS failed (could not resolve github.com and marktian-long.github.io); npm audit, local full commands, complete live crawl, same-condition Lighthouse, visual checks, CSS/JS and semantic documentation/Skill review remain unexecuted. Keep monthly marker unchanged.

### 2026-12-14/15 partial technical health checkpoint

- Input `1e7ac1ca3a54b3827b03ba07748838429010d200`; latest actual public deployment `0aaa5b542f552afec4cbf1c5ec62e63d7f8fbec2` [run 49314852531](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49314852531): 483/483, 599 tracked-file policy, 10 Skill compatibility, 189 public files built/smoke-tested and Pages deployment succeeded. Five subsequent pre-merge main runs checked at job level, classification only. Dec 8 Skill mismatch failure and recovery verified.
- PR #18 exact head `7ecdfbdaa38c6e91c56cd0e1063a0baf79b735ac` [run 47973122445](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/47973122445): 482/482 including new regression, 181-file build/smoke. Reviewed all 3 changed files, no review objections or merge conflicts; 26 intervening main commits did not change those files. Merged via PR, no direct main push. [Main run 49448693206](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49448693206) actually ran 484/484, 599-file policy, 10 Skill compatibility. Build/deploy intentionally skipped for identical effective configuration and repository-only changes; latest actual deployment remains Dec 14.
- Tree independently checked: 599 blobs, 10 canonical registered Skill directories, 15 matching compatibility blobs, 14/14 tool READMEs, 73 explicit manifest paths exist, 60 published HTML files/metadata records, 70 unique sitemap locations and 21 feed links resolve to tracked paths, robots references sitemap. Static path checks do not establish live availability or a complete privacy audit.
- HEALTH-003: compare [prior report](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/47960251444/job/147120540587) to [current report](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49314852531/job/151742046637). Only count change +2 evidence matches in `tools/blog/posts/b2b-new-product-advantage.html:137-138`. Read published HTML and Markdown context, no unsupported comparative performance claim established. Other sinks still open.
- Partial architecture inventory: lockfile v3 with 192 entries and 7 direct dependencies; main.js 5 top-level const/let/var declarations, no direct window assignment found by line scan; style.css contains non-token color candidates requiring context and visual checks. Frozen equivalence baseline remains 73 files/49 routes, not rebaselined. Both entry adapters lag the actual image prompting Skill version 1.9 (2026-12-13); align dates with canonical source. The add-tool Skill still advised GitHub Secrets/deploy.yml and omitted the explicit public-manifest gate, contrary to CONVENTIONS and AGENTS. Candidate corrects that checklist, adds noopener to the template, and updates the byte-identical compatibility copy from canonical text. No workflow/credential/public scope changes. PowerShell sync command not executable in current environment; full CI and required sync validation remain merge gates.
- Local `git ls-remote` and site `curl -IL` failed DNS; `npm ping` failed EAI_AGAIN registry.npmjs.org. Independent live HTTP checks (including home/sitemap/robots/feed), full crawl, local project scripts, npm advisory audit, comparable Lighthouse, full accessibility and semantic documentation/Skill/architecture review remain incomplete. Do not close monthly maintenance or change date marker.

### 2026-12-21 partial combined maintenance: engineering checkpoint

- Fixed input [main @ d0e07b7](https://github.com/MarkTian-Long/marktian-long.github.io/commit/d0e07b7f7dcefbb65fa9efd545ff088bd97348ba). [Exact-main full CI](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/50710480096) ran 485/485 tests, 724 tracked-file policy checks, 11-Skill compatibility and blog taxonomy validation (61 metadata / 54 Markdown sources); build/deployment skipped. [Latest actual deployment](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/50704840589) at `f946033b03cfc01898d9ecb0d0ad79218ed72d6a` ran 485/485, built and smoke-tested 252 public files and deployed successfully. The next two commits are research/agent governance changes. Remote runner evidence, not local reruns.
- Static input inventory: 724 tracked blobs, 11 registered canonical Skills and 19 matching compatibility blobs, 14 tool directories with README and index, 79 explicit manifest paths exist, 61 formal HTML files / metadata entries, 71 unique sitemap URLs and 21 RSS link elements map to tracked paths; robots points to sitemap. No independent live HTTP or full public build claimed. Safety report unchanged at 298 signals (published 106 innerHTML + 152 evidence; repository-only 25 innerHTML + 15 evidence; no reported workflow injection). Remaining tracing incomplete.
- PR #25 retained at this checkpoint: prior add-tool checklist corrections, canonical-to-compatibility copy, prior verified checkpoint evidence and entry table dates (image prompting now v1.12, 2026-12-21, not the older 2026-12-13). Preserve main's combined maintenance rules and newly registered daily briefing Skill. Exact candidate-head full CI, review/conflict recheck and PowerShell sync validation remain merge gates. No changes to workflows, credentials, public assets, semantic decisions or publication scope.
- Partial monthly/quarterly inventory: lockfile v3 / 192 package entries / 7 direct dependencies; main.js five top-level declarations, no direct window-property assignment found by static scan; main CSS 47 non-variable color declaration candidates (not confirmed defects). Blog archive contains self-contained light/dark tokens, blog_theme key and prefers-color-scheme. All 11 canonical SKILL.md files fetched for inventory/frontmatter/reference candidates. Complete reference/trigger/function-level review, tool README functional audit, CSS/JS and unused-function review, browser performance/accessibility and npm advisory audit remain incomplete. No monthly report accepted or date marker advanced.
- Local Node v22.16.0; git ls-remote failed resolving github.com. HTTP attempts for home/blog/robots/sitemap/feed all failed DNS (0/5 observed HTTP responses); alternate public web access failed. registry.npmjs.org lookup returned no address; pwsh unavailable. Full local scripts/build, live link crawl and Lighthouse retest not executed. Same-week taxonomy review and author-approved v7 acceptance remain independent; complete current index compared to accepted v7 index: 40 changed records (39 visuals-only; SpaceX summary and visuals, summary matches source and formal HTML), no article count or category/tag/topic changes. No new taxonomy decision or date reset.

### 2026-12-28 partial combined maintenance: engineering checkpoint

- Fixed input [main @ bef64a6](https://github.com/MarkTian-Long/marktian-long.github.io/commit/bef64a6a3a922d649e8f0e061f4a76c8e247a328), 29 commits ahead of the 12-21 engineering baseline. [Latest full main CI](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/51984236987) at `7205d24af2dc740cb8356162694eee1f81463a4c` actually ran 543/543 tests, 742 tracked-file policy checks, 11-Skill compatibility, 61 metadata / 54 Markdown checks, built and smoke-tested 263 public files and deployed. [Latest actual deployment](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/52050792752) at `195237c93a2ed4c851e433ba4f51c68c5932ee30` ran focused 215/215 tests, public build/smoke (263 files) and deployment; full repository suite skipped. [Exact input run](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/52202333393) classified the research-only change and skipped verification/deployment. Remote execution evidence, not current local reruns.
- Deployment recovery: 12-23 [51312802026](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/51312802026) failed historical body integrity on the SpaceX correction; [51343898721](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/51343898721) subsequently passed full checks without deployment, and the later [51778563881](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/51778563881) executed full checks, build, smoke and actual deployment. 12-25 [51778306288](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/51778306288) refused a stale main deployment; 51778563881 recovered. 24 main push runs since 12-21: 22 success, two failures. No workflow edits in this maintenance operation.
- [PR #25](https://github.com/MarkTian-Long/marktian-long.github.io/pull/25) was merged by the repository before this run at `bc0cd7628e9e2164d3e539721d42b9f8897b1ae6`; [candidate CI](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/51960850873) on `6d50aed38a5f91e0143bdbca9c3499032c41f08f` passed repository checks and public build/smoke (259 files). [Merge CI](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/51961138043) actually ran 494/494 tests, policy (736 files) and compatibility; no deployment was needed. Latest add-tool canonical retains credential/public scope prohibition, explicit manifest/build gate and noopener after subsequent UI guidance changes. No evidence of the required PowerShell sync execution or explicit prior review was found; do not retrospectively claim complete acceptance or that this operation merged it.
- Static input inventory: 742 tracked blobs; 11 registered canonical Skills and 19 byte-identical compatibility files; 14 tool directories with README/index; 90 explicit manifest paths exist; 71 unique sitemap URLs and 21 RSS link elements resolve to tracked paths; robots points to sitemap. This is not independent live HTTP or a full build. [Latest full CI safety report](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/51984236987/job/160727613772): 310 signals vs 298 (published innerHTML 120 vs 106, evidence 149 vs 152; repository-only innerHTML 26 vs 25, evidence 15 unchanged). Incremental innerHTML counts: ESOP app +9, stock app +2, service-agent HTML +1, ASCI workspace +2; service-agent generator +1 repository-only. Read selected changed sinks and data origins (including ASCI manifest replay and escaped history reason); no new confirmed exploitable defect from that partial trace. Further sink-by-sink tracing is needed; do not remove report-only hits mechanically.
- Monthly/quarterly: existing marker last=2026-08-27 next=2026-09-27 remains overdue; no December monthly report or completed quarterly acceptance evidence. Inventory and CI evidence above are partial. No local full scripts/build, independent live crawl (0/5 observed HTTP responses: home/blog/robots/sitemap/feed), npm advisory audit, comparable Lighthouse, complete accessibility, Skill reference/function/trigger, CSS/JS or architectural review. Local GitHub/site/registry DNS unavailable; Node v22.16.0 available, PowerShell unavailable. Continue those checks independently on the next round; do not advance completion dates.
- Taxonomy is separately recorded in its existing ledger: index and dictionary unchanged vs 12-21 engineering input; 61 formal entries, revision 7. No editorial or taxonomy changes. This checkpoint is a ledger-only candidate, not a verified main write; full exact-head CI, required shared-context sync and review remain gates.
