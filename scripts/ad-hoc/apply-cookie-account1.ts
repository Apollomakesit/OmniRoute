import { getProviderConnections, updateProviderConnection } from "../../src/lib/db/providers.ts";
import { getDbInstance } from "../../src/lib/db/core.ts";

const UPDATES = [
  {
    email: "apollomakesit@gmail.com",
    priority: 1,
    cookie: "__Secure-1PSID=g.a000Agm3LwEwA31V7TB8ksf7MZMAqlQnPPWLxqGjMAy1SKQ2ia9DVZc0LCva5_PvuUEkS-smggACgYKAcASARASFQHGX2MirPIcLvDXc6YSkmBpqDPLsxoVAUF8yKru3xphWeYLwP9RDTWQeRwA0076; __Secure-1PSIDTS=sidts-CjYBPWEu2ZIuNFXIzfk280U13QmQoSxjhvsHOr615CMdb4pTnCNDTl87iHTDTujIOnk914MAr2gQAA",
  },
];

async function main() {
  getDbInstance();
  const conns = await getProviderConnections();
  const geminiWebConns = conns
    .filter((c) => c.provider === "gemini-web")
    .sort((a, b) => (a.priority ?? 0) - (b.priority ?? 0));

  for (const update of UPDATES) {
    const conn = geminiWebConns.find((c) => (c.priority ?? 0) === update.priority);
    if (!conn) { console.error(`No connection at priority ${update.priority}`); continue; }
    await updateProviderConnection(conn.id, {
      name: `${update.email} (Gemini Web)`,
      apiKey: update.cookie,
    });
    console.log(`\n✓ Updated priority ${update.priority}: ${update.email}`);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
