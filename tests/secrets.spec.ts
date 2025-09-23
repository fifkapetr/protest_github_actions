import { test, expect } from "@playwright/test";

// Tento test je přeskočený do té doby, než budou v GitHub repozitáři nastavené secrets ESHOP_USERNAME a ESHOP_PASSWORD
// Pro lokální spuštění je potřeba mít nainstalovanou knihovnu dotenv a vytvořený .env soubor s definicí proměnných ESHOP_USERNAME a ESHOP_PASSWORD
// Více informací o použití secrets v Playwright testech: https://playwright.dev/docs/test-secrets
test.skip("Using secrets in Playwright tests", async ({ page }) => {
  const username = process.env.ESHOP_USERNAME;
  const password = process.env.ESHOP_PASSWORD;

  // Ověření, že proměnné prostředí nejsou prázdné (měli bychom mít ověření mimo test, například v helper funkci)
  if (!username || !password) {
    throw new Error("Username or password environment variables are not set");
  }

  await page.goto("https://tredgate.com/eshop/index.php?route=account/login");
  await page.locator("#input-email").fill(username);
  await page.locator("#input-password").fill(password);
  await page.locator("input[value='Login']").click();
  await expect(page.locator("//div[@id='content']//h2[1]")).toHaveText(
    "My Account"
  );
});
