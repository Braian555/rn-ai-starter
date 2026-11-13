@AGENTS.md

# Claude Code notes

`AGENTS.md` is the single source of truth; the import above loads it. Keep this file minimal.

- Skills live in `.agents/skills/` (mirrored to `.claude/skills/`). Subagents live in `.agents/agents/` (mirrored to `.claude/agents/`).
- Prefer delegating: `planner` for design, `implementer` for code, `tester` for tests, `reviewer` before finishing.
- Run `npm run check` before declaring work complete.
- After editing anything under `.agents/`, run `scripts/sync-ai-config`.
