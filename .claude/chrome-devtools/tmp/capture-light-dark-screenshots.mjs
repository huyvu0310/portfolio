/** Capture full-page light + dark screenshots of the portfolio in one session. */
import puppeteer from "/Users/felius/.claude/skills/chrome-devtools/scripts/node_modules/puppeteer/lib/esm/puppeteer/puppeteer.js";

const URL = "http://localhost:3789";
const OUT = "/Users/felius/work/vu/portfolio/.claude/chrome-devtools/screenshots";

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto(URL, { waitUntil: "networkidle2" });

// Scroll through the page to trigger whileInView reveals, then return to top
async function revealAll() {
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y <= h; y += 350) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    await new Promise((r) => setTimeout(r, 900));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 600));
  });
}

await revealAll();
await page.screenshot({ path: `${OUT}/light-full.png`, fullPage: true });

// Toggle to dark theme and capture again
await page.click('button[aria-label="Toggle color theme"]');
await new Promise((r) => setTimeout(r, 800));
await revealAll();
await page.screenshot({ path: `${OUT}/dark-full.png`, fullPage: true });

const isDark = await page.evaluate(() =>
  document.documentElement.classList.contains("dark")
);
console.log(JSON.stringify({ success: true, darkApplied: isDark }));
await browser.close();
