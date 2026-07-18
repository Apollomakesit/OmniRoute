/**
 * scripts/ad-hoc/extract-gemini-cookies.mjs
 *
 * Launches Chrome with each user profile directory directly, navigates to
 * gemini.google.com, and extracts __Secure-1PSID + __Secure-1PSIDTS cookies.
 * Writes results to scripts/ad-hoc/gemini-cookies.json.
 */
import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import os from "os";

const CHROME_USER_DATA = path.join(
  os.homedir(),
  "AppData",
  "Local",
  "Google",
  "Chrome",
  "User Data"
);

const PROFILES = ["Default", "Profile 1", "Profile 2", "Profile 3"];

async function extractCookiesForProfile(profileDir) {
  const fullProfilePath = path.join(CHROME_USER_DATA, profileDir);
  if (!fs.existsSync(fullProfilePath)) {
    console.log(`Profile ${profileDir} does not exist, skipping.`);
    return null;
  }

  // Copy the entire User Data dir to a temp location so Playwright doesn't
  // conflict with a running Chrome instance.
  const tmpUserData = path.join(os.tmpdir(), `omni-chrome-extract-${Date.now()}`);
  const tmpProfilePath = path.join(tmpUserData, profileDir);

  console.log(`\nOpening Chrome profile: ${profileDir}...`);
  console.log(`  Copying profile to temp dir: ${tmpProfilePath}`);

  // Only copy the specific profile dir (much faster than copying all user data)
  fs.mkdirSync(tmpProfilePath, { recursive: true });
  copyDirSync(fullProfilePath, tmpProfilePath);

  const browser = await chromium.launchPersistentContext(tmpUserData, {
    channel: "chrome",
    headless: false,
    args: [
      `--profile-directory=${profileDir}`,
      "--no-sandbox",
      "--disable-blink-features=AutomationControlled",
      "--disable-extensions",
    ],
    ignoreDefaultArgs: ["--enable-automation"],
  });

  const page = await browser.newPage();

  try {
    console.log(`  Navigating to gemini.google.com...`);
    await page.goto("https://gemini.google.com/app", {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });

    // Wait for cookies to settle
    await page.waitForTimeout(3000);

    const cookies = await browser.cookies("https://gemini.google.com");
    const psid = cookies.find((c) => c.name === "__Secure-1PSID");
    const psidts = cookies.find((c) => c.name === "__Secure-1PSIDTS");

    if (!psid) {
      console.log(`  No __Secure-1PSID found for profile ${profileDir} — not logged in to Gemini.`);
      await browser.close();
      cleanup(tmpUserData);
      return null;
    }

    const result = {
      profile: profileDir,
      cookie: `__Secure-1PSID=${psid.value}${psidts ? `; __Secure-1PSIDTS=${psidts.value}` : ""}`,
      psid: psid.value,
      psidts: psidts?.value ?? null,
    };

    console.log(`  ✓ Got cookie for profile ${profileDir}: ${psid.value.substring(0, 20)}...`);
    await browser.close();
    cleanup(tmpUserData);
    return result;
  } catch (err) {
    console.error(`  Error on profile ${profileDir}:`, err.message);
    try { await browser.close(); } catch {}
    cleanup(tmpUserData);
    return null;
  }
}

function copyDirSync(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      try {
        fs.copyFileSync(srcPath, destPath);
      } catch {
        // Skip locked files (e.g. Chrome's lock file)
      }
    }
  }
}

function cleanup(dir) {
  try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
}

async function main() {
  console.log("Extracting Gemini session cookies from Chrome profiles...\n");

  const results = [];
  for (const profile of PROFILES) {
    const result = await extractCookiesForProfile(profile);
    if (result) results.push(result);
    if (results.length >= 3) break; // We only need 3
  }

  if (results.length === 0) {
    console.log("\nNo cookies found. Make sure you are logged into gemini.google.com in Chrome.");
    process.exit(1);
  }

  const outFile = path.resolve("scripts/ad-hoc/gemini-cookies.json");
  fs.writeFileSync(outFile, JSON.stringify(results, null, 2));
  console.log(`\nExtracted ${results.length} cookie(s). Saved to: ${outFile}`);

  for (const r of results) {
    console.log(`\nProfile: ${r.profile}`);
    console.log(`Cookie:  ${r.cookie.substring(0, 80)}...`);
  }
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
