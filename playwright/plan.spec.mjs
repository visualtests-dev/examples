import { expect, test } from "@playwright/test";
import { screenshot } from "@visualtests/playwright";

test("shows the team plan", async ({ page }, testInfo) => {
  await page.goto(new URL("../fixtures/plan.html", import.meta.url).href);
  const card = page.getByRole("article", { name: "Team plan" });
  await expect(card.getByRole("heading", { name: "Team plan" })).toBeVisible();

  await screenshot(page, "pricing/team-plan", { testInfo, target: card });
});
