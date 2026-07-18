import { chromium } from "playwright";

async function testCookie() {
  console.log("Testing Account 2 cookie with Playwright (domcontentloaded)...");
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  
  await context.addCookies([
    {
      name: "__Secure-1PSID",
      value: "g.a000_wiSd6tp2zTu9gu9zSrRTeZl3zZ65ewKdsHj6xApuxcCoR1BqasqPSGc8oqntqmwBGFfNgACgYKAQ8SARESFQHGX2MiQGbPiRgOU8JHDsR2_JZ_qBoVAUF8yKo6TljBBC07ZpjzUABaFHp-0076",
      domain: ".google.com",
      path: "/",
      secure: true,
      httpOnly: true
    },
    {
      name: "__Secure-1PSIDTS",
      value: "sidts-CjcBPWEu2ZQHDxwCAJPwfRuOPUEK5l8tumS2XxNn8xdBxSJGZPIxfIGHgVnKGGzw29_05XLFfFl9EAA",
      domain: ".google.com",
      path: "/",
      secure: true,
      httpOnly: true
    }
  ]);

  const page = await context.newPage();
  console.log("Navigating to Gemini...");
  
  try {
    await page.goto("https://gemini.google.com/app", { waitUntil: "domcontentloaded", timeout: 30000 });
    const url = page.url();
    console.log("Current URL:", url);
    
    if (url.includes("ServiceLogin") || url.includes("signin")) {
      console.log("❌ Authentication failed. Redirected to login page.");
    } else {
      console.log("✅ Authentication successful!");
    }
  } catch (err) {
    console.error("Navigation failed:", err.message);
    console.log("URL at time of failure:", page.url());
  } finally {
    await browser.close();
  }
}

testCookie().catch(console.error);
