import { createProviderConnection, getProviderConnections, deleteProviderConnectionsByProvider, deleteProviderConnection } from "../../src/lib/db/providers.ts";
import { createCombo, getComboByName, deleteCombo } from "../../src/lib/db/combos.ts";
import { getDbInstance } from "../../src/lib/db/core.ts";

async function main() {
  console.log("Seeding all options (Antigravity OAuth + Gemini Web cookies) side-by-side...");
  
  // Force SQLite database connection to initialize
  const db = getDbInstance();

  // 1. Clean existing connections to prevent duplicates
  console.log("Cleaning up old connections...");
  const existingConns = await getProviderConnections();
  for (const c of existingConns) {
    if (c.provider === "antigravity" || c.provider === "gemini-web" || c.provider === "gemini") {
      await deleteProviderConnection(c.id);
      console.log(`Deleted connection: ${c.name}`);
    }
  }

  // 2. Seed 3 Google Antigravity OAuth connections
  console.log("Seeding Google Antigravity connections...");
  const antigravityAccounts = [
    {
      provider: "antigravity",
      authType: "oauth",
      name: "Google Account 1 (Antigravity)",
      email: "google-account-1@gmail.com",
      accessToken: "mock-antigravity-token-1",
      refreshToken: "mock-antigravity-refresh-token-1",
      projectId: "mock-project-1",
      providerSpecificData: { projectId: "mock-project-1" },
      isActive: true,
      priority: 1,
      quotaWindowThresholds: {
        "gemini-3.5-flash-high": 10,
        "claude-3.5-sonnet": 10,
      },
    },
    {
      provider: "antigravity",
      authType: "oauth",
      name: "Google Account 2 (Antigravity)",
      email: "google-account-2@gmail.com",
      accessToken: "mock-antigravity-token-2",
      refreshToken: "mock-antigravity-refresh-token-2",
      projectId: "mock-project-2",
      providerSpecificData: { projectId: "mock-project-2" },
      isActive: true,
      priority: 2,
      quotaWindowThresholds: {
        "gemini-3.5-flash-high": 50,
        "claude-3.5-sonnet": 50,
      },
    },
    {
      provider: "antigravity",
      authType: "oauth",
      name: "Google Account 3 (Antigravity)",
      email: "google-account-3@gmail.com",
      accessToken: "mock-antigravity-token-3",
      refreshToken: "mock-antigravity-refresh-token-3",
      projectId: "mock-project-3",
      providerSpecificData: { projectId: "mock-project-3" },
      isActive: true,
      priority: 3,
      quotaWindowThresholds: {
        "gemini-3.5-flash-high": 90,
        "claude-3.5-sonnet": 90,
      },
    },
  ];

  for (const account of antigravityAccounts) {
    const res = await createProviderConnection(account);
    console.log(`Created Antigravity connection: ${res?.name} (ID: ${res?.id})`);
  }

  // 3. Seed 3 Gemini Web cookie connections
  console.log("Seeding Google Gemini Web connections...");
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

  // 4. Update custom combos
  console.log("Rebuilding custom combos...");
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
        { modelStr: "antigravity/claude-3.5-sonnet" },       // Priority 1: Claude Code via Antigravity OAuth accounts
        { modelStr: "antigravity/gemini-3.5-flash-high" },   // Priority 2: Gemini via Antigravity OAuth accounts
        { modelStr: "gemini-web/gemini-3.5-flash" },         // Priority 3: Gemini Web (cookie fallback)
        { modelStr: "opencode/qwen-2.5-coder" }               // Priority 4: Free fallback
      ],
      config: { maxComboDepth: 5 }
    },
    {
      name: "routing-gemini",
      strategy: "priority",
      models: [
        { modelStr: "antigravity/gemini-3.5-flash-high" },   // Priority 1: Gemini via Antigravity OAuth accounts
        { modelStr: "gemini-web/gemini-3.5-flash" },         // Priority 2: Gemini Web (cookie fallback)
        { modelStr: "opencode/gemini-2.5-flash" }             // Priority 3: Free fallback
      ],
      config: { maxComboDepth: 5 }
    }
  ];

  for (const combo of customCombos) {
    const res = await createCombo(combo);
    console.log(`Created Combo: ${res?.name} (ID: ${res?.id})`);
  }

  console.log("Complete configuration successful!");
}

main().catch((err) => {
  console.error("Error configuration database:", err);
  process.exit(1);
});
