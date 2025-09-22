import { expect, test } from "@playwright/test";

test("Visual Tests - Eshop product page", async ({ page }) => {
  await page.goto("https://tredgate.com/eshop/");
  await page.locator("//h4/a[contains(@href, 'product_id=40')]").click();
  await expect(page.locator("#content h1")).toHaveText("iPhone");
  await expect(page).toHaveScreenshot();
});
