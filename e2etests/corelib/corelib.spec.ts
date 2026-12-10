
import cucumber = require("@cucumber/cucumber");
import { Browser, BrowserContext, Page, chromium } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
const { Before, After, AfterStep, setDefaultTimeout } = cucumber;

setDefaultTimeout(60_000);

let browser: Browser | undefined;
let page: Page | undefined;

Before(async function () {
  browser = await chromium.launch({ headless: false, channel: 'chrome' });
  // Use headless: true for docker execution
  // browser = await chromium.launch({ headless: true, channel: 'chrome' });

  let bCtx: BrowserContext = await browser.newContext();
  page = await bCtx.newPage();
});

After(async function () {
  if (browser) {
    await browser.close();
    browser = undefined;
  }
});

AfterStep(async function ({ result }) {
  if (result.status !== "FAILED" || !page) {
    return;
  }

  const screenshot = await page.screenshot({
    fullPage: true,
    mask: [page.locator("input")],
  });
  const screenshotDirectory = path.resolve("reports", "screenshots");
  await mkdir(screenshotDirectory, { recursive: true });
  await writeFile(path.join(screenshotDirectory, `${randomUUID()}.png`), screenshot);
  await this.attach(screenshot, "image/png");
});

export function getPage(): Page | undefined {
  return page;
}