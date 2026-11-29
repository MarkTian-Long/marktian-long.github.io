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
| HEALTH-002 | P1 | investigating | Public-dist smoke skipped directory and same-origin absolute links; reproduce with regression fixtures, verify full built artifact and retain existing publication boundary. |
| HEALTH-003 | P1 | investigating | 297 report-only safety signals: 132 innerHTML, 165 evidence-sensitive claims, 0 workflow-injection matches (PR #10 log); classify published vs repository-only, trace untrusted data to actual sinks, review confirmed risks. Do not mechanically replace safe HTML or change editorial claims. |
| HEALTH-004 | P1 | investigating | Existing travel direct-link pages are explicitly allowlisted but not homepage tools; verify original release/maintenance records and privacy scope. Document current behavior without expanding access or removing existing pages. |
| HEALTH-005 | P1 | investigating | [Lighthouse baseline](https://app.openseo.so/p/f44b21e9-b35a-45e1-bf49-ae4561b73a80/audit?auditId=1560c828-3aa8-462d-b689-1f98f279d089): blog archive mobile 70; sampled article mobile 64–85; homepage 98. Prioritize external font render blocking, article runtime and analytics; preserve first-paint theme, no-JS reading and analytics semantics. Same-condition before/after test and visual review required. |
| HEALTH-006 | P2 | investigating | Lighthouse reports text contrast issues; confirm computed contrast across light/dark and mobile/desktop, use existing design tokens and visual review. |
| HEALTH-007 | P2 | investigating | Main CSS has non-token color candidates; identify actual declarations, legitimate illustration exceptions and generated styles. Make small visual-regression-tested changes, no mass replacement. |
| HEALTH-008 | P2 | investigating | Read-only dependency advisory/lockfile review and overdue quarterly architecture snapshot. Confirm dependency advisories using npm audit; do not guess on unavailable network or blindly update dependencies. |
| HEALTH-009 | P2 | investigating | Convert stable, deterministic health checks to regression tests; distinguish skipped CI and failed coverage from success. Shared governance changes must run full CI; record actual planned/checked URL counts, not sample as full pass. |
| HEALTH-010 | P3 | open | SEO description/heading signals: distinguish language-specific advisory from errors; generated heads come from site-config/metadata; preserve approved historical bodies, source sync and publication scope. |
| HEALTH-011 | P1 | blocked | Full November monthly review not completed; last verified 2026-08-27. Complete all required checks, document open issues and blockers; do not reset marker early. |
| HEALTH-012 | P2 | investigating | One duplicate Pages artifact deployment failure on 2026-11-29 followed by successful actual deployment. Check recurrence, run/attempt evidence and concurrency before any workflow changes; CI/CD configuration remains HITL. |

The weekly task uses this ledger and the current Skills, not a frozen count.
Only notify on new or materially changed evidence, validated fixes, overdue
work or actual blockers. Other content, growth and taxonomy tasks keep their own
scopes. A monthly review may retain documented nonblocking debt, but must not
claim checks or visual tests that did not run.
