/**
 * scripts/ad-hoc/extract-gemini-cookies-dpapi.mjs
 *
 * Reads Chrome's encrypted cookie database directly (no browser launch needed).
 * Decrypts __Secure-1PSID for gemini.google.com from each Chrome profile using:
 *   - PowerShell + Windows DPAPI to recover Chrome's AES master key
 *   - Node.js crypto (AES-256-GCM) to decrypt individual cookie values
 *   - better-sqlite3 to read the cookies SQLite file
 */

import { execSync } from "child_process";
import { createDecipheriv } from "crypto";
import { createRequire } from "module";
import fs from "fs";
import path from "path";
import os from "os";

const require = createRequire(import.meta.url);
const Database = require("better-sqlite3");

const CHROME_USER_DATA = path.join(
  os.homedir(),
  "AppData", "Local", "Google", "Chrome", "User Data"
);

const PROFILES = [
  { dir: "Default",   hint: "apollomakesit@gmail.com"   },
  { dir: "Profile 1", hint: "ionutstefan2014@gmail.com"  },
  { dir: "Profile 2", hint: "contdeclash3@gmail.com"     },
];

// ── 1. Get Chrome's AES-256 master key via Windows DPAPI ────────────────────

function getChromeMasterKey() {
  const localStatePath = path.join(CHROME_USER_DATA, "Local State");
  if (!fs.existsSync(localStatePath)) {
    throw new Error(`Local State not found at: ${localStatePath}`);
  }
  const localState = JSON.parse(fs.readFileSync(localStatePath, "utf-8"));
  const encryptedKeyB64 = localState?.os_crypt?.encrypted_key;
  if (!encryptedKeyB64) throw new Error("os_crypt.encrypted_key not found in Local State");

  // PowerShell: decode base64, strip 5-byte DPAPI prefix, decrypt with DPAPI
  const ps = `
Add-Type -AssemblyName System.Security;
$enc = [Convert]::FromBase64String('${encryptedKeyB64}');
$stripped = $enc[5..($enc.Length - 1)];
$key = [System.Security.Cryptography.ProtectedData]::Unprotect($stripped, $null, [System.Security.Cryptography.DataProtectionScope]::CurrentUser);
[Convert]::ToBase64String($key)
`.trim().replace(/\n/g, " ");

  const result = execSync(`powershell -NoProfile -Command "${ps}"`, {
    encoding: "utf-8",
    windowsHide: true,
  }).trim();

  return Buffer.from(result, "base64");
}

// ── 2. Decrypt a single AES-256-GCM cookie value ────────────────────────────

function decryptCookieValue(encryptedBuffer, aesKey) {
  // Chrome v10 format: 3-byte magic ("v10") + 12-byte IV + ciphertext + 16-byte GCM tag
  if (!encryptedBuffer || encryptedBuffer.length < 31) return null;
  const magic = encryptedBuffer.slice(0, 3).toString("utf8");
  if (magic !== "v10" && magic !== "v11") return null;

  const iv = encryptedBuffer.slice(3, 15);
  const tag = encryptedBuffer.slice(-16);
  const ciphertext = encryptedBuffer.slice(15, -16);

  try {
    const decipher = createDecipheriv("aes-256-gcm", aesKey, iv);
    decipher.setAuthTag(tag);
    return decipher.update(ciphertext, undefined, "utf-8") + decipher.final("utf-8");
  } catch {
    return null;
  }
}

// ── 3. Extract cookies from a Chrome profile ────────────────────────────────

function extractCookiesFromProfile(profileDir, aesKey) {
  const cookiePath = path.join(CHROME_USER_DATA, profileDir, "Network", "Cookies");
  if (!fs.existsSync(cookiePath)) {
    console.log(`  No Cookies DB found at: ${cookiePath}`);
    return null;
  }

  // Copy to temp to avoid SQLite lock issues
  const tmpPath = path.join(os.tmpdir(), `chrome-cookies-${Date.now()}.db`);
  fs.copyFileSync(cookiePath, tmpPath);

  let db;
  try {
    db = new Database(tmpPath, { readonly: true, fileMustExist: true });
    const rows = db.prepare(`
      SELECT name, encrypted_value
      FROM cookies
      WHERE host_key IN ('.google.com', 'gemini.google.com', '.gemini.google.com')
        AND (name = '__Secure-1PSID' OR name = '__Secure-1PSIDTS')
    `).all();

    const cookies = {};
    for (const row of rows) {
      const val = decryptCookieValue(Buffer.from(row.encrypted_value), aesKey);
      if (val) cookies[row.name] = val;
    }
    return cookies;
  } finally {
    try { db?.close(); } catch {}
    try { fs.unlinkSync(tmpPath); } catch {}
  }
}

// ── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log("╔══════════════════════════════════════════════════════╗");
  console.log("║   Gemini Cookie Extractor (DPAPI direct-read)        ║");
  console.log("╚══════════════════════════════════════════════════════╝\n");

  console.log("Decrypting Chrome master key via Windows DPAPI...");
  let aesKey;
  try {
    aesKey = getChromeMasterKey();
    console.log(`✓ Master key recovered (${aesKey.length} bytes)\n`);
  } catch (err) {
    console.error(`✗ Failed to get Chrome master key: ${err.message}`);
    process.exit(1);
  }

  const results = [];

  for (const { dir, hint } of PROFILES) {
    console.log(`── Profile: ${dir} (${hint}) ──`);
    try {
      const cookies = extractCookiesFromProfile(dir, aesKey);
      if (!cookies || !cookies["__Secure-1PSID"]) {
        console.log(`  ✗ No __Secure-1PSID found — account may not have visited gemini.google.com\n`);
        continue;
      }

      const psid   = cookies["__Secure-1PSID"];
      const psidts = cookies["__Secure-1PSIDTS"];
      const cookieStr = `__Secure-1PSID=${psid}${psidts ? `; __Secure-1PSIDTS=${psidts}` : ""}`;

      console.log(`  ✓ __Secure-1PSID: ${psid.substring(0, 20)}...`);
      if (psidts) console.log(`  ✓ __Secure-1PSIDTS: ${psidts.substring(0, 20)}...`);

      results.push({ profile: dir, email: hint, cookie: cookieStr, psid, psidts: psidts ?? null });
      console.log();
    } catch (err) {
      console.log(`  ✗ Error: ${err.message}\n`);
    }
  }

  if (results.length === 0) {
    console.error("No cookies found in any profile.");
    console.error("You need to visit gemini.google.com in Chrome while logged into each account.");
    process.exit(1);
  }

  const outFile = path.resolve("scripts/ad-hoc/gemini-cookies.json");
  fs.writeFileSync(outFile, JSON.stringify(results, null, 2));

  console.log(`\n╔══════════════════════════════════════════════════════╗`);
  console.log(`║  Extracted ${results.length}/3 cookie(s) → gemini-cookies.json    ║`);
  console.log(`╚══════════════════════════════════════════════════════╝`);
  for (const r of results) {
    console.log(`\n  ${r.email}: ${r.cookie.substring(0, 60)}...`);
  }
}

main().catch((err) => {
  console.error("Fatal:", err.message);
  process.exit(1);
});
