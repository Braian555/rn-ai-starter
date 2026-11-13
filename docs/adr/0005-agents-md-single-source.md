# 0005. `AGENTS.md` as the single source for AI agents

- Status: accepted
- Date: 2026-11-12

## Context and Problem Statement

Teams use several AI coding tools (Cursor, Claude Code, Copilot, Codex, Antigravity). Each reads its own instruction file, so guidance drifts if maintained per tool.

## Decision Drivers

- One place to edit conventions
- Tool-agnostic, plain Markdown
- Skills and subagents shared across tools

## Considered Options

- Separate full instruction files per tool
- `AGENTS.md` canonical, with thin adapters (`CLAUDE.md`, `.github/copilot-instructions.md`, `.cursor/rules/*.mdc`)

## Decision Outcome

Chosen option: `AGENTS.md` is the source of truth; adapters only point to it. Skills and subagents are authored once in `.agents/skills/` and `.agents/agents/` and exposed to `.claude/` and `.cursor/` by `scripts/sync-ai-config` (symlinks by default, `--copy` as fallback, `--check` for CI). See [ai-workflow](../ai-workflow.md).

### Consequences

- Good, because conventions change in one file and every tool follows.
- Good, because skills are portable Markdown playbooks.
- Bad, because symlinks need care on Windows (`--copy` fallback) and tools may interpret instructions differently.
- Bad, because contributors must remember to run the sync script after editing `.agents/`.
