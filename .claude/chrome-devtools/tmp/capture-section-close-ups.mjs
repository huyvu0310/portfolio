/** Close-up screenshots of skills + projects sections, light & dark. */
import puppeteer from "/Users/felius/.claude/skills/chrome-devtools/scripts/node_modules/puppeteer/lib/esm/puppeteer/puppeteer.js";

const OUT = "/Users/felius/work/vu/portfolio/.claude/chrome-devtools/screenshots";
const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 2 });
await page.goto("http://localhost:3789", { waitUntil: "networkidle2" });

await page.evaluate(async () => {
  document.getElementById("skills").scrollIntoView();
  await new Promise((r) => setTimeout(r, 1200));
});
const skills = await page.$("#skills");
await skills.screenshot({ path: `${OUT}/skills-light.png` });

// toggle dark and capture skills + projects
await page.click('button[aria-label="Toggle color theme"]');
await new Promise((r) => setTimeout(r, 800));
await skills.screenshot({ path: `${OUT}/skills-dark.png` });

await page.evaluate(async () => {
  document.getElementById("projects").scrollIntoView();
  await new Promise((r) => setTimeout(r, 1200));
});
const proj = await page.$("#projects");
await proj.screenshot({ path: `${OUT}/projects-dark.png` });

console.log(JSON.stringify({ success: true }));
await browser.close();
