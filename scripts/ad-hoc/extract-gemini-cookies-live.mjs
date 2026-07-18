/**
 * scripts/ad-hoc/extract-gemini-cookies-live.mjs
 *
 * Kills any running Chrome processes, then launches Chrome with the real
 * user profile for each account, navigates to gemini.google.com, waits for
 * __Secure-1PSID to appear, and saves to gemini-cookies.json.
 */
import { chromium } from "playwright";
import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import os from "os";

const CHROME_USER_DATA = path.join(
  os.homedir(),
  "AppData", "Local", "Google", "Chrome", "User Data"
);

// The 3 accounts mapped to their Chrome profile dirs.
// apollomakesit@gmail.com is Default. The other two accounts
// (ionutstefan2014@gmail.com, contdeclash3@gmail.com) need to be added as
// Chrome profiles or the user signs into them during the prompt below.
const ACCOUNTS = [
  { profile: "Default",   hint: "apollomakesit@gmail.com"  },
  { profile: "Profile 1", hint: "ionutstefan2014@gmail.com" },
  { profile: "Profile 2", hint: "contdeclash3@gmail.com"    },
];

async function extractForAccount({ profile, hint }) {
  const profilePath = path.join(CHROME_USER_DATA, profile);
  if (!fs.existsSync(profilePath)) {
    fs.mkdirSync(profilePath, { recursive: true });
    console.log(`  Created profile dir: ${profilePath}`);
  }

  console.log(`\n── Account: ${hint} (profile: ${profile}) ──`);
  console.log(`  Launching Chrome... (sign in if prompted)`);

  const browser = await chromium.launchPersistentContext(CHROME_USER_DATA, {
    channel: "chrome",
    headless: false,
    args: [
      `--profile-directory=${profile}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-sync",
    ],
    viewport: { width: 1280, height: 800 },
  });

  const page = await browser.newPage();

  try {
    await page.goto("https://gemini.google.com/app", {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });

    // Wait up to 60s for the __Secure-1PSID cookie to appear (user may need to sign in)
    console.log(`  Waiting for Gemini session cookie...`);
    let psid = null;
    const deadline = Date.now() + 60_000;
    while (Date.now() < deadline) {
      const cookies = await browser.cookies("https://gemini.google.com");
      psid = cookies.find((c) => c.name === "__Secure-1PSID");
      if (psid) break;
      await page.waitForTimeout(2000);
    }

    if (!psid) {
      console.log(`  ✗ Timed out — no __Secure-1PSID found. Did you sign in as ${hint}?`);
      await browser.close();
      return null;
    }

    const cookies = await browser.cookies("https://gemini.google.com");
    const psidts = cookies.find((c) => c.name === "__Secure-1PSIDTS");

    const result = {
      profile,
      email: hint,
      cookie: `__Secure-1PSID=${psid.value}${psidts ? `; __Secure-1PSIDTS=${psidts.value}` : ""}`,
      psid: psid.value,
      psidts: psidts?.value ?? null,
    };

    console.log(`  ✓ Cookie extracted for ${hint}`);
    await browser.close();
    return result;

  } catch (err) {
    console.error(`  Error:`, err.message);
    try { await browser.close(); } catch {}
    return null;
  }
}

async function main() {
  console.log("╔══════════════════════════════════════════════════════╗");
  console.log("║   Gemini Web Cookie Extractor                        ║");
  console.log("╚══════════════════════════════════════════════════════╝");

  // Auto-kill any running Chrome processes so we can use the real profile
  console.log("  Closing any running Chrome instances...");
  try {
    execSync("taskkill /F /IM chrome.exe", { stdio: "ignore" });
    console.log("  Chrome closed.");
    await new Promise((r) => setTimeout(r, 2000)); // Let Chrome fully exit
  } catch {
    console.log("  Chrome was not running.");
  }

  const results = [];
  for (const account of ACCOUNTS) {
    const result = await extractForAccount(account);
    if (result) results.push(result);
  }

  if (results.length === 0) {
    console.log("\nNo cookies extracted.");
    process.exit(1);
  }

  const outFile = path.resolve("scripts/ad-hoc/gemini-cookies.json");
  fs.writeFileSync(outFile, JSON.stringify(results, null, 2));

  console.log(`\n╔══════════════════════════════════════════════════════╗`);
  console.log(`║  Extracted ${results.length}/3 cookie(s). Saved to gemini-cookies.json  ║`);
  console.log(`╚══════════════════════════════════════════════════════╝`);
  console.log("\nCookies:");
  for (const r of results) {
    console.log(`\n  ${r.email}:`);
    console.log(`  ${r.cookie.substring(0, 100)}...`);
  }

  console.log("\nNext step: run the seeder to apply these cookies to the database.");
}

main().catch((err) => {
  console.error("Fatal:", err.message);
  process.exit(1);
});
