// One-shot, idempotent configuration of the LIVE OmniRoute server (localhost:20128)
// for the Fable5 integration plan: per-key model pinning, fusion-free combo,
// repaired routing combos, tiered compression, and a dotfiles inference key.
// Secrets are written to ~/.omniroute.env only — never printed.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const BASE = process.env.OMNIROUTE_URL || "http://localhost:20128";
const ADMIN_KEY = process.env.OMNIROUTE_ADMIN_KEY;
if (!ADMIN_KEY) {
  console.error("Set OMNIROUTE_ADMIN_KEY in the environment first.");
  process.exit(1);
}

const HDRS = { Authorization: `Bearer ${ADMIN_KEY}`, "Content-Type": "application/json" };

async function api(method, url, body) {
  const res = await fetch(`${BASE}${url}`, {
    method,
    headers: HDRS,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    /* non-JSON */
  }
  if (!res.ok) {
    throw new Error(`${method} ${url} -> ${res.status}: ${text.slice(0, 300)}`);
  }
  return json;
}

// OpenRouter free-tier panel members (pinned per-key via excludedModels)
const PANEL = [
  { model: "tencent/hy3:free", connName: "tencent/hy3:free" },
  { model: "qwen/qwen3-coder:free", connName: "qwen/qwen3-coder:free" },
  {
    model: "nvidia/nemotron-3-ultra-550b-a55b:free",
    connName: "nvidia/nemotron-3-ultra-550b-a55b:free",
  },
  { model: "poolside/laguna-m.1:free", connName: "poolside/laguna-m.1:free" },
];
// Additional free-tier panel members from non-OpenRouter providers.
// Chosen for reasoning quality AND architectural diversity across model families.
const EXTRA_PANEL = [
  // Tier-S reasoning replacements (replaced cohere-mini, stepfun-flash, deepseek-flash)
  { model: "sambanova/gpt-oss-120b",                  providerId: "sambanova",    label: "SambaNova GPT-OSS-120B" },
  { model: "huggingchat/Qwen/Qwen3.5-397B-A17B",      providerId: "huggingchat",  label: "HF Qwen3.5-397B" },
  { model: "nvidia/deepseek-ai/deepseek-v4-pro",      providerId: "nvidia",       label: "NVIDIA DeepSeek-V4-Pro" },
  // Diversity additions — architecturally distinct from all above
  // Kiro: kr/claude-sonnet-5 not yet available; 4.5 is Kiro's flagship (Anthropic Claude family)
  { model: "kr/claude-sonnet-4.5",                    providerId: "kiro",         label: "Kiro Claude Sonnet 4.5" },
  // Mistral Large: Mistral architecture, 262k ctx
  { model: "mistral/mistral-large-latest",            providerId: "mistral",      label: "Mistral Large" },
  // GLM-5.2: nvidia/z-ai/glm-5.2 doesn't exist; best route is HuggingChat (ZhipuAI GLM family)
  { model: "huggingchat/zai-org/GLM-5.2",             providerId: "huggingchat",  label: "HF GLM-5.2" },
];
const JUDGE = "antigravity/gemini-3.1-pro-high";

// All match-candidate forms connectionModelRules can see for an excluded model.
function patternsFor(model) {
  const raw = model.slice(model.lastIndexOf("/") + 1);
  return [model, `openrouter/${model}`, raw];
}

async function main() {
  // ── 1. Resolve live connections ────────────────────────────────────────────
  const provRes = await api("GET", "/api/providers");
  const connections = Array.isArray(provRes) ? provRes : provRes.connections || provRes.providers;
  if (!Array.isArray(connections)) throw new Error("Unexpected /api/providers shape");
  const byProviderName = (provider, name) =>
    connections.find((c) => c.provider === provider && c.name === name);

  // ── 2. Pin each OpenRouter key to its model via excludedModels ────────────
  for (const target of PANEL) {
    const conn = byProviderName("openrouter", target.connName);
    if (!conn) {
      console.log(`SKIP pin: openrouter connection "${target.connName}" not found`);
      continue;
    }
    const others = PANEL.filter((p) => p.model !== target.model).flatMap((p) =>
      patternsFor(p.model)
    );
    await api("PUT", `/api/providers/${conn.id}`, {
      providerSpecificData: { excludedModels: others },
    });
    console.log(`PINNED ${target.connName} (excludes ${others.length} patterns)`);
  }

  // ── 3. Combos (upsert by name) ─────────────────────────────────────────────
  const combosRes = await api("GET", "/api/combos");
  const combos = combosRes.combos || [];
  const comboByName = (n) => combos.find((c) => c.name === n);

  const step = (model, connectionId, label) => ({
    kind: "model",
    model,
    ...(connectionId ? { connectionId } : {}),
    ...(label ? { label } : {}),
    weight: 0,
  });
  const stepByProvider = (model, providerId, label) => ({
    kind: "model", model,
    ...(providerId ? { providerId } : {}),
    ...(label ? { label } : {}),
    weight: 0,
  });

  const fusionSystemMessage = [
    "You are part of a multi-model research panel routed through OmniRoute.",
    "Be rigorous and information-dense: state only what you are confident in, flag uncertainty explicitly,",
    "cite concrete evidence (file paths, API names, version numbers, commands) whenever available, and avoid filler.",
    "When the task is implementation planning, produce a concrete ordered plan with file-level actions",
    "that a coding agent can execute directly, and call out risks, edge cases, and verification steps.",
  ].join(" ");

  const comboSpecs = [
    {
      name: "fusion-free",
      body: {
        name: "fusion-free",
        description:
          "Free 10-model research panel: diverse architectures (Qwen, Hunyuan, Nemotron, Poolside, GPT-OSS, DeepSeek, Claude via Kiro, Mistral Large, GLM-5.2) synthesized by Gemini 3.1 Pro High (Antigravity).",
        strategy: "fusion",
        models: [
          ...PANEL.map((p) =>
            step(`openrouter/${p.model}`, byProviderName("openrouter", p.connName)?.id, p.model)
          ),
          ...EXTRA_PANEL.map((p) => stepByProvider(p.model, p.providerId, p.label)),
        ],
        config: {
          judgeModel: JUDGE,
          fusionTuning: { minPanel: 3, stragglerGraceMs: 20000, panelHardTimeoutMs: 180000 },
          // Server-side agentic tools: panel + judge can web-search and explore
          // the sandboxed local repos; progress streams on the reasoning channel.
          fusionTools: {
            enabled: true,
            webSearch: true,
            fileTools: true,
            sandboxRoots: ["E:/Github Repos"],
            maxIterations: 6,
          },
          fusionStreamProgress: true,
          compressionMode: "lite",
          maxComboDepth: 5,
        },
        system_message: fusionSystemMessage,
      },
    },
    {
      name: "routing-coding",
      body: {
        name: "routing-coding",
        description:
          "Daily coding driver: Claude Sonnet 4.6 via 3 rotating Antigravity accounts, falling back to Gemini 3.1 Pro High, Gemini Web, then a free coder model.",
        strategy: "priority",
        models: [
          step("antigravity/claude-sonnet-4-6"),
          step("antigravity/gemini-3.1-pro-high"),
          step("gemini-web/gemini-3.1-pro"),
          step("openrouter/qwen/qwen3-coder:free"),
        ],
        config: { maxComboDepth: 5 },
        context_cache_protection: true,
      },
    },
    {
      name: "routing-opus",
      body: {
        name: "routing-opus",
        description:
          "Heavy reasoning: Claude Opus 4.6 Thinking via Antigravity, falling back to Sonnet 4.6 then Gemini 3.1 Pro High.",
        strategy: "priority",
        models: [
          step("antigravity/claude-opus-4-6-thinking"),
          step("antigravity/claude-sonnet-4-6"),
          step("antigravity/gemini-3.1-pro-high"),
        ],
        config: { maxComboDepth: 5 },
        context_cache_protection: true,
      },
    },
    {
      name: "routing-gemini",
      body: {
        name: "routing-gemini",
        description:
          "Gemini-first routing across Antigravity accounts with Gemini Web cookie fallback.",
        strategy: "priority",
        models: [
          step("antigravity/gemini-3.1-pro-high"),
          step("antigravity/gemini-3.5-flash-high"),
          step("gemini-web/gemini-3.1-pro"),
          step("gemini-web/gemini-3.5-flash"),
        ],
        config: { maxComboDepth: 5 },
      },
    },
    {
      name: "routing-fast",
      body: {
        name: "routing-fast",
        description:
          "Cheap/fast small-model lane (Claude Code background tasks, summaries): Gemini flash tiers, " +
          "falling back to a free pinned OpenRouter model if all Antigravity/Gemini Web flash tiers are down.",
        strategy: "priority",
        models: [
          step("antigravity/gemini-3.5-flash-low"),
          step("antigravity/gemini-3.1-flash-lite"),
          step("gemini-web/gemini-3.5-flash"),
          step("openrouter/tencent/hy3:free"),
        ],
        config: { maxComboDepth: 5 },
      },
    },
    {
      name: "routing-longctx",
      body: {
        name: "routing-longctx",
        description:
          "Opt-in long-session lane using the context-relay strategy (delta context between turns).",
        strategy: "context-relay",
        models: [step("antigravity/gemini-3.1-pro-high"), step("antigravity/claude-sonnet-4-6")],
        config: { maxComboDepth: 5, handoffThreshold: 0.9, maxMessagesForSummary: 30, compressionMode: "stacked" },
      },
    },
  ];

  for (const spec of comboSpecs) {
    const existing = comboByName(spec.name);
    if (existing) {
      await api("PUT", `/api/combos/${existing.id}`, spec.body);
      console.log(`COMBO updated: ${spec.name}`);
    } else {
      await api("POST", "/api/combos", spec.body);
      console.log(`COMBO created: ${spec.name}`);
    }
  }

  // ── 4. Tiered compression: near-lossless global tier ──────────────────────
  const cur = await api("GET", "/api/settings/compression");
  const compression = {
    ...cur,
    enabled: true,
    defaultMode: "lite",
    preserveSystemPrompt: true,
    preserveSystemPromptMode: "always",
    engines: {
      ...cur.engines,
      lite: { ...(cur.engines?.lite || {}), enabled: true },
      "session-dedup": { ...(cur.engines?.["session-dedup"] || {}), enabled: true },
      headroom: { ...(cur.engines?.headroom || {}), enabled: true },
      caveman: { ...(cur.engines?.caveman || {}), enabled: false },
      rtk: { ...(cur.engines?.rtk || {}), enabled: false },
      aggressive: { ...(cur.engines?.aggressive || {}), enabled: false },
      llmlingua: { ...(cur.engines?.llmlingua || {}), enabled: false },
      ultra: { ...(cur.engines?.ultra || {}), enabled: false },
      // Context-as-image for Claude Fable 5 (self-gates to fable-5/gpt-5.6 via the
      // engine's own allowlist; other models pass through untouched). Fires only on
      // the direct Anthropic route AND the Claude Pro OAuth route (both hit
      // api.anthropic.com un-resized — see chatCore.ts providerTransport). Preview
      // engine (stable:false) + intentionally lossy (sampling:true) — verify with
      // per-request `skip:*` / `omniglyph:context-as-image` compression telemetry.
      omniglyph: { ...(cur.engines?.omniglyph || {}), enabled: true },
      ccr: { ...(cur.engines?.ccr || {}), enabled: false },
      relevance: { ...(cur.engines?.relevance || {}), enabled: false },
    },
  };
  await api("PUT", "/api/settings/compression", compression);
  const after = await api("GET", "/api/settings/compression");
  console.log(
    `COMPRESSION enabled=${after.enabled} defaultMode=${after.defaultMode} ` +
      `lite=${after.engines?.lite?.enabled} dedup=${after.engines?.["session-dedup"]?.enabled} headroom=${after.engines?.headroom?.enabled}`
  );

  // ── 5. Dedicated inference key for dotfiles (written to ~/.omniroute.env) ──
  const envFile = path.join(os.homedir(), ".omniroute.env");
  const keysRes = await api("GET", "/api/keys");
  const keys = keysRes.keys || keysRes || [];
  const existingDotfilesKey = Array.isArray(keys)
    ? keys.find((k) => k.name === "dotfiles-inference")
    : null;
  const envHasKey =
    fs.existsSync(envFile) && /OMNIROUTE_API_KEY=.+/.test(fs.readFileSync(envFile, "utf8"));

  if (existingDotfilesKey && envHasKey) {
    console.log("KEY dotfiles-inference already exists and ~/.omniroute.env is populated — kept.");
  } else {
    if (existingDotfilesKey) {
      await api("DELETE", `/api/keys/${existingDotfilesKey.id}`).catch(() => {});
    }
    const created = await api("POST", "/api/keys", { name: "dotfiles-inference", scopes: [] });
    const plaintext = created.key || created.apiKey || created.value;
    if (!plaintext) throw new Error("Key creation returned no plaintext key field");
    const content = [
      "# OmniRoute local credentials — generated by apply-fable5-config.mjs. DO NOT COMMIT.",
      `export OMNIROUTE_URL="${BASE}"`,
      `export OMNIROUTE_API_KEY="${plaintext}"`,
      "",
    ].join("\n");
    fs.writeFileSync(envFile, content, { mode: 0o600 });
    console.log(`KEY dotfiles-inference created; secret written to ${envFile} (not printed).`);
  }

  console.log("DONE");
}

main().catch((err) => {
  console.error("FAILED:", err.message);
  process.exit(1);
});
