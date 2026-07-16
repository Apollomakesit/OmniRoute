# MAP.md — OmniRoute Navigation Guide

High-level map for AI agents. For deep architecture see `docs/architecture/ARCHITECTURE.md`.
For canonical agent state see `memories/PROJECT_CONTEXT.md`.

## Top-Level Directories

| Directory | Purpose |
|-----------|---------|
| `src/` | Next.js 16 app — API routes, dashboard UI, lib (db, domain, services) |
| `open-sse/` | Streaming engine workspace (`@omniroute/open-sse`) — handlers, executors, translators |
| `electron/` | Desktop app (Electron 43 + better-sqlite3 ABI 148) |
| `tests/` | All test suites: `unit/`, `integration/`, `e2e/`, `ecosystem/` |
| `bin/` | CLI entry point (`omniroute` command) |
| `scripts/` | Gate scripts (`check/`, `quality/`), dev helpers (`dev/`), one-shots (`ad-hoc/`) |
| `docs/` | Architecture, security, framework, reference docs |
| `memories/` | Cross-agent shared memory (`PROJECT_CONTEXT.md`, `code-index.md`, etc.) |
| `_tasks/` | Separate git repo — plans, specs, research artifacts (gitignored from main repo) |
| `.claude/` | Claude Code session files, worktrees (`.claude/worktrees/<task>/`) |

## Request Pipeline (summary)

```
Client → src/app/api/v1/chat/ → chatCore.ts → combo.ts / handleSingleModel()
  → translateRequest() → getExecutor() → executor.execute() → upstream fetch
  → response translation → SSE / JSON → optional Responses-API transformer
```

## Key Entry Points

| File | Role |
|------|------|
| `src/app/api/v1/chat/route.ts` | Main chat completions entry (CORS → Zod → auth → handler) |
| `open-sse/handlers/chatCore.ts` | Central routing brain — cache, rate-limit, combo, single-model |
| `open-sse/services/combo.ts` | 18 routing strategies (priority, weighted, fusion, context-relay, …) |
| `open-sse/services/fusion.ts` | Fusion strategy: fan-out panel → judge synthesis |
| `open-sse/executors/default.ts` | Default API-key executor (extends `BaseExecutor`) |
| `open-sse/executors/antigravity.ts` | Antigravity OAuth executor |
| `open-sse/translator/` | OpenAI ↔ Claude ↔ Gemini format normalization |
| `src/lib/db/core.ts` | SQLite singleton (`getDbInstance()`, WAL mode) |
| `src/lib/localDb.ts` | **Re-export barrel only** — never add logic here |
| `open-sse/mcp-server/` | MCP server (94 tools, 3 transports, 30 scopes) |
| `src/lib/a2a/` | A2A v0.3 JSON-RPC agent protocol |
| `src/shared/constants/providers.ts` | Provider registry (Zod-validated at load) |
| `src/domain/connectionModelRules.ts` | Per-key model pinning / exclusion rules |
| `src/server/authz/routeGuard.ts` | `isLocalOnlyPath()` — loopback enforcement before auth |

## Key Config Files

| File | Purpose |
|------|---------|
| `.env` / `.env.example` | Runtime secrets (`JWT_SECRET`, `API_KEY_SECRET`, `PORT`) |
| `open-sse/config/constants.ts` | Circuit-breaker defaults, cooldown timings |
| `open-sse/config/providerRegistry.ts` | Provider model catalog |
| `quality-baseline.json` | Ratchet baselines (ESLint warnings, coverage, duplication) |
| `src/shared/constants/featureFlagDefinitions.ts` | Feature flags (PII redaction MUST stay `false` by default) |

## Important Docs (read before changing the matching area)

| Area | Doc |
|------|-----|
| Architecture | `docs/architecture/ARCHITECTURE.md` |
| Routing / Combo | `docs/routing/AUTO-COMBO.md` |
| Resilience (3 layers) | `docs/architecture/RESILIENCE_GUIDE.md` |
| Auth / Route Guard | `docs/architecture/AUTHZ_GUIDE.md` |
| MCP Server | `docs/frameworks/MCP-SERVER.md` |
| Security: public creds | `docs/security/PUBLIC_CREDS.md` |
| Security: error sanitization | `docs/security/ERROR_SANITIZATION.md` |
| Quality gates (~48 scripts) | `docs/architecture/QUALITY_GATES.md` |
| Embedded services | `docs/frameworks/EMBEDDED-SERVICES.md` |
| Release flow | `docs/ops/RELEASE_CHECKLIST.md` |
