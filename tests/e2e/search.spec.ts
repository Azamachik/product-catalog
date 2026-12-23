import { expect, test } from "@playwright/test"

test("searches all product titles instantly, clears queries, and makes no additional fetches", async ({
  page,
}) => {
  let requests = 0
  page.on("request", (request) => {
    if (request.url().endsWith("/products.json")) requests += 1
  })
  await page.goto("/")
  const search = page.getByRole("searchbox", { name: "Поиск по названию" })
  const cards = page.locator(".catalog-grid > li")
  await expect(search).toBeEnabled()
  await expect(cards).toHaveCount(8)

  await search.fill("  ЛАМПА  ")
  await expect(page.getByRole("status")).toHaveText("Найдено: 2")
  await expect(cards).toHaveCount(2)
  await expect(page.getByText("Настольная лампа DeskLight")).toBeVisible()

  await search.fill("Гаджеты")
  await expect(page.getByRole("status")).toHaveText("Найдено: 0")
  await expect(page.getByText("Ничего не найдено")).toBeVisible()
  await page.getByRole("button", { name: "Сбросить поиск" }).click()
  await expect(search).toHaveValue("")
  await expect(search).toBeFocused()
  await expect(cards).toHaveCount(8)

  await search.fill("  ")
  await expect(page.getByRole("status")).toHaveText("Товаров: 18")
  await search.fill("AquaBoil")
  await expect(cards).toHaveCount(1)
  await expect(page.getByText("Электрочайник AquaBoil")).toBeVisible()
  await page.getByRole("button", { name: "Очистить поиск" }).click()
  await expect(search).toBeFocused()
  await expect(cards).toHaveCount(8)
  expect(requests).toBe(1)
})

test("loads successive batches when scrolling and resets on query changes", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/")
  const cards = page.locator(".catalog-grid > li")
  const more = page.getByRole("button", { name: "Показать ещё" })
  await expect(cards).toHaveCount(8)
  await more.scrollIntoViewIfNeeded()
  await expect(cards).toHaveCount(16)
  await more.scrollIntoViewIfNeeded()
  await expect(cards).toHaveCount(18)
  await expect(more).toHaveCount(0)
  await expect(page.getByText("Показано 18 из 18")).toBeVisible()
  const names = await cards.getByRole("heading").allTextContents()
  expect(new Set(names).size).toBe(18)

  await page.getByRole("searchbox").fill("лампа")
  await expect(cards).toHaveCount(2)
  await page.getByRole("button", { name: "Очистить поиск" }).click()
  await expect(cards).toHaveCount(8)
  await expect(page.getByText("Показано 8 из 18")).toBeVisible()
})

test("offers manual loading when IntersectionObserver is unavailable", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "IntersectionObserver", { value: undefined })
  })
  await page.goto("/")
  const cards = page.locator(".catalog-grid > li")
  const more = page.getByRole("button", { name: "Показать ещё" })
  await expect(cards).toHaveCount(8)
  await more.click()
  await expect(cards).toHaveCount(16)
  await more.click()
  await expect(cards).toHaveCount(18)
  await expect(more).toHaveCount(0)
})
