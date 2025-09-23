import { expect, test } from "@playwright/test";

test.describe(
  "Tagged Describe Tests",
  {
    tag: ["@protest"],
  },
  () => {
    test("First Describe Tagged Test", async ({ page }) => {
      await page.goto("https://tredgate.com/eshop/");
      await expect(
        page.locator('[name="search"]'),
        "Search Input is Visible"
      ).toBeVisible();
    });

    test("Second Describe Tagged Test", async ({ page }) => {
      await page.goto("https://tredgate.com/eshop/");
      await expect(page.locator("#cart"), "Cart is Visible").toBeVisible();
    });
  }
);

test.describe("Tagged one from two Tests", () => {
  test("Not Tagged Test", async ({ page }) => {
    await page.goto("https://tredgate.com/eshop/");
    await expect(
      page.locator("#search button"),
      "Search Button is Visible"
    ).toBeVisible();
  });

  test("Tagged Test", { tag: "@protest" }, async ({ page }) => {
    await page.goto("https://tredgate.com/eshop/");
    await expect(page.locator("#logo img"), "Logo is Visible").toBeVisible();
  });
});
