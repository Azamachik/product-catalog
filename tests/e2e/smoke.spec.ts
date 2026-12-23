import { expect, test } from "@playwright/test"

test("the catalog shell loads", async ({ page }) => {
  await page.goto("/")
  await expect(page).toHaveTitle("Каталог товаров")
  await expect(
    page.getByRole("heading", { name: "Каталог товаров" }),
  ).toBeVisible()
  await expect(
    page.getByRole("searchbox", { name: "Поиск по названию" }),
  ).toBeVisible()
})

for (const [width, columns] of [
  [320, 1],
  [390, 1],
  [480, 1],
  [768, 2],
  [1024, 3],
  [1440, 4],
] as const) {
  test(`catalog layout at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto("/")
    await expect(page.getByRole("status")).toHaveText("Товаров: 18")
    const grid = page.locator(".catalog-grid")
    await expect(grid).toBeVisible()
    expect(
      await grid.evaluate(
        (element) =>
          getComputedStyle(element).gridTemplateColumns.split(" ").length,
      ),
    ).toBe(columns)
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width)
    await expect(grid).toHaveCSS("opacity", "1")
    await expect(grid.locator("img").first()).toHaveCSS("opacity", "1")
    await page.screenshot({
      path: testInfo.outputPath("catalog.png"),
      animations: "disabled",
    })
  })
}
