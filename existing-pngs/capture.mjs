import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const output = new URL("../artifacts/png/", import.meta.url);
await mkdir(output, { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 640, height: 440 } });
  await page.goto(new URL("../fixtures/plan.html", import.meta.url).href);
  await page.getByRole("article", { name: "Team plan" }).screenshot({
    path: fileURLToPath(new URL("team-plan.png", output)),
  });
} finally {
  await browser.close();
}
