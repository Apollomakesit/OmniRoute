# Dependency Graph Snapshot — OmniRoute

Last generated: 2026-07-16 by Claude CLI (Fable 5) — hand-built topology
(graphify's semantic-LLM pass times out on this 7007-file repo; AST-only phase
completes but the clustering/synthesis phase does not. This snapshot is a
curated topology from verified `ls`/`find` counts + the architecture doc at
`docs/architecture/AGENT_GUIDELINES.md`. Regenerate the full graph later with a
faster backend if richer edges are needed.)

Commit: 7ee5bbc64 (v3.8.48, HEAD as of this snapshot)

## Live structural counts (verified 2026-07-16)

- `src/lib/db/*.ts` domain modules: **102**
- `open-sse/services/*.ts`: **148**
- `open-sse/executors/*.ts`: **79**
- `src/app/api/**/route.ts` endpoints: **581**

## High-Level Topology

1. **Entry (Next.js App Router)** — `src/app/api/v1/**/route.ts`
   (chat/completions, responses, embeddings, images, audio, video, rerank,
   search). Each route: CORS → Zod body validation → optional API-key auth
   (`extractApiKey`/`isValidApiKey`) → policy enforcement → delegates to open-sse.
   Authorization pipeline: `src/server/authz/` (classify → policies → enforce;
   3 route classes PUBLIC / CLIENT_API / MANAGEMENT).

2. **Core streaming engine (`open-sse/`)**
   - `handlers/chatCore.ts::handleChatCore` — central request flow: cache check →
     rate-limit → combo routing → translate → executor → response translate.
   - `services/combo.ts` — combo routing engine (17 strategies incl. priority,
     fusion, context-relay, pipeline). `resolveComboTargets()` expands a combo
     into ordered `ResolvedComboTarget[]`; each target → `handleSingleModel()`.
   - `services/fusion.ts` — fusion strategy: parallel panel + judge synthesis
     (quorum-grace collection, `config.judgeModel`).
   - `executors/` — provider-specific request executors (base → default or
     antigravity / codex / cursor / vertex / cloudflare-ai / opencode / …).
   - `translator/` — OpenAI ↔ Anthropic ↔ Gemini format translation.
   - `transformer/responsesTransformer.ts` — Chat Completions ↔ Responses API.
   - `mcp-server/` — 94-tool MCP server, 3 transports, scoped auth.
   - `services/compression/` — prompt compression pipeline (lite / caveman / rtk
     / aggressive / ultra / stacked engines; strategySelector chooses mode).

3. **Data layer (`src/lib/db/`, 102 modules)** — all SQLite via
   `core.ts::getDbInstance()` (WAL, singleton). `migrationRunner.ts` applies
   versioned migrations. `localDb.ts` is a **re-export barrel only — no logic**.
   Domain modules own tables: `providers.ts` (provider_connections),
   `combos.ts` (combos), `apiKeys.ts` (api_keys), `compression*.ts`, etc.

4. **Domain policy (`src/domain/`)** — policyEngine, comboResolver, costRules,
   fallbackPolicy, lockoutPolicy, modelAvailability, quotaCache,
   `connectionModelRules.ts` (excludedModels per-connection model gating).

5. **Protocol servers** — A2A (`src/lib/a2a/`, JSON-RPC 2.0 + 6 skills),
   ACP (`src/lib/acp/`), Cloud Agents (`src/lib/cloudAgent/`: codex-cloud,
   devin, jules).

6. **Cross-cutting** — memory (`src/lib/memory/`), skills (`src/lib/skills/`),
   guardrails (`src/lib/guardrails/`: pii-masker, prompt-injection, vision-bridge),
   MITM proxy (`src/mitm/`), middleware (`src/middleware/promptInjectionGuard.ts`),
   thinking budget (`open-sse/services/thinkingBudget.ts`, global modes:
   auto/passthrough/custom/adaptive).

## Key invariants (see AGENT_GUIDELINES.md for full detail)

- DB ops go through `src/lib/db/` modules, never raw SQL in routes.
- Provider requests flow through `open-sse/handlers/`.
- All API inputs validated with Zod; provider constants validated at module load.
- No memory leaks in SSE streams (abort signals, cleanup).
- Combo model steps use `{kind:"model", model, connectionId?, weight}` — legacy
  `{modelStr}` is silently dropped by `normalizeComboRecord`.
