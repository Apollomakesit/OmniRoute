---
description: "Shared agent context contract — always load PROJECT_CONTEXT.md and graph-snapshot.md at session start."
trigger: always_on
---

## First action of every session

Read `memories/PROJECT_CONTEXT.md` — canonical project state and the last
session's handoff note (possibly written by Claude CLI, Codex CLI, Antigravity CLI, or
Devin CLI; treat it as your own).

**If this file is missing or empty, this project is not onboarded.** Run
`new-project-init` in the terminal, then invoke `/project-onboard` (or ask
Cascade to "onboard this project per the shared agent protocol") before any
substantive work.

Then read the header of `memories/graph-snapshot.md` for the dependency
topology. If missing or stale, regenerate per
`~/.agents/instructions/graphify.instructions.md`.

Follow the shared protocol: `~/.agents/AGENT_PROTOCOL.md`.

## Before you stop

Update `memories/PROJECT_CONTEXT.md` (sprint goal, decisions log, pitfalls,
open tasks) and rewrite its **Last Session Handoff Note**. Mirror any Cascade
Memory you create into that file — other tools cannot read Cascade Memories.
