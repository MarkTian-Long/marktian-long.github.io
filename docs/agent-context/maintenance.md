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
deterministic technical fixes with validation. Prepare isolated PRs rather
than pushing directly to main or merging without the existing release/HITL
authorization. No automatic changes to credentials, publication/privacy scope,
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
