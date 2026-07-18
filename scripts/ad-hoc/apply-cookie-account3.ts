import { getProviderConnections, updateProviderConnection } from "../../src/lib/db/providers.ts";
import { getDbInstance } from "../../src/lib/db/core.ts";

const UPDATES = [
  {
    email: "contdeclash3@gmail.com",
    priority: 3,
    cookie: "__Secure-1PSID=g.a000Agmoh-CD72gZiADN_afXL2lnzKaPPDWAp0NlkOvnLB0pQspjDOmMgxyv65UoZP-oExJzBQACgYKAU4SARISFQHGX2Miw2-A6rQqNcm3YGCawSZYsxoVAUF8yKrlXBeTKxCQykdXlE0vMR-e0076; __Secure-1PSIDTS=sidts-CjcBPWEu2ZllXIWkkl2SxaVEYbEj5-_E2EJuVSMd6KSatRSchfQ5droqhS5A_s2Xt7T2nbMaHyiwEAA",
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
