// Live end-to-end probe: sends a real request through the running OmniRoute proxy
// for each (label, model) and prints the X-OmniRoute-Compression response header,
// which names the techniques applied (omniglyph:context-as-image = fired) or the
// skip reason. Large system prompt so omniglyph clears its profitability gate.
const BASE = process.env.OMNIROUTE_URL || "http://localhost:20128";
const KEY = process.env.OMNIROUTE_API_KEY;
if (!KEY) {
  console.error("Set OMNIROUTE_API_KEY first.");
  process.exit(1);
}

// ~18KB dense system prompt (tool docs + rules) — the kind of bulk omniglyph targets.
const SYSTEM =
  "You are a coding agent. Follow these rules and tool contracts exactly.\n" +
  Array.from(
    { length: 320 },
    (_, i) =>
      `Rule ${i}: when invoking tool_${i}(arg_${i}: string, flag_${i}: boolean) ` +
      `you must validate arg_${i} against schema_${i} and log outcome_${i}="${"z".repeat(40)}".`
  ).join("\n");

const CASES = [
  { label: "Fable 5 (OAuth)", model: "Fable-5", expect: "FIRE" },
  { label: "Opus 4.8 (OAuth)", model: "claude/claude-opus-4-8", expect: "SKIP" },
];

for (const c of CASES) {
  const body = {
    model: c.model,
    max_tokens: 16,
    system: SYSTEM,
    messages: [{ role: "user", content: "Reply with the single word OK." }],
  };
  let res, headerVal, status;
  try {
    res = await fetch(`${BASE}/v1/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${KEY}`,
        "Content-Type": "application/json",
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify(body),
    });
    status = res.status;
    headerVal = res.headers.get("x-omniroute-compression");
    await res.text(); // drain
  } catch (e) {
    console.log(`${c.label}: request error ${e.message}`);
    continue;
  }
  const fired = (headerVal ?? "").includes("omniglyph:context-as-image");
  const actual = fired ? "FIRE" : "SKIP";
  const ok = actual === c.expect;
  console.log(
    `${ok ? "PASS" : "FAIL"}  ${c.label.padEnd(18)} model=${c.model.padEnd(24)} ` +
      `http=${status} => ${actual} (expected ${c.expect})`
  );
  console.log(`        X-OmniRoute-Compression: ${headerVal ?? "(none)"}`);
}
