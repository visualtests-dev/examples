import { expect, test } from "@playwright/test";
import { screenshot } from "@visualtests/playwright";

test.beforeEach(async ({ page }) => {
  await page.goto(new URL("../fixtures/plan.html", import.meta.url).href);
});

test("shows the team plan", async ({ page }, testInfo) => {
  const card = page.getByRole("article", { name: "Team plan" });
  await expect(card.getByRole("heading", { name: "Team plan" })).toBeVisible();

  await screenshot(page, "pricing/team-plan", { testInfo, target: card });
});

test("shows the contact link", async ({ page }, testInfo) => {
  const link = page.getByRole("link", { name: "Contact us" });
  await expect(link).toBeVisible();

  await screenshot(page, "pricing/contact-link", { testInfo, target: link });
});
