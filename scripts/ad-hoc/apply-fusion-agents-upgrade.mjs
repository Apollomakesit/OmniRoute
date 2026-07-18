// Targeted, idempotent upgrade of the LIVE OmniRoute server (localhost:20128):
//   1. fusion-free: enable server-side agentic tools + reasoning-stream progress,
//      raise quorum to 4, extend the panel system message with tool guidance.
//   2. New combo routing-opus-agents: antigravity-only opus lane for subagent
//      teams (never touches the Claude Pro account).
//   3. New API key cc-agent-teams with per-key modelRewrites mapping Claude
//      tier model ids -> combos (main-thread Fable stays on Claude Pro, all
//      subagent tiers go to antigravity/free lanes).
// Deliberately does NOT rewrite routing-coding/routing-opus/routing-fast — the
// live definitions (apply-routing-v2 generation) are newer than the ones in
// apply-fable5-config.mjs.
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
  if (!res.ok) throw new Error(`${method} ${url} -> ${res.status}: ${text.slice(0, 300)}`);
  return json;
}

const TOOL_GUIDANCE =
  "Tools may be available to you (web_search, fetch_url, read_file, grep, list_dir). " +
  "Verify claims against the live web or the local codebase before asserting them, and cite what you checked.";

async function main() {
  const combosRes = await api("GET", "/api/combos");
  const combos = combosRes.combos || [];
  const byName = (n) => combos.find((c) => c.name === n);

  // ── 1. fusion-free upgrade ──────────────────────────────────────────────
  const fusion = byName("fusion-free");
  if (!fusion) throw new Error("fusion-free combo not found on live server");
  const sysMsg = String(fusion.system_message || "");
  const nextSysMsg = sysMsg.includes("web_search") ? sysMsg : `${sysMsg} ${TOOL_GUIDANCE}`.trim();
  await api("PUT", `/api/combos/${fusion.id}`, {
    name: fusion.name,
    description: fusion.description,
    strategy: fusion.strategy,
    models: fusion.models,
    system_message: nextSysMsg,
    config: {
      ...(fusion.config || {}),
      fusionTuning: {
        ...((fusion.config || {}).fusionTuning || {}),
        minPanel: 4,
        stragglerGraceMs: 20000,
        panelHardTimeoutMs: 180000,
      },
      fusionTools: {
        enabled: true,
        webSearch: true,
        fileTools: true,
        sandboxRoots: ["E:/Github Repos"],
        maxIterations: 6,
      },
      fusionStreamProgress: true,
    },
  });
  console.log("COMBO updated: fusion-free (tools + progress + minPanel 4 + tool guidance)");

  // ── 2. routing-opus-agents (antigravity-only heavy lane) ────────────────
  const agentLane = {
    name: "routing-opus-agents",
    description:
      "Opus lane for subagent teams: Antigravity Opus 4.6 Thinking -> Antigravity Sonnet 5 -> Gemini 3.1 Pro High. Never uses the Claude Pro account — use routing-opus for deliberate Pro-first calls.",
    strategy: "priority",
    models: [
      { kind: "model", model: "antigravity/claude-opus-4-6-thinking", weight: 0 },
      { kind: "model", model: "antigravity/claude-sonnet-5", weight: 0 },
      { kind: "model", model: "antigravity/gemini-3.1-pro-high", weight: 0 },
    ],
    config: { compressionMode: "lite", maxComboDepth: 5 },
    context_cache_protection: true,
  };
  const existingLane = byName("routing-opus-agents");
  if (existingLane) {
    await api("PUT", `/api/combos/${existingLane.id}`, agentLane);
    console.log("COMBO updated: routing-opus-agents");
  } else {
    await api("POST", "/api/combos", agentLane);
    console.log("COMBO created: routing-opus-agents");
  }

  // ── 3. cc-agent-teams key with tier -> combo rewrites ───────────────────
  const MODEL_REWRITES = {
    "claude-fable-*": "Fable-5",
    "claude-opus-*": "routing-opus-agents",
    "claude-sonnet-*": "routing-coding",
    "claude-haiku-*": "routing-fast",
    "*": "routing-coding",
  };
  const envFile = path.join(os.homedir(), ".omniroute.env");
  const envText = fs.existsSync(envFile) ? fs.readFileSync(envFile, "utf8") : "";
  const keysRes = await api("GET", "/api/keys");
  const keys = keysRes.keys || keysRes || [];
  let teamKey = Array.isArray(keys) ? keys.find((k) => k.name === "cc-agent-teams") : null;

  if (!teamKey || !/OMNIROUTE_AGENT_TEAMS_KEY=.+/.test(envText)) {
    if (teamKey) await api("DELETE", `/api/keys/${teamKey.id}`).catch(() => {});
    const created = await api("POST", "/api/keys", { name: "cc-agent-teams", scopes: [] });
    const plaintext = created.key || created.apiKey || created.value;
    if (!plaintext) throw new Error("Key creation returned no plaintext key field");
    teamKey = created;
    const line = `export OMNIROUTE_AGENT_TEAMS_KEY="${plaintext}"`;
    const nextEnv = /OMNIROUTE_AGENT_TEAMS_KEY=.*/.test(envText)
      ? envText.replace(/export OMNIROUTE_AGENT_TEAMS_KEY=.*/g, line)
      : `${envText.trimEnd()}\n${line}\n`;
    fs.writeFileSync(envFile, nextEnv, { mode: 0o600 });
    console.log("KEY created: cc-agent-teams (written to ~/.omniroute.env as OMNIROUTE_AGENT_TEAMS_KEY)");
  } else {
    console.log("KEY cc-agent-teams already exists and env is populated — kept.");
  }

  const keyId = teamKey.id;
  await api("PATCH", `/api/keys/${keyId}`, { modelRewrites: MODEL_REWRITES });
  console.log(`KEY cc-agent-teams rewrites applied: ${JSON.stringify(MODEL_REWRITES)}`);

  // ── 4. Verify ────────────────────────────────────────────────────────────
  const after = await api("GET", "/api/combos");
  const f = (after.combos || []).find((c) => c.name === "fusion-free");
  const lane = (after.combos || []).find((c) => c.name === "routing-opus-agents");
  console.log(
    `VERIFY fusion-free: minPanel=${f?.config?.fusionTuning?.minPanel} tools=${Boolean(
      f?.config?.fusionTools?.enabled
    )} progress=${f?.config?.fusionStreamProgress}`
  );
  console.log(`VERIFY routing-opus-agents: ${lane ? (lane.models || []).length + " models" : "MISSING"}`);
  const keyAfter = await api("GET", `/api/keys/${keyId}`);
  console.log(`VERIFY cc-agent-teams rewrites: ${JSON.stringify(keyAfter.modelRewrites || null)}`);
}

main().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
