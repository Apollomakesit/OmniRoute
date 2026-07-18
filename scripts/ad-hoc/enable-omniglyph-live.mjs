// Targeted, reversible flip of engines.omniglyph.enabled in the LIVE OmniRoute
// compression settings — nothing else is touched. Pass `off` to disable.
//   node scripts/ad-hoc/enable-omniglyph-live.mjs        → enable
//   node scripts/ad-hoc/enable-omniglyph-live.mjs off    → disable
const BASE = process.env.OMNIROUTE_URL || "http://localhost:20128";
const ADMIN = process.env.OMNIROUTE_ADMIN_KEY;
if (!ADMIN) {
  console.error("Set OMNIROUTE_ADMIN_KEY first.");
  process.exit(1);
}
const enable = process.argv[2] !== "off";
const H = { Authorization: `Bearer ${ADMIN}`, "Content-Type": "application/json" };

const cur = await (await fetch(`${BASE}/api/settings/compression`, { headers: H })).json();
const next = {
  ...cur,
  engines: {
    ...cur.engines,
    omniglyph: { ...(cur.engines?.omniglyph || {}), enabled: enable },
  },
};
const put = await fetch(`${BASE}/api/settings/compression`, {
  method: "PUT",
  headers: H,
  body: JSON.stringify(next),
});
if (!put.ok) {
  console.error(`PUT failed ${put.status}: ${(await put.text()).slice(0, 300)}`);
  process.exit(1);
}
const after = await (await fetch(`${BASE}/api/settings/compression`, { headers: H })).json();
console.log(
  `omniglyph.enabled = ${after.engines?.omniglyph?.enabled} ` +
    `(compression enabled=${after.enabled}, defaultMode=${after.defaultMode})`
);
