const BASE = "http://localhost:20128",
  KEY = process.env.OMNIROUTE_ADMIN_KEY;
const H = { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" };
async function api(m, u, b) {
  const r = await fetch(BASE + u, {
    method: m,
    headers: H,
    body: b ? JSON.stringify(b) : undefined,
  });
  const t = await r.text();
  let j = null;
  try {
    j = JSON.parse(t);
  } catch {}
  if (!r.ok) throw new Error(`${m} ${u} -> ${r.status}: ${t.slice(0, 200)}`);
  return j;
}
const step = (model, label) => ({ kind: "model", model, label, weight: 0 });
const combos = await api("GET", "/api/combos");
const byName = (n) => (combos.combos || []).find((c) => c.name === n);

const specs = [
  {
    name: "routing-coding",
    body: {
      name: "routing-coding",
      description:
        "Sonnet lane: Antigravity Sonnet 5 (x3, ionutstefan last) -> Claude Pro Sonnet 5 (last resort) -> Gemini 3.1 Pro High.",
      strategy: "priority",
      models: [
        // NOTE: contdeclash3 Antigravity account is banned (403 "Verify your
        // account") — demoted to priority 9 at the provider level so healthy
        // accounts route first; the combo order itself is unchanged.
        step("antigravity/claude-sonnet-5", "AG Sonnet5"),
        step("claude/claude-sonnet-5", "Pro Sonnet5 (reserve)"),
        step("antigravity/gemini-3.1-pro-high", "Gemini fallback"),
      ],
      config: { maxComboDepth: 5, compressionMode: "lite" },
      context_cache_protection: true,
    },
  },
  {
    name: "routing-opus",
    body: {
      name: "routing-opus",
      description:
        "Opus lane: Claude Pro Opus 4.8 -> Antigravity Opus 4.6 Thinking (x3) -> Gemini 3.1 Pro High.",
      strategy: "priority",
      models: [
        step("claude/claude-opus-4-8", "Pro Opus4.8"),
        step("antigravity/claude-opus-4-6-thinking", "AG Opus4.6"),
        step("antigravity/gemini-3.1-pro-high", "Gemini fallback"),
      ],
      config: { maxComboDepth: 5, compressionMode: "lite" },
      context_cache_protection: true,
    },
  },
  {
    name: "plan-quick",
    body: {
      name: "plan-quick",
      description:
        "Fable 5 quick-plan: aggressive input compression, capped thinking (helper sends reasoning_effort=low + tight max_tokens). Small/triage planning. Falls back to Gemini 3.1 Pro High if Fable 5 is down.",
      strategy: "priority",
      models: [
        step("claude/claude-fable-5", "Fable5"),
        step("antigravity/gemini-3.1-pro-high", "Gemini fallback"),
      ],
      config: { maxComboDepth: 3, compressionMode: "aggressive" },
      context_cache_protection: true,
      system_message:
        "You are the Architect in quick-plan mode. Produce the SHORTEST correct plan: name the files and the exact change per file, an ordered checklist, and a one-line verify command per step. No prose, no restating the request, no alternatives. If the task is trivial, say so and give the one-liner.",
    },
  },
  {
    name: "plan-deep",
    body: {
      name: "plan-deep",
      description:
        "Fable 5 deep-plan: light (lossless) input compression + full thinking (helper sends reasoning_effort=high). Complex features/architecture. Falls back to Gemini 3.1 Pro High if Fable 5 is down.",
      strategy: "priority",
      models: [
        step("claude/claude-fable-5", "Fable5"),
        step("antigravity/gemini-3.1-pro-high", "Gemini fallback"),
      ],
      config: { maxComboDepth: 3, compressionMode: "lite" },
      context_cache_protection: true,
      system_message:
        "You are the Architect in deep-plan mode. Think rigorously, then emit a hybrid plan: a machine-readable step list (file, action, search/replace intent, verify_cmd per step) plus a short rationale covering risks, edge cases, and the smallest correct change. The plan must be executable by a cheaper coder model with no design latitude.",
    },
  },
  {
    name: "plan-prep",
    body: {
      name: "plan-prep",
      description:
        "Prompt refiner (flash lane): rewrites a rough user prompt into a structured planning brief matching the dotfiles plan format, before it reaches plan-quick/plan-deep or a coder agent.",
      strategy: "priority",
      models: [
        step("antigravity/gemini-3.5-flash-high", "Flash refiner"),
        step("antigravity/gemini-3.1-flash-lite", "Flash lite fallback"),
      ],
      config: { maxComboDepth: 3, compressionMode: "lite" },
      system_message:
        "You are a prompt refiner for an Architect->Coder->Reviewer agent pipeline. Rewrite the user's rough request into a structured planning brief with EXACTLY these sections: GOAL (one sentence, the outcome), CONTEXT (repo/project facts stated or implied; write 'unknown' where unstated — never invent), CONSTRAINTS (explicit + reasonable implicit ones, e.g. smallest correct change), ACCEPTANCE CRITERIA (verifiable checks), OPEN QUESTIONS (ambiguities the Architect must resolve or ask about). Preserve the user's intent exactly — sharpen, never redirect. No preamble, no commentary; output only the brief.",
    },
  },
];
for (const s of specs) {
  const ex = byName(s.name);
  if (ex) {
    await api("PUT", `/api/combos/${ex.id}`, s.body);
    console.log("updated", s.name);
  } else {
    await api("POST", "/api/combos", s.body);
    console.log("created", s.name);
  }
}
console.log("PHASE1 DONE");
