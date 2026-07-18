import fs from "fs";
import path from "path";
import { getProviderConnections, updateProviderConnection } from "../../src/lib/db/providers.ts";
import { getDbInstance } from "../../src/lib/db/core.ts";

async function main() {
  const cookieFile = path.resolve("scripts/ad-hoc/gemini-cookies.json");
  if (!fs.existsSync(cookieFile)) {
    console.error("gemini-cookies.json not found. Run extract-gemini-cookies-live.mjs first.");
    process.exit(1);
  }

  const cookies: Array<{ profile: string; email: string; cookie: string }> = JSON.parse(
    fs.readFileSync(cookieFile, "utf-8")
  );

  console.log(`Found ${cookies.length} cookie(s) to apply.`);

  const db = getDbInstance();
  const connections = await getProviderConnections();
  const geminiWebConns = connections
    .filter((c) => c.provider === "gemini-web")
    .sort((a, b) => (a.priority ?? 0) - (b.priority ?? 0));

  if (geminiWebConns.length === 0) {
    console.error("No gemini-web connections found in database. Run configure-all-options.ts first.");
    process.exit(1);
  }

  for (let i = 0; i < Math.min(cookies.length, geminiWebConns.length); i++) {
    const conn = geminiWebConns[i];
    const { email, cookie } = cookies[i];

    await updateProviderConnection(conn.id, {
      name: `${email} (Gemini Web)`,
      apiKey: cookie,
    });
    console.log(`✓ Applied cookie for ${email} → connection "${conn.name}" (ID: ${conn.id})`);
  }

  console.log("\nAll cookies applied. Gemini Web connections are ready.");
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
