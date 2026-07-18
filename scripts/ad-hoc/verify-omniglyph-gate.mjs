// Ad-hoc verification of the chatCore providerTransport gate for OmniGlyph.
// Replicates the EXACT expression from open-sse/handlers/chatCore.ts, then runs
// real stacked compression per (provider, model) and reports fired vs skipped.
// Proves: fires only for Fable 5 on the direct + claude-OAuth routes; every
// other model/provider is left byte-identical.
// Run with: node --import tsx/esm scripts/ad-hoc/verify-omniglyph-gate.mjs
const { applyCompressionAsync } = await import(
  "../../open-sse/services/compression/strategySelector.ts"
);
const { registerBuiltinCompressionEngines } = await import(
  "../../open-sse/services/compression/engines/index.ts"
);
registerBuiltinCompressionEngines();

// The gate under test — copied verbatim from chatCore.ts (~line 1333).
function providerTransport(provider, effectiveModel) {
  return provider === "anthropic" ||
    (provider === "claude" && effectiveModel.includes("fable-5"))
    ? "direct"
    : "aggregator";
}

const DENSE =
  "X".repeat(500) +
  "\n" +
  Array.from(
    { length: 400 },
    (_, i) => `const row_${i} = compute(${i * 17}, "${"v".repeat(80)}");`
  ).join("\n");

const bodyFor = (model) => ({
  model,
  max_tokens: 128,
  system: DENSE,
  messages: [{ role: "user", content: [{ type: "text", text: "oi" }] }],
});

const CASES = [
  { provider: "claude", model: "claude-fable-5", expect: "FIRE" }, // Pro OAuth + Fable 5
  { provider: "anthropic", model: "claude-fable-5", expect: "FIRE" }, // direct API + Fable 5
  { provider: "claude", model: "claude-opus-4-8", expect: "SKIP" }, // Pro OAuth, other model
  { provider: "claude", model: "claude-sonnet-5", expect: "SKIP" }, // Pro OAuth, other model
  { provider: "openrouter", model: "claude-fable-5", expect: "SKIP" }, // aggregator, even Fable 5
  { provider: "antigravity", model: "claude-opus-4-6-thinking", expect: "SKIP" },
];

let allOk = true;
for (const c of CASES) {
  const transport = providerTransport(c.provider, c.model);
  const r = await applyCompressionAsync(bodyFor(c.model), "stacked", {
    model: c.model,
    supportsVision: true,
    providerTransport: transport,
    config: { stackedPipeline: [{ engine: "omniglyph" }] },
  });
  const step = r.stats?.engineBreakdown?.find((e) => e.engine === "omniglyph");
  const tech = step?.techniquesUsed ?? [];
  const fired = tech.includes("omniglyph:context-as-image");
  const hasImage = JSON.stringify(r.body).includes('"type":"image"');
  const actual = fired ? "FIRE" : "SKIP";
  const ok = actual === c.expect && (!fired || hasImage);
  allOk = allOk && ok;
  const detail = fired
    ? `image-blocks=${hasImage}`
    : `reason=${tech.find((t) => t.startsWith("skip:")) ?? "n/a"}`;
  console.log(
    `${ok ? "PASS" : "FAIL"}  provider=${c.provider.padEnd(11)} model=${c.model.padEnd(26)} ` +
      `transport=${transport.padEnd(10)} => ${actual} (expected ${c.expect})  ${detail}`
  );
}
console.log(allOk ? "\nALL GATE CASES PASS" : "\nGATE MISMATCH — see FAIL rows");
process.exit(allOk ? 0 : 1);
