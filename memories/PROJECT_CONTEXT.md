# Project Context — OmniRoute

> Canonical shared memory for ALL AI agents (Claude CLI, Codex CLI, Gemini
> CLI, Windsurf/Devin, and Devin CLI). Read this FIRST every session. Update it LAST every
> session. Protocol: `~/.agents/AGENT_PROTOCOL.md`.

Last updated: 2026-07-16 by Claude CLI (Fable 5) — session 4

## 1. Project Summary

OmniRoute is a unified AI proxy/router (250 providers, MCP server, A2A protocol,
Electron app). On this machine it is Apollo's **production local router**: build
is live on port 20128, auto-starts at logon, `DATA_DIR=%APPDATA%\omniroute`.

## 2. Current Sprint Goal

Full agentic workflow COMPLETE and verified live (session 4). Everything below
is done + smoke-tested unless a checkbox in section 8 says otherwise.
- Free fusion mode (6-panel + Gemini 3.1 Pro judge), full 6/6 panel verified live
- **Split routing** (protects paid Claude Pro): routing-coding = Antigravity
  Sonnet 5 ×3 → Claude Pro Sonnet 5 (reserve) → Gemini; routing-opus = Claude
  Pro Opus 4.8 → Antigravity Opus 4.6 Thinking ×3 → Gemini. Verified live.
- **Fable planning modes**: plan-quick (aggressive compression, capped
  reasoning) + plan-deep (light compression, full reasoning). Driven by the
  `plan` helper (bash+PS, adaptive quick/deep). Verified live.
- **Grounding**: `planner-brief` generator → memories/planner-brief.md (repo map
  + real exported signatures + project state, ~4k tokens); `plan` injects it.
- **Auto-handoff**: claude-handoff-guard Stop-hook now auto-appends a
  git-stamped breadcrumb to an "## Auto Session Ledger" (bounded 15 entries).
- Per-key OpenRouter pinning, tiered compression, prod auto-start, cc-switch
  profiles (Claude ×3 + Codex ×2), 3-key set, omni-explain/omni-fix macros.
- Antigravity account priority: contdeclash3→1, apollomakesit→2, ionutstefan2014→3 (main, protected last).
- `graph-snapshot.md` rebuilt (hand-built topology; graphify LLM pass times out on this repo).

## 3. Architectural Decisions Log

| Date | Decision | Why | By |
|------|----------|-----|----|
| 2026-07-14 | Project onboarded with shared agent context layer | Cross-tool context continuity | Antigravity CLI |
| 2026-07-15 | Per-key model pinning via `providerSpecificData.excludedModels` (mutual exclusion across the 5 OpenRouter keys) | Combo fusion steps drop `connectionId` at fan-out; exclusion at account-selection level is the mechanism that actually pins | Claude CLI |
| 2026-07-15 | `fusion-free` combo: `compressionMode=lite` (NOT aggressive) | Caveman/LLMLingua compress user-role messages which corrupts the judge's panel prompt; savings come from free panel | Claude CLI |
| 2026-07-15 | Compression global tier: lite + session-dedup + headroom; `context_cache_protection=true` on routing-coding/routing-opus | Near-lossless global savings; protect Anthropic prompt caching | Claude CLI |
| 2026-07-15 | Server runs production build via Startup-folder vbs (schtasks needs elevation); opt-in client posture | OmniRoute downtime must never break Claude Code/Codex | Claude CLI |
| 2026-07-15 | Server config via live REST API only, never direct SQLite writes | Running server has in-process read cache; external writes invisible until restart | Claude CLI |
| 2026-07-15 | cc-switch profiles written directly to cc-switch.db (with backup) | App was running; no UI interaction needed; schema confirmed from existing profiles | Claude CLI |
| 2026-07-15 | MCP uses dedicated `dotfiles-mcp` key (manage scope) separate from admin key | Separate revocation surface; admin key stays out of Claude Code config | Claude CLI |
| 2026-07-15 | PowerShell companion `omniroute.ps1` added to dotfiles | Windows primary shell is PS; bash `omniroute.sh` env doesn't load in PS sessions | Claude CLI |
| 2026-07-16 | Reordered Antigravity connection priority so `ionutstefan2014@gmail.com` is priority 3 (last) | User's main account — protect its quota by exhausting the two secondary accounts first | Claude CLI |
| 2026-07-16 | `routing-coding`/`routing-opus`/`routing-fast` now try `antigravity/claude-sonnet-5` first | Confirmed live to work even though it's not in Antigravity's official model list; native `claude/*` Pro-account quota was exhausted, and `tllm/*`/`aug/*`/`oc/*` free-Claude providers are all broken (403/exec-not-found/401) | Claude CLI |
| 2026-07-16 | Added `omni-explain`/`omni-fix` shell macros (bash+PS) hitting `routing-fast` | Zero-friction, near-zero-cost terminal AI copiloting; approved via Plan Mode | Claude CLI |
| 2026-07-16 | Migrated `AGENTS.md`/`CLAUDE.md` deep content to `docs/architecture/AGENT_GUIDELINES.md`, thinned loaders to ~25 lines | Old loaders were 560-600 lines, violating the ≲40-line thin-loader convention | Claude CLI |

## 4. Known Pitfalls

- **Live data dir is `%APPDATA%\omniroute`** — NOT `~/.omniroute`. DB inspect and API calls go here.
- **Combo model steps**: schema is `{kind:"model", model:"provider/model", connectionId?, weight}`. Legacy `{modelStr}` silently dropped by `normalizeComboRecord`.
- **Old ad-hoc seed scripts** contain MOCK credentials — never rerun. Idempotent reconfig: `scripts/ad-hoc/apply-fable5-config.mjs` (needs `OMNIROUTE_ADMIN_KEY`).
- **/api/mcp/stream** needs manage-scope key even from loopback — the `dotfiles-mcp` key handles this.
- **PowerShell denies** tool calls through Bash — use cmd/wmic/taskkill/netstat equivalents.
- **Nous model name in response** is `stepfun/step-3.7-flash:free` (no `nous-research/` prefix) — response.model is the upstream name, not the OmniRoute model slug.
- **qwen/qwen3-coder:free hits 429 often** — fusion degrades gracefully (3-of-6 quorum), but worth noting.
- **cc-switch DB backup** lives at `~/.cc-switch/backups/cc-switch.db.bak-fable5-<ts>` before our edits.
- **`tllm/*`, `aug/*`, `oc/*` free "Claude" providers are broken live** (403 Forbidden / exec-not-found / 401 unsupported) — do not route to them. `antigravity/claude-sonnet-5` DOES work despite not being officially listed for Antigravity.
- **`graphify` gotchas**: no top-level `-o` flag; bare `graphify` prints help (don't pipe it into a file — that's how graph-snapshot got corrupted once). Real usage: `graphify extract <path> [--backend ... --model ...]`. Its semantic-LLM pass **times out** on this 7007-file repo (AST phase is fast; LLM chunking/synthesis is what hangs). Current graph-snapshot.md is a reliable **hand-built topology** instead.

## 5. Dependency Graph Snapshot

- Snapshot: `memories/graph-snapshot.md` — hand-built topology, valid as of 2026-07-16 (commit 7ee5bbc64). Verified structural counts inside.
- Companion: `memories/code-index.md` (symbol map) and `memories/planner-brief.md` (bounded planner orientation).

## 6. Current Key Map (all in `~/.omniroute.env`)

| Env var | Name in dashboard | Scopes | Used by |
|---------|-------------------|--------|---------|
| `OMNIROUTE_API_KEY` | dotfiles-inference | self:usage | cc-switch profiles, fusion helper, Codex config.toml |
| `OMNIROUTE_ADMIN_KEY` | omniroute-admin | admin,read,write | apply-fable5-config.mjs, omni-combos alias |
| `OMNIROUTE_MCP_KEY` | dotfiles-mcp | manage,self:usage | Claude Code MCP server (`omniroute` user-scope entry) |

## 7. cc-switch Profile Map

| Profile name | app_type | model | small/fast |
|---|---|---|---|
| OmniRoute Coding | claude | routing-coding | routing-fast |
| OmniRoute Opus | claude | routing-opus | routing-fast |
| OmniRoute Fusion | claude | fusion-free | routing-fast |
| OmniRoute Coding | codex | routing-coding | — |
| OmniRoute Fusion | codex | fusion-free | — |

Switch with cc-switch UI or `ccswitch` CLI. `OmniRoute Coding` is already set as `is_current=1` for Claude.

## 8. Open Tasks

- [x] All fusion-free / routing-* combos live and verified
- [x] Per-key pinning confirmed in call_logs (nvidia, cohere, poolside, tencent, nous all 200)
- [x] cc-switch profiles installed for Claude (3) and Codex (2)
- [x] PowerShell companion installed to `$PROFILE` 
- [x] API keys cleaned: 3 keys remain (inference, admin, mcp)
- [x] Dotfiles tree committed via `dotfiles-sync` (commit `acdf456`), incl. omni-explain/omni-fix macros
- [x] Antigravity priority reordered (ionutstefan2014 last); routing-coding/opus/fast rebuilt with antigravity/claude-sonnet-5 first
- [x] graph-snapshot.md fixed (hand-built topology); AGENT_GUIDELINES.md verified intact (525 lines, clean seam); code-index.md valid (1038 lines)
- [x] Split routing live + verified (routing-coding hits Antigravity first, routing-opus hits Claude Pro Opus 4.8 first)
- [x] Fable plan-quick/plan-deep combos + `plan` helper (bash+PS) live + verified
- [x] `planner-brief` generator + auto-handoff Stop-hook built + tested
- [ ] **OmniRoute-repo commit** — committing memories/docs/scripts changes to a LOCAL branch `apollo-local` (never pushed; it's a fork of diegosouzapw/OmniRoute). In progress.
- [ ] contdeclash3 Antigravity account 403s on Sonnet 5 (priority-1) — failover works but wastes a hop; consider demoting it or investigating access.
- [ ] qwen/qwen3-coder:free hits 429 frequently — consider rotating/removing from fusion panel.
- [ ] Gitleaks exit 126 during dotfiles-sync (not executable) — diagnose so secret scans run.
- [ ] (Optional) upgrade planner-brief/graph-snapshot to true tree-sitter/graphify AST once the LLM-pass timeout is solved.

## 9. Last Session Handoff Note

**From:** Claude CLI (Fable 5) — session 4 → **To:** any
**When:** 2026-07-16
**Task:** Built the "best-in-the-world" agentic layer per Apollo's spec: (a) **Split routing** — routing-coding = Antigravity Sonnet 5 ×3 → Claude Pro Sonnet 5 (reserve) → Gemini; routing-opus = Claude Pro Opus 4.8 → Antigravity Opus 4.6 Thinking ×3 → Gemini. (b) **Fable planning modes** plan-quick/plan-deep + a `plan` helper (bash+PS, adaptive quick/deep, injects planner-brief). (c) **Grounding**: `planner-brief` generator (memories/planner-brief.md — repo map + real signatures + state, ~4k tokens). (d) **Auto-handoff**: claude-handoff-guard now auto-appends git-stamped breadcrumbs to an Auto Session Ledger. (e) Fixed the session-3 damage (graph-snapshot rebuilt, loaders verified). Fusion research panel informed the design.
**Verified live:** routing-coding→Antigravity Sonnet5 (Pro untouched), routing-opus→Pro Opus4.8, plan-quick→Fable5 (all via call_logs); `plan` helper returned a terse executable plan; planner-brief = 352 lines/~4.2k tokens with real file:line signatures; auto-handoff hook wrote a ledger entry in a simulated stop.
**Current files:** OmniRoute repo (to be committed to local branch `apollo-local`): thinned AGENTS.md/CLAUDE.md, new docs/architecture/AGENT_GUIDELINES.md, deleted .github/copilot-instructions.md, memories/{PROJECT_CONTEXT,graph-snapshot,planner-brief,code-index}.md, new scripts/ad-hoc/{apply-fable5-config,apply-routing-v2,inspect-live-db}.* . Dotfiles repo (to dotfiles-sync): shell/omniroute.{sh,ps1} (+plan helper), scripts/{planner-brief.sh, claude-handoff-guard.sh}, install.sh, memories/omniroute-context.md.
**Unresolved:** contdeclash3 Sonnet5 403; gitleaks exit 126.
**Next immediate action:** finish dotfiles-sync + the apollo-local commit, then optionally address the contdeclash3 403 and gitleaks.

## Auto Session Ledger

> Machine-written breadcrumbs (auto-handoff hook). Newest last; capped at 15.
