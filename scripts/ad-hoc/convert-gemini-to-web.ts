import { createProviderConnection, getProviderConnections, deleteProviderConnection } from "../../src/lib/db/providers.ts";
import { createCombo, getComboByName, deleteCombo } from "../../src/lib/db/combos.ts";
import { getDbInstance } from "../../src/lib/db/core.ts";

async function main() {
  console.log("Updating database to use Gemini Web (Free) instead of Gemini Studio (API Key)...");
  
  // Force SQLite database connection to initialize
  const db = getDbInstance();

  // 1. Delete existing Gemini Studio connections
  const connections = await getProviderConnections();
  for (const conn of connections) {
    if (conn.provider === "gemini") {
      await deleteProviderConnection(conn.id);
      console.log(`Deleted Gemini Studio connection: ${conn.name}`);
    }
  }

  // 2. Add 3 Gemini Web (Free) connections
  console.log("Adding Google Gemini Web connections...");
  const geminiWebAccounts = [
    {
      provider: "gemini-web",
      authType: "cookie",
      name: "Google Account 1 (Gemini Web)",
      apiKey: "__Secure-1PSID=mock-cookie-1; __Secure-1PSIDTS=mock-cookie-ts-1",
      isActive: true,
      priority: 1,
      quotaWindowThresholds: {
        "gemini-3.5-flash": 10,
      },
    },
    {
      provider: "gemini-web",
      authType: "cookie",
      name: "Google Account 2 (Gemini Web)",
      apiKey: "__Secure-1PSID=mock-cookie-2; __Secure-1PSIDTS=mock-cookie-ts-2",
      isActive: true,
      priority: 2,
      quotaWindowThresholds: {
        "gemini-3.5-flash": 50,
      },
    },
    {
      provider: "gemini-web",
      authType: "cookie",
      name: "Google Account 3 (Gemini Web)",
      apiKey: "__Secure-1PSID=mock-cookie-3; __Secure-1PSIDTS=mock-cookie-ts-3",
      isActive: true,
      priority: 3,
      quotaWindowThresholds: {
        "gemini-3.5-flash": 90,
      },
    },
  ];

  for (const account of geminiWebAccounts) {
    const res = await createProviderConnection(account);
    console.log(`Created Gemini Web connection: ${res?.name} (ID: ${res?.id})`);
  }

  // 3. Update combos to point to gemini-web/gemini-3.5-flash instead of gemini/gemini-2.5-flash
  console.log("Updating custom combos for Gemini Web...");
  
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
        { modelStr: "gemini-web/gemini-3.5-flash" },
        { modelStr: "opencode/qwen-2.5-coder" } // Free provider
      ],
      config: { maxComboDepth: 5 }
    },
    {
      name: "routing-gemini",
      strategy: "priority",
      models: [
        { modelStr: "antigravity/gemini-3.5-flash-high" },
        { modelStr: "gemini-web/gemini-3.5-flash" }
      ],
      config: { maxComboDepth: 5 }
    }
  ];

  for (const combo of customCombos) {
    const res = await createCombo(combo);
    console.log(`Created Combo: ${res?.name} (ID: ${res?.id})`);
  }

  console.log("Database update complete!");
}

main().catch((err) => {
  console.error("Error updating database:", err);
  process.exit(1);
});
