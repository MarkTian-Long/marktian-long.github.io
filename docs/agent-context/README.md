# Agent Context

This folder is the shared context layer for all coding agents that maintain this
project, including Claude Code and Codex.

The goal is simple: when either agent learns something durable about this
project, the next agent must be able to read it from the repository without
depending on the other agent's private memory system.

## Required startup order

Every agent session that changes or reviews this project must read these files
first:

1. `CONVENTIONS.md`
2. `docs/agent-context/README.md`
3. `docs/agent-context/memory.md`
4. `docs/agent-context/skills.md`
5. `docs/agent-context/maintenance.md`
6. The task-specific skill under `.agents/skills/<name>/SKILL.md`, when a skill
   applies.

`CLAUDE.md` and `AGENTS.md` are entry adapters. They may contain tool-specific
details, but shared project knowledge belongs here or in `CONVENTIONS.md`.

## Source hierarchy

Use this priority order when sources disagree:

1. User's latest explicit instruction
2. `CONVENTIONS.md`
3. `docs/agent-context/*`
4. Tool-specific entry file: `CLAUDE.md` or `AGENTS.md`
5. Tool-private memory, such as Claude or Codex user directories
6. Historical or legacy copies, such as root `skills/`

If a private memory note is still useful, migrate the durable part into this
folder. Do not force future agents to inspect private paths to understand the
project.

## Where new durable knowledge goes

Use this rule:

- Stable development rules go in `CONVENTIONS.md`.
- Cross-agent lessons, pitfalls, workflow notes, and project memory go in
  `docs/agent-context/memory.md`.
- Skill source-of-truth and synchronization rules go in
  `docs/agent-context/skills.md`.
- Monthly review state and recurring maintenance policy go in
  `docs/agent-context/maintenance.md`.
- GitHub versus local-only file ownership goes in `docs/repository-policy.md`.
- Temporary task plans go in `docs/plans/`.

Private Claude or Codex memory may still exist, but it should point back to this
folder for shared project facts.

## Scheduled workflows

The scheduler controls enablement, timezone and delivery. Check the default branch at the start of each run, then read related files at that same revision. All times below use Asia/Shanghai. This index contains no account identifiers, run history or private learning records.

| Routine | Reference time | Instructions |
| --- | --- | --- |
| AI 早报 | Daily 08:10 | [Site briefing](../../.agents/skills/blog-daily-briefing/SKILL.md) and [reusable reference](https://github.com/MarkTian-Long/ai-daily-radar). One report across both sources. |
| 每日认知拓展 | Daily 08:30 | [Independent lesson template](https://github.com/MarkTian-Long/ai-daily-radar/blob/main/prompts/daily-learning.zh-CN.md). No dependency on a successful briefing. |
| Blog 研究复盘 | Sunday 11:00 | [Weekly review and monthly catch-up](../../tools/blog/governance/README.md#研究复盘). Read only. |
| 个人网站综合维护 | Monday 10:00 | [Maintenance and permissions](maintenance.md#综合维护). Keep separate acceptance records. |
| Codex Reset Watch | Hourly | [Codex Work Watch](https://github.com/MarkTian-Long/codex-work-watch). Notify only on a qualifying change. |

When a rule changes, edit its owning document and check its callers. Keep private identifiers in the scheduler. Public examples do not create or change any scheduled task.
