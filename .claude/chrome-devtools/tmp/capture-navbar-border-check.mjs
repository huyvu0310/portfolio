/** Verify navbar border: transparent at top, visible after scroll. */
import puppeteer from "/Users/felius/.claude/skills/chrome-devtools/scripts/node_modules/puppeteer/lib/esm/puppeteer/puppeteer.js";

const OUT = "/Users/felius/work/vu/portfolio/.claude/chrome-devtools/screenshots";
const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 400, deviceScaleFactor: 2 });
await page.goto("http://localhost:3789", { waitUntil: "networkidle2" });
await new Promise((r) => setTimeout(r, 600));

const colorAtTop = await page.evaluate(
  () => getComputedStyle(document.querySelector("header")).borderBottomColor
);
await page.screenshot({ path: `${OUT}/navbar-top.png` });

await page.evaluate(() => window.scrollTo(0, 600));
await new Promise((r) => setTimeout(r, 500));
const colorScrolled = await page.evaluate(
  () => getComputedStyle(document.querySelector("header")).borderBottomColor
);
await page.screenshot({ path: `${OUT}/navbar-scrolled.png` });

console.log(JSON.stringify({ colorAtTop, colorScrolled }));
await browser.close();
