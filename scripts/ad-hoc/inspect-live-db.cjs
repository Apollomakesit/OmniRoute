// Read-only audit of the live OmniRoute DB. Never prints credential material.
const path = require("path");
const Database = require("better-sqlite3");

const DB = path.join(process.env.APPDATA, "omniroute", "storage.sqlite");
const db = new Database(DB, { readonly: true, fileMustExist: true });

const SECRET = /key|token|cookie|secret|credential|password|auth/i;
const SAFE_NAME = /^(id|name|provider|auth_type|authType|is_active|isActive|priority|test_status|testStatus|created|updated)/i;

function cols(table) {
  return db.prepare(`PRAGMA table_info(${table})`).all().map((c) => c.name);
}
function safeCols(table) {
  return cols(table).filter((c) => SAFE_NAME.test(c) || !SECRET.test(c));
}

const tables = db
  .prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")
  .all()
  .map((t) => t.name);
console.log("=== TABLES ===\n" + tables.join(", "));

function dump(table, pick, limit = 50) {
  if (!tables.includes(table)) return console.log(`\n=== ${table}: MISSING ===`);
  const use = pick || safeCols(table);
  const sel = use.map((c) => `"${c}"`).join(",");
  const rows = db.prepare(`SELECT ${sel} FROM "${table}" LIMIT ${limit}`).all();
  console.log(`\n=== ${table} (${rows.length}) cols=[${use.join(",")}] ===`);
  for (const r of rows) console.log(JSON.stringify(r));
}

for (const t of tables) {
  if (/^provider_connections$|combo|feature_flag|model_lock/i.test(t) && !/compression/.test(t)) {
    dump(t);
  }
}
dump("compression_combo_assignments");

// settings live in key_value — print all keys, but values only for safe topics
if (tables.includes("key_value")) {
  const rows = db.prepare(`SELECT "key","value" FROM key_value`).all();
  console.log(`\n=== key_value (${rows.length} keys) ===`);
  for (const r of rows) {
    const safe = /compress|cache|relay|headroom|dedup|context|combo|resilience|flag|setting/i.test(r.key);
    console.log(r.key + (safe ? " = " + String(r.value).slice(0, 400) : " (value hidden)"));
  }
}
db.close();
db.close();
