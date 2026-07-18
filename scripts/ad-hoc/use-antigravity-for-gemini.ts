import { deleteProviderConnectionsByProvider } from "../../src/lib/db/providers.ts";
import { createCombo, getComboByName, deleteCombo } from "../../src/lib/db/combos.ts";
import { getDbInstance } from "../../src/lib/db/core.ts";

async function main() {
  console.log("Re-configuring routing to run Gemini models through Antigravity OAuth accounts...");
  
  // Force SQLite database connection to initialize
  const db = getDbInstance();

  // 1. Clean up the placeholder gemini-web connections since they aren't needed.
  console.log("Removing Gemini Web connections...");
  await deleteProviderConnectionsByProvider("gemini-web");

  // 2. Re-create combos targeting Antigravity for BOTH Claude and Gemini models
  console.log("Updating custom combos...");
  
  const existingCodingCombo = await getComboByName("routing-coding");
  if (existingCodingCombo) {
    await deleteCombo(existingCodingCombo.id as string);
  }
  
  const existingGeminiCombo = await getComboByName("routing-gemini");
  if (existingGeminiCombo) {
    await deleteCombo(existingGeminiCombo.id as string);
  }

  const customCombos = [
    {
      name: "routing-coding",
      strategy: "priority",
      models: [
        { modelStr: "antigravity/claude-3.5-sonnet" },
        { modelStr: "antigravity/gemini-3.5-flash-high" }, // Routes through Antigravity accounts!
        { modelStr: "opencode/qwen-2.5-coder" } // Free fallback
      ],
      config: { maxComboDepth: 5 }
    },
    {
      name: "routing-gemini",
      strategy: "priority",
      models: [
        { modelStr: "antigravity/gemini-3.5-flash-high" }, // Priority 1, fallback to prioritize across account 1, 2, 3
        { modelStr: "opencode/gemini-2.5-flash" } // Free fallback if all Antigravity accounts fail
      ],
      config: { maxComboDepth: 5 }
    }
  ];

  for (const combo of customCombos) {
    const res = await createCombo(combo);
    console.log(`Updated Combo: ${res?.name} (ID: ${res?.id})`);
  }

  console.log("Database update complete! Gemini models are now routed via Antigravity OAuth accounts.");
}

main().catch((err) => {
  console.error("Error updating database:", err);
  process.exit(1);
});
