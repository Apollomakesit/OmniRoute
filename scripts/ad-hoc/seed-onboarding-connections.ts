import { createProviderConnection, getProviderConnections } from "../../src/lib/db/providers.ts";
import { createApiKey, getApiKeys } from "../../src/lib/db/apiKeys.ts";
import { createCombo, getComboByName } from "../../src/lib/db/combos.ts";
import { getDbInstance } from "../../src/lib/db/core.ts";

async function main() {
  console.log("Initializing database and seeding connections...");

  // Force SQLite database connection to initialize
  const db = getDbInstance();
  console.log("Database initialized.");

  // Fetch existing connections to avoid duplicates
  const existingConnections = await getProviderConnections();
  const getExistingConnection = (provider: string, name: string) => {
    return existingConnections.find(c => c.provider === provider && c.name === name);
  };

  // 1. Seed 3 Google Antigravity accounts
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
    const existing = getExistingConnection(account.provider, account.name);
    if (!existing) {
      const res = await createProviderConnection(account);
      console.log(`Created Antigravity connection: ${res?.name} (ID: ${res?.id})`);
    } else {
      console.log(`Antigravity connection already exists: ${account.name}`);
    }
  }

  // 2. Seed 3 Google Gemini accounts
  console.log("Seeding Google Gemini connections...");
  const geminiAccounts = [
    {
      provider: "gemini",
      authType: "apikey",
      name: "Google Account 1 (Gemini Studio)",
      apiKey: "mock-gemini-key-1",
      isActive: true,
      priority: 1,
      quotaWindowThresholds: {
        "gemini-3.5-flash": 10,
      },
    },
    {
      provider: "gemini",
      authType: "apikey",
      name: "Google Account 2 (Gemini Studio)",
      apiKey: "mock-gemini-key-2",
      isActive: true,
      priority: 2,
      quotaWindowThresholds: {
        "gemini-3.5-flash": 50,
      },
    },
    {
      provider: "gemini",
      authType: "apikey",
      name: "Google Account 3 (Gemini Studio)",
      apiKey: "mock-gemini-key-3",
      isActive: true,
      priority: 3,
      quotaWindowThresholds: {
        "gemini-3.5-flash": 90,
      },
    },
  ];

  for (const account of geminiAccounts) {
    const existing = getExistingConnection(account.provider, account.name);
    if (!existing) {
      const res = await createProviderConnection(account);
      console.log(`Created Gemini connection: ${res?.name} (ID: ${res?.id})`);
    } else {
      console.log(`Gemini connection already exists: ${account.name}`);
    }
  }

  // 3. Seed 1 Claude Code account
  console.log("Seeding Claude Code connection...");
  const claudeAccount = {
    provider: "claude",
    authType: "oauth",
    name: "Claude Code Account",
    email: "claude-code@example.com",
    accessToken: "mock-claude-token",
    refreshToken: "mock-claude-refresh-token",
    isActive: true,
    priority: 1,
  };
  const existingClaude = getExistingConnection(claudeAccount.provider, claudeAccount.name);
  if (!existingClaude) {
    const claudeRes = await createProviderConnection(claudeAccount);
    console.log(`Created Claude Code connection: ${claudeRes?.name} (ID: ${claudeRes?.id})`);
  } else {
    console.log(`Claude Code connection already exists: ${claudeAccount.name}`);
  }

  // 4. Create custom Combos for routing (e.g. routing to antigravity first, then fallback to gemini or free)
  console.log("Creating/verifying custom Combos...");
  const customCombos = [
    {
      name: "routing-coding",
      strategy: "priority",
      models: [
        { modelStr: "antigravity/claude-3.5-sonnet" },
        { modelStr: "gemini/gemini-2.5-flash" },
        { modelStr: "opencode/qwen-2.5-coder" } // Free provider
      ],
      config: { maxComboDepth: 5 }
    },
    {
      name: "routing-gemini",
      strategy: "priority",
      models: [
        { modelStr: "antigravity/gemini-3.5-flash-high" },
        { modelStr: "gemini/gemini-2.5-flash" }
      ],
      config: { maxComboDepth: 5 }
    }
  ];

  for (const combo of customCombos) {
    const existingCombo = await getComboByName(combo.name);
    if (!existingCombo) {
      const res = await createCombo(combo);
      console.log(`Created Combo: ${res?.name} (ID: ${res?.id})`);
    } else {
      console.log(`Combo already exists: ${combo.name}`);
    }
  }

  // 5. Create local OmniRoute API key if none exists
  console.log("Creating/verifying OmniRoute API key...");
  const existingKeys = await getApiKeys();
  const existingKey = existingKeys.find(k => k.name === "Local cc-switch API Key");
  if (!existingKey) {
    const localApiKey = await createApiKey("Local cc-switch API Key", "local-machine-id", ["admin", "read", "write"]);
    console.log(`\n==================================================`);
    console.log(`API Key generated: ${localApiKey.key}`);
    console.log(`Save this key! It will be used in your local configuration.`);
    console.log(`==================================================\n`);
  } else {
    console.log(`\n==================================================`);
    console.log(`API Key already exists: ${existingKey.key}`);
    console.log(`Use this key for your local configuration.`);
    console.log(`==================================================\n`);
  }

  console.log("Seeding complete!");
}

main().catch((err) => {
  console.error("Error seeding database:", err);
  process.exit(1);
});
