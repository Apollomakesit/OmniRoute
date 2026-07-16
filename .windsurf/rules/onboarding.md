---
description: "Project onboarding workflow — scaffold context layer, run Graphify, fill loaders."
trigger: manual
---

## Onboarding a new project

When `memories/PROJECT_CONTEXT.md` is missing or the user asks to onboard:

1. Run `new-project-init` in the terminal to scaffold thin loader files and
   `memories/` structure.
2. Run the Graphify scan: `graphify .` (or `python -m graphify .`) and write
   `memories/graph-snapshot.md`.
3. Sweep the codebase: detect stack, build/test/lint commands, gotchas.
4. Fill `memories/PROJECT_CONTEXT.md`: summary, sprint goal, decisions, pitfalls,
   tasks, handoff note.
5. Fill the "Project specifics" block in ALL loader files with the SAME content.
6. Run the Reader Test: simulate a cold-start agent using ONLY the context
   files; any unanswerable question = a gap.
7. Commit the context layer: `git add memories/ CLAUDE.md AGENTS.md GEMINI.md .windsurfrules .devin/ .windsurf/rules/ .agents/ && git commit -m "chore: onboard project into shared agent context"`
