import { createRequire } from "module";
import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import os from "os";

const require = createRequire(import.meta.url);
const Database = require("better-sqlite3");

const CHROME_USER_DATA = path.join(os.homedir(), "AppData", "Local", "Google", "Chrome", "User Data");

// Check Chrome version
try {
  const ver = execSync(
    `(Get-Item "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe").VersionInfo.FileVersion`,
    { shell: "powershell", encoding: "utf-8", windowsHide: true }
  ).trim();
  console.log("Chrome version:", ver);
} catch { console.log("Chrome version: unknown"); }

const cookiePath = path.join(CHROME_USER_DATA, "Default", "Network", "Cookies");
const tmp = path.join(os.tmpdir(), "cookies-diag.db");
fs.copyFileSync(cookiePath, tmp);

const db = new Database(tmp, { readonly: true, fileMustExist: true });
const rows = db.prepare(`
  SELECT host_key, name, encrypted_value
  FROM cookies
  WHERE host_key IN ('.google.com', 'gemini.google.com', '.gemini.google.com')
    AND (name = '__Secure-1PSID' OR name = '__Secure-1PSIDTS')
`).all();

console.log(`\nFound ${rows.length} row(s):`);
for (const row of rows) {
  const buf = Buffer.isBuffer(row.encrypted_value)
    ? row.encrypted_value
    : Buffer.from(row.encrypted_value);
  const magic = buf.slice(0, 3).toString("utf8");
  const hexPrefix = buf.slice(0, 6).toString("hex");
  console.log(`  ${row.host_key}  ${row.name}`);
  console.log(`    length=${buf.length}  magic="${magic}"  hex_prefix=${hexPrefix}`);
}

db.close();
fs.unlinkSync(tmp);

// Check if app_bound_encrypted_key exists
const localState = JSON.parse(fs.readFileSync(path.join(CHROME_USER_DATA, "Local State"), "utf-8"));
console.log("\nLocal State keys under os_crypt:", Object.keys(localState?.os_crypt ?? {}));
if (localState?.os_crypt?.app_bound_encrypted_key) {
  console.log("  ⚠ app_bound_encrypted_key FOUND — Chrome 127+ App-Bound Encryption is active");
} else {
  console.log("  ✓ No app_bound_encrypted_key — standard DPAPI encryption");
}
