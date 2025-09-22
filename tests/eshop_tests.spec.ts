import { test } from "@playwright/test";

test.describe("E-Shop Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://tredgate.com/eshop/");
    await page.locator("//h4/a[contains(@href, 'product_id=40')]").click();
  });

  test("E-Shop Test - order product", async ({ page }) => {
    // ;
  });
});
