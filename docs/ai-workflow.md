# AI workflow

This template is built so any AI coding agent can be productive immediately.

## How the AI layer is organized

```mermaid
flowchart LR
  agentsMd[AGENTS.md] --> claude[CLAUDE.md]
  agentsMd --> copilot[.github/copilot-instructions.md]
  agentsMd --> cursorRules[.cursor/rules/*.mdc]
  skills[.agents/skills] --> claudeSkills[.claude/skills]
  skills --> cursorSkills[.cursor/skills]
  agentsDir[.agents/agents] --> claudeAgents[.claude/agents]
  agentsDir --> cursorAgents[.cursor/agents]
```

| Layer            | Location                                   | Purpose                                                    |
| ---------------- | ------------------------------------------ | ---------------------------------------------------------- |
| Instructions     | `AGENTS.md` (+ thin adapters)              | Project facts, commands, architecture, conventions, DoD    |
| Scoped rules     | `.cursor/rules/*.mdc`                      | Cursor rules applied by file glob or always                |
| Skills           | `.agents/skills/<name>/SKILL.md`           | Step-by-step playbooks for recurring tasks                 |
| Subagents        | `.agents/agents/*.md`                      | Specialized roles: planner, implementer, reviewer, tester  |
| Prompts          | `docs/prompts.md`                          | Ready-to-use prompts                                       |

`AGENTS.md` is the **single source of truth**. Adapters only point to it, so there is nothing to keep in sync by hand.

## Recommended loop

1. **Plan** — ask the `planner` agent for a file-level plan. Review and adjust it.
2. **Implement** — the `implementer` agent (or the main agent) uses the matching skill (`new-feature`, `new-screen`, ...).
3. **Test** — the `tester` agent adds tests and runs `npm run test`.
4. **Review** — the `reviewer` agent inspects the diff against `AGENTS.md`.
5. **Verify** — `npm run check` must pass (lint + format check + typecheck + test).
6. **Commit** — Conventional Commits; a human approves and pushes.

## Skills

| Skill              | Use when                                                     |
| ------------------ | ------------------------------------------------------------ |
| `new-feature`      | Adding a vertical slice under `src/features/`                |
| `new-screen`       | Adding a route and screen                                    |
| `add-api-endpoint` | Fetching/mutating remote data with zod + TanStack Query      |
| `add-component`    | Creating shared or feature UI components                     |
| `write-tests`      | Unit, component and Maestro tests                            |
| `add-i18n-key`     | Adding strings or locales                                    |
| `setup-backend`    | Replacing the mock layer with Supabase/Firebase/REST         |
| `release-eas`      | EAS builds, submit and OTA updates                           |
| `debug-expo`       | Troubleshooting Metro, native and dependency issues          |
| `add-push-notifications` | Adding `expo-notifications`: permissions, token registration, tap handling |
| `add-deep-link`    | Deep/universal links with validated params and auth gating   |

### SKILL.md format

```markdown
---
name: my-skill              # must match the folder name
description: What it does and when to use it.
---

# Steps and rules in Markdown
```

## Syncing adapters

Skills and agents are authored once in `.agents/` and exposed to each tool through symlinks (`.claude/`, `.cursor/`).

```bash
scripts/sync-ai-config           # create/repair symlinks, validate SKILL.md frontmatter
scripts/sync-ai-config --copy    # copy instead of symlink (e.g. Windows without symlink support)
scripts/sync-ai-config --check   # verify only; non-zero exit when out of sync (good for CI)
```

## Tool-specific notes

- **Cursor**: reads `AGENTS.md`, `.cursor/rules/*.mdc`, `.cursor/skills`, `.cursor/agents`.
- **Claude Code**: reads `CLAUDE.md` (imports `AGENTS.md`), `.claude/skills`, `.claude/agents`.
- **GitHub Copilot**: reads `.github/copilot-instructions.md` and `AGENTS.md`.
- **Codex / Antigravity / others**: read `AGENTS.md`; skills in `.agents/skills` are plain Markdown.

## Extending

- New convention -> add to `AGENTS.md` (and a scoped `.mdc` rule if it applies to specific files).
- New recurring task -> new folder in `.agents/skills/`, then run `scripts/sync-ai-config`.
- New role -> new file in `.agents/agents/`.
- Keep instructions short, concrete and verifiable; delete rules the code no longer follows.
