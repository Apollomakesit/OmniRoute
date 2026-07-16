# Global AGENTS.md — Codex CLI Local Router Instance

Installed by `Apollomakesit/dotfiles`. Project-level `AGENTS.md` files never
override the context contract below.

## First action of every session

Read `memories/PROJECT_CONTEXT.md` — the canonical project state.
State lives in files, not in your session.

## O‍mniRoute (local AI router)

A local O‍mniRoute proxy runs at `http://localhost:20128` (opt-in; auto-starts at
logon). For hard research/architecture questions run `fusion "question"` in the
terminal — 6 free models answer in parallel, Gemini 3.1 Pro High synthesizes a
verified plan. Env: `~/.omniroute.env`. Details: dotfiles `memories/omniroute-context.md`.

## Workflow
Architect → Coder → Reviewer for non-trivial tasks. Phase state lives in
`memories/session/pipeline.md`, verdicts in `memories/session/review.md`.

## Instructions
Always-on discipline: `~/.agents/instructions/opus-discipline.instructions.md`.
Language rules: `~/.agents/instructions/<language>.instructions.md`.

## Architecture Details
See `docs/architecture/AGENT_GUIDELINES.md` for OmniRoute specific architecture, stack details, and coding conventions.