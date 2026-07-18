import { getProviderConnections, updateProviderConnection } from "../../src/lib/db/providers.ts";
import { getDbInstance } from "../../src/lib/db/core.ts";

const UPDATES: Array<{ email: string; priority: number; cookie: string }> = [
  {
    email: "ionutstefan2014@gmail.com",
    priority: 2,
    cookie: "__Secure-1PSID=g.a000_wiSd6tp2zTu9gu9zSrRTeZl3zZ65ewKdsHj6xApuxcCoR1BqasqPSGc8oqntqmwBGFfNgACgYKAQ8SARESFQHGX2MiQGbPiRgOU8JHDsR2_JZ_qBoVAUF8yKo6TljBBC07ZpjzUABaFHp-0076; __Secure-1PSIDTS=sidts-CjcBPWEu2bx6bFvycKKtvFqSucjwhBzjlSJFv8t0oP-2IqZ-nejRlczf1E2gfZcL1NRVFtSa1o8OEAA",
  },
];

async function main() {
  getDbInstance();
  const conns = await getProviderConnections();
  const geminiWebConns = conns
    .filter((c) => c.provider === "gemini-web")
    .sort((a, b) => (a.priority ?? 0) - (b.priority ?? 0));

  console.log("Gemini Web connections in DB:");
  for (const c of geminiWebConns) {
    console.log(`  Priority ${c.priority}: ${c.name} (ID: ${c.id})`);
  }

  for (const update of UPDATES) {
    const conn = geminiWebConns.find((c) => (c.priority ?? 0) === update.priority);
    if (!conn) {
      console.error(`No connection found with priority ${update.priority}`);
      continue;
    }
    await updateProviderConnection(conn.id, {
      name: `${update.email} (Gemini Web)`,
      apiKey: update.cookie,
    });
    console.log(`\n✓ Updated: ${update.email} → connection "${conn.name}" (ID: ${conn.id})`);
    console.log(`  Cookie: ${update.cookie.substring(0, 60)}...`);
  }
  console.log("\nDone.");
}

main().catch((err) => { console.error(err); process.exit(1); });
