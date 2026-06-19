const puppeteer = require("puppeteer-core");
const path = require("path");

const CHROME_PATH = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const BASE = "http://localhost:3001";
const OUT = path.join(__dirname);

const VIEWPORT = { width: 1280, height: 720 };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const pages = [
  { name: "login",     url: "/login" },
  { name: "register",  url: "/register" },
];

const authPages = [
  { name: "dashboard",   url: "/" },
  { name: "tasks-grid",  url: "/tasks" },
  { name: "tasks-table", url: "/tasks" },
  { name: "add-task",    url: "/add-task" },
  { name: "analytics",   url: "/analytics" },
  { name: "settings",    url: "/settings" },
];

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  // Screenshot public pages (login, register)
  for (const p of pages) {
    const page = await browser.newPage();
    await page.setViewport(VIEWPORT);
    await page.goto(`${BASE}${p.url}`, { waitUntil: "networkidle0", timeout: 30000 });
    await sleep(2500);
    await page.screenshot({ path: path.join(OUT, `${p.name}.png`), fullPage: false });
    console.log(`✅ Captured ${p.name}.png`);
    await page.close();
  }

  // Log in as admin to access protected pages
  const loginPage = await browser.newPage();
  await loginPage.setViewport(VIEWPORT);
  await loginPage.goto(`${BASE}/login`, { waitUntil: "networkidle0", timeout: 30000 });
  await sleep(1500);

  // Fill login form
  await loginPage.type('input[name="email"]', "admin@taskmanager.com", { delay: 40 });
  await loginPage.type('input[name="password"]', "admin123", { delay: 20 });
  await sleep(500);

  // Click sign in button
  const buttons = await loginPage.$$("button");
  for (const btn of buttons) {
    const text = await btn.evaluate((el) => el.textContent);
    if (text && text.includes("Sign In")) {
      await btn.click();
      break;
    }
  }

  await sleep(3000);
  console.log("✅ Logged in as admin");

  // Get cookies before closing
  const cookies = await loginPage.cookies();
  await loginPage.close();

  // Now capture authenticated pages
  for (const p of authPages) {
    const page = await browser.newPage();
    await page.setCookie(...cookies);
    await page.setViewport(VIEWPORT);

    let url = `${BASE}${p.url}`;
    await page.goto(url, { waitUntil: "networkidle0", timeout: 30000 });
    await sleep(2500);

    // If this is the tasks page, click table view button
    if (p.name === "tasks-table") {
      const viewBtns = await page.$$(".vts-btn");
      if (viewBtns.length >= 2) {
        await viewBtns[1].click();
        await sleep(800);
      }
    }

    await page.screenshot({ path: path.join(OUT, `${p.name}.png`), fullPage: false });
    console.log(`✅ Captured ${p.name}.png`);
    await page.close();
  }

  await browser.close();
  console.log("\n🎉 All screenshots captured successfully!");
})();
