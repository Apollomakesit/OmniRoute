import { createRequire } from "module";
import fs from "fs";
import path from "path";
import os from "os";

const require = createRequire(import.meta.url);
const Database = require("better-sqlite3");

const CHROME_USER_DATA = path.join(os.homedir(), "AppData", "Local", "Google", "Chrome", "User Data");

const cookiePath = path.join(CHROME_USER_DATA, "Default", "Network", "Cookies");
const tmp = path.join(os.tmpdir(), "cookies-check.db");
fs.copyFileSync(cookiePath, tmp);

const db = new Database(tmp, { readonly: true, fileMustExist: true });

// Check total cookie count and recent google.com cookies
const total = db.prepare("SELECT COUNT(*) as n FROM cookies").get();
console.log("Total cookies:", total.n);

const googleRows = db.prepare(`
  SELECT host_key, name, LENGTH(encrypted_value) as ev_len
  FROM cookies
  WHERE host_key LIKE '%google%'
  ORDER BY creation_utc DESC
  LIMIT 40
`).all();

console.log("\nRecent Google cookies:");
console.log(JSON.stringify(googleRows, null, 2));

const geminiRows = db.prepare(`
  SELECT host_key, name, LENGTH(encrypted_value) as ev_len
  FROM cookies
  WHERE host_key LIKE '%gemini%'
`).all();

console.log("\nGemini-specific cookies:");
console.log(JSON.stringify(geminiRows, null, 2));

db.close();
fs.unlinkSync(tmp);
