import { expect, test } from "@playwright/test"

test("the scaffold loads", async ({ page }) => {
  await page.goto("/")
  await expect(page).toHaveTitle("Каталог товаров")
  await expect(page.locator("#root")).toBeAttached()
})
