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
| HEALTH-001 | P1 | verified | Unregistered canonical Skill now fails repository policy; 10 registered/mirrored; PR #10 and main checks passed. Reopen on inventory drift. |
| HEALTH-002 | P1 | verified | PR #11 (`7d9b601`) adds same-origin absolute and directory route regression tests and smoke coverage. Main [run 46218776849](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46218776849) built/smoke-tested 156 public files and deployed successfully. Reopen on resolver regression; this is not a complete external crawl. |
| HEALTH-003 | P1 | investigating | PR #11 splits published/repository-only findings; PR #12 (`b4cf9bf`) uses canonical article paths and DOM text/attribute APIs, with malformed metadata regression. Main deployed successfully, 471/471 tests. Latest report: 296 signals (published 106 innerHTML + 150 evidence; repository-only 25 innerHTML + 15 evidence; zero workflow injection matches). Continue sink-by-sink tracing, not mechanical removal or a claim of 295 vulnerabilities. |
| HEALTH-004 | P1 | verified | All three travel pages remain explicitly allowlisted direct links, outside homepage tools. Existing Hangzhou add commit `d06308f`, Liyang explicit public release `b31ab8b`, Yichun existing maintenance README confirm historical scope. PR #14 added missing repository-only maintenance READMEs for Hangzhou/Liyang; current tree confirms 14/14 tool READMEs. No changes to public pages, manifest, sitemap or scope. Any new privacy restriction/expansion requires owner decision. |
| HEALTH-005 | P1 | merged | [Lighthouse baseline](https://app.openseo.so/p/f44b21e9-b35a-45e1-bf49-ae4561b73a80/audit?auditId=1560c828-3aa8-462d-b689-1f98f279d089): mobile archive 70, sampled articles 64–85, home 98; external Google Fonts render-blocking. [PR #13](https://github.com/MarkTian-Long/marktian-long.github.io/pull/13) pilots nonblocking font CSS with no-JS fallback in archive and agent-boundary HEAD. Both new browser tests passed at initial candidate; full CI failed a generated-article consistency test when the template changed. Template restored at `4c50b33`; PR #13 merged after full CI and visual review recorded in PR. Compare Lighthouse before expanding scope. No claim of performance gain yet. |
| HEALTH-006 | P2 | merged | PR #13 pilots contrast-specific secondary text and clay text tokens, preserving decorative brand color, and tests computed key text contrast at mobile/desktop in light/dark. Actual loaded-font screenshots and full CI recorded in PR #13; broader accessibility review pending; historical articles not bulk rewritten. |
| HEALTH-007 | P2 | investigating | Main CSS has non-token color candidates; identify actual declarations, legitimate illustration exceptions and generated styles. Make small visual-regression-tested changes, no mass replacement. |
| HEALTH-008 | P2 | investigating | Architecture inventory at `2f227cc`: 550 tracked files; 156 built public files per main run; lockfile v3 with 191 package entries and 7 direct dependencies. `scripts/equivalence/site-matrix.js` retains approved 73-file/49-route snapshot; `prepareSnapshots` explicitly enforces that frozen inventory. Do not silently rebaseline, and do not treat ordinary CI as full-site equivalence. Read-only npm advisory audit blocked by registry DNS in current environment; no clean bill or dependency upgrades claimed. Complete architecture review and an online advisory audit. |
| HEALTH-009 | P2 | investigating | PR #10 and #11 add inventory, route resolver, report scope and governance-trigger regression coverage. Main verified 471/471 and public artifact smoke/deployment. Remaining: duplicate site-config key candidate, full planned-vs-checked online URL inventory and periodic checks; previous external crawl reached 50 pages with 26 untested. |
| HEALTH-010 | P3 | open | SEO description/heading signals: distinguish language-specific advisory from errors; generated heads come from site-config/metadata; preserve approved historical bodies, source sync and publication scope. |
| HEALTH-011 | P1 | blocked | Full November monthly review not completed; last verified 2026-08-27. Complete all required checks, document open issues and blockers; do not reset marker early. |
| HEALTH-012 | P2 | investigating | One duplicate Pages artifact incident, followed by successful deployments including runs 46218576750 and 46218776849. Monitor recurrence and record attempt/concurrency evidence; no workflow config changes. |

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
