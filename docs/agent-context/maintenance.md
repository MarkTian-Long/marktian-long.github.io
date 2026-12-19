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

## Website technical health cadence

The recurring ChatGPT task “个人网站健康巡检” performs a weekly condition-based
check, expands it into a full monthly review when due, and catches up overdue
quarterly architecture snapshots. It complements, rather than duplicates, the
Blog taxonomy watch and the website growth report. A session-start reminder is
a fallback, not the only trigger.

Use the current `code-health-check` and `monthly-review` skills as the source of
scope and record actual input ref, coverage, verification output and blockers.
Only reset the monthly marker after the complete review is actually verified.
Keep unresolved items open, reuse existing issue/PR records, and notify on
new or materially changed findings, overdue work or blocked checks only.

The owner has delegated routine technical decisions and authorized
deterministic technical fixes with validation. On 2026-11-29 the owner explicitly
authorized merging routine low-risk technical fixes into main after full CI
passes and review confirms the exact head and scope. Use isolated PRs, check
for concurrent changes, merge only verified revisions, and verify main CI and
actual deployment when applicable. Do not push directly to main.
No automatic changes to credentials, publication/privacy scope,
article positions, taxonomy meaning, CI/CD configuration or deletion of files.
Report-only signals require evidence and classification before remediation.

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
The configured ChatGPT weekly watch reads the latest repository instructions and
notifies only meaningful changes, overdue issues or execution blockers.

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
| HEALTH-003 | P1 | investigating | PR #11/#12 improve scope reporting and safe DOM rendering. Latest main [run 49448693206](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49448693206) reports 298 signals: published 106 innerHTML + 152 evidence; repository-only 25 innerHTML + 15 evidence; no workflow injection. Two new evidence matches are in B2B article lines 137–138, explicitly denying publicly available comparative accuracy data and describing an evidence checklist; not confirmed security defects. The prior +1 innerHTML is a fixed literal in article-runtime.js:233. Continue remaining sink-by-sink tracing, not mechanical removal or an assertion of vulnerabilities. |
| HEALTH-004 | P1 | verified | All three travel pages remain explicitly allowlisted direct links, outside homepage tools. Existing Hangzhou add commit `d06308f`, Liyang explicit public release `b31ab8b`, Yichun existing maintenance README confirm historical scope. PR #14 added missing repository-only maintenance READMEs for Hangzhou/Liyang; current tree confirms 14/14 tool READMEs. No changes to public pages, manifest, sitemap or scope. Any new privacy restriction/expansion requires owner decision. |
| HEALTH-005 | P1 | merged | [Lighthouse baseline](https://app.openseo.so/p/f44b21e9-b35a-45e1-bf49-ae4561b73a80/audit?auditId=1560c828-3aa8-462d-b689-1f98f279d089): mobile archive 70, sampled articles 64–85, home 98; external Google Fonts render-blocking. [PR #13](https://github.com/MarkTian-Long/marktian-long.github.io/pull/13) pilots nonblocking font CSS with no-JS fallback in archive and agent-boundary HEAD. Both new browser tests passed at initial candidate; full CI failed a generated-article consistency test when the template changed. Template restored at `4c50b33`; PR #13 merged after full CI and visual review recorded in PR. Compare Lighthouse before expanding scope. No claim of performance gain yet. |
| HEALTH-006 | P2 | merged | PR #13 pilots contrast-specific secondary text and clay text tokens, preserving decorative brand color, and tests computed key text contrast at mobile/desktop in light/dark. Actual loaded-font screenshots and full CI recorded in PR #13; broader accessibility review pending; historical articles not bulk rewritten. |
| HEALTH-007 | P2 | investigating | Main CSS has non-token color candidates; identify actual declarations, legitimate illustration exceptions and generated styles. Make small visual-regression-tested changes, no mass replacement. |
| HEALTH-008 | P2 | investigating | Architecture inventory at `2f227cc`: 550 tracked files; 156 built public files per main run; lockfile v3 with 191 package entries and 7 direct dependencies. `scripts/equivalence/site-matrix.js` retains approved 73-file/49-route snapshot; `prepareSnapshots` explicitly enforces that frozen inventory. Do not silently rebaseline, and do not treat ordinary CI as full-site equivalence. Read-only npm advisory audit blocked by registry DNS in current environment; no clean bill or dependency upgrades claimed. Complete architecture review and an online advisory audit. |
| HEALTH-009 | P2 | investigating | PR #10/#11 add inventory, route resolver, report scope and governance-trigger regression coverage. PR #18 merged as `a96589a25c7d9a09c8281ef002d5c8de138e4d3f` after 482/482 exact-head tests and 181-file public build/smoke; main 484/484, new duplicate-key regression passed, no public source or deployment change. Duplicate publicProjects subfinding verified. Full planned-vs-checked live URL inventory and periodic coverage remain open; previous external crawl reached 50 pages with 26 untested. |
| HEALTH-010 | P3 | open | SEO description/heading signals: distinguish language-specific advisory from errors; generated heads come from site-config/metadata; preserve approved historical bodies, source sync and publication scope. |
| HEALTH-011 | P1 | blocked | Full December monthly review and overdue quarterly architecture review not complete; last verified 2026-08-27, next 2026-09-27. Local Git, live site and registry DNS failed again on 2026-12-14/15; complete all required checks and do not reset the marker early. |
| HEALTH-012 | P2 | investigating | Prior duplicate Pages artifact incident recovered. Dec 8 [run 48094865742](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/48094865742) failed repository checks on Skill compatibility, so no build/deploy; [48095640323](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/48095640323) recovered 481/481; Dec 14 [49314852531](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/49314852531) deployed 189 public files after 483/483. No new deployment failure established. Continue monitoring; no CI config change. |

The weekly task uses this ledger and the current Skills, not a frozen count.
Only notify on new or materially changed evidence, validated fixes, overdue
work or actual blockers. Other content, growth and taxonomy tasks keep their own
scopes. A monthly review may retain documented nonblocking debt, but must not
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
