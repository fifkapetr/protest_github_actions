import { test, expect } from "@playwright/test";

test.describe("E-Shop Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://tredgate.com/eshop/");
    await page.locator("//h4/a[contains(@href, 'product_id=40')]").click();
    await expect(
      page.locator("#content h1"),
      "Product Title Have Text"
    ).toHaveText("iPhone");
  });

  test("Add product to cart", async ({ page }) => {
    await page.locator("#button-cart").click();
    await expect(
      page.locator(".alert-success"),
      "Success Message Have Text"
    ).toHaveText("Success: You have added iPhone to your shopping cart!×");
  });

  test("Assert Price and Quantity", async ({ page }) => {
    await expect(
      page.locator("#content .col-sm-4 h2"),
      "Product Price is Correct"
    ).toHaveText("$101.00");
    await expect(
      page.locator("#content #input-quantity"),
      "Product Default Quantity is Correct"
    ).toHaveValue("1");
  });
});
