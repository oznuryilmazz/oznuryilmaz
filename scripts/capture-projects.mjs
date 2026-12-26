#!/usr/bin/env node
/**
 * Captures screenshots and a short scroll video of each project in
 * src/data/projects.json, saves them to public/images/projects/, and
 * writes the new paths back into the JSON so the site picks them up.
 *
 *   npm run capture                      all projects
 *   npm run capture -- nexus             only projects whose slug contains "nexus"
 *   npm run capture -- --no-video        screenshots only
 *   npm run capture -- --login ai-music  open a browser window to sign in once;
 *                                        the session is saved in .auth/ and reused
 */
import { chromium } from "playwright-core";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, renameSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import readline from "node:readline/promises";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dataPath = join(root, "src/data/projects.json");
const outDir = join(root, "public/images/projects");
const authDir = join(root, ".auth");
const tmpDir = join(root, ".auth/tmp-video");

const args = process.argv.slice(2);
const login = args.includes("--login");
const withVideo = !args.includes("--no-video");
const filters = args.filter((a) => !a.startsWith("--"));

const CHROME_PATHS = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
].filter(Boolean);
const executablePath = CHROME_PATHS.find((p) => existsSync(p));
if (!executablePath) {
  console.error("Chrome not found. Install Google Chrome or set CHROME_PATH to its executable.");
  process.exit(1);
}

const hasFfmpeg = spawnSync("ffmpeg", ["-version"], { stdio: "ignore" }).status === 0;
const projects = JSON.parse(readFileSync(dataPath, "utf8"));
// Projects without a public address keep the pictures they have.
const selected = projects.filter((p) => p.demo).filter((p) => !filters.length || filters.some((f) => p.slug.includes(f)));
if (!selected.length) {
  console.error(`No project matches "${filters.join(", ")}". Slugs: ${projects.map((p) => p.slug).join(", ")}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
mkdirSync(authDir, { recursive: true });

const authFile = (url) => join(authDir, `${new URL(url).hostname}.json`);
const storageFor = (url) => (existsSync(authFile(url)) ? authFile(url) : undefined);

/** Waits for the page to settle, scrolls once to trigger lazy content, returns to top. */
async function settle(page) {
  await page.waitForLoadState("networkidle", { timeout: 20000 }).catch(() => {});
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1500);
}

async function screenshot(browser, project, kind) {
  const mobile = kind === "mobile";
  const context = await browser.newContext({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    deviceScaleFactor: mobile ? 1.5 : 1.1,
    isMobile: mobile,
    hasTouch: mobile,
    colorScheme: "dark",
    storageState: storageFor(project.demo),
  });
  const page = await context.newPage();
  await page.goto(project.demo, { waitUntil: "domcontentloaded", timeout: 45000 });
  await settle(page);
  const file = `${project.slug}-${kind}-full.jpg`;
  // The whole page, because the cards scroll through it. Very long pages are cut off.
  const { width, height } = await page.evaluate(() => ({ width: window.innerWidth, height: document.documentElement.scrollHeight }));
  const clip = { x: 0, y: 0, width, height: Math.min(height, 8000) };
  await page.screenshot({ path: join(outDir, file), type: "jpeg", quality: 78, fullPage: true, clip });
  await context.close();
  return `/images/projects/${file}`;
}

async function video(browser, project) {
  rmSync(tmpDir, { recursive: true, force: true });
  const size = { width: 1280, height: 800 };
  const context = await browser.newContext({
    viewport: size,
    colorScheme: "dark",
    recordVideo: { dir: tmpDir, size },
    storageState: storageFor(project.demo),
  });
  const started = Date.now();
  const page = await context.newPage();
  await page.goto(project.demo, { waitUntil: "domcontentloaded", timeout: 45000 });
  await settle(page);
  const trimStart = (Date.now() - started) / 1000;
  // Slow, eased scroll through the first few screens.
  await page.evaluate(async () => {
    const target = Math.min(document.body.scrollHeight - window.innerHeight, window.innerHeight * 3);
    const duration = 6000;
    const t0 = performance.now();
    await new Promise((done) => {
      const tick = (now) => {
        const p = Math.min((now - t0) / duration, 1);
        const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        window.scrollTo(0, target * eased);
        p < 1 ? requestAnimationFrame(tick) : done();
      };
      requestAnimationFrame(tick);
    });
  });
  await page.waitForTimeout(800);
  await context.close();

  const webm = readdirSync(tmpDir).find((f) => f.endsWith(".webm"));
  if (!webm) return "";
  const src = join(tmpDir, webm);
  if (hasFfmpeg) {
    const file = `${project.slug}-preview.mp4`;
    execFileSync("ffmpeg", [
      "-y", "-loglevel", "error",
      "-ss", String(Math.max(0, trimStart - 0.3)),
      "-i", src,
      "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "28",
      "-pix_fmt", "yuv420p", "-movflags", "+faststart",
      "-vf", "scale=1280:-2",
      join(outDir, file),
    ]);
    rmSync(tmpDir, { recursive: true, force: true });
    return `/images/projects/${file}`;
  }
  const file = `${project.slug}-preview.webm`;
  renameSync(src, join(outDir, file));
  rmSync(tmpDir, { recursive: true, force: true });
  return `/images/projects/${file}`;
}

async function doLogin(project) {
  const browser = await chromium.launch({ executablePath, headless: false });
  const context = await browser.newContext({ viewport: null, storageState: storageFor(project.demo) });
  const page = await context.newPage();
  await page.goto(project.demo);
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  await rl.question(`\nSign in to ${new URL(project.demo).hostname} in the browser window, then press Enter here. `);
  rl.close();
  await context.storageState({ path: authFile(project.demo) });
  await browser.close();
  console.log(`Saved session to ${authFile(project.demo)}`);
}

if (login) {
  const hosts = new Map(selected.map((p) => [new URL(p.demo).hostname, p]));
  for (const project of hosts.values()) await doLogin(project);
}

const browser = await chromium.launch({ executablePath, headless: true });
let failed = 0;
for (const project of selected) {
  process.stdout.write(`${project.title}: `);
  try {
    project.desktopImage = await screenshot(browser, project, "desktop");
    process.stdout.write("desktop ✓ ");
    project.mobileImage = await screenshot(browser, project, "mobile");
    process.stdout.write("mobile ✓ ");
    if (withVideo) {
      project.preview = await video(browser, project);
      process.stdout.write(project.preview ? "video ✓" : "video ✗");
    }
    process.stdout.write("\n");
  } catch (err) {
    failed++;
    process.stdout.write(`\n  failed: ${err.message.split("\n")[0]}\n`);
  }
}
await browser.close();

writeFileSync(dataPath, JSON.stringify(projects, null, 2) + "\n");
console.log(`\nSaved to public/images/projects/ and updated src/data/projects.json.${failed ? ` ${failed} failed.` : ""}`);
console.log("If a page shows a login screen, run: npm run capture -- --login <slug>");
process.exit(failed ? 1 : 0);
