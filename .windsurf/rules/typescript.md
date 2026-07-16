---
description: "TypeScript and React conventions for this project."
trigger: glob
globs: "**/*.{ts,tsx,mts,cts}"
---

- Prefer `const` and `let`; avoid `var`.
- Use explicit return types on public API functions.
- Prefer functional components with hooks; never class components.
- Use `async/await` over raw Promise chains.
- Read the language rules at `~/.agents/instructions/typescript.instructions.md` before editing.
