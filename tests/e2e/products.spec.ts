import { expect, test } from "@playwright/test"

test("loads all 18 products from the supplied JSON", async ({ page }) => {
  const response = page.waitForResponse((response) =>
    response.url().endsWith("/products.json"),
  )
  await page.goto("/")
  expect((await response).ok()).toBe(true)
  await expect(page.getByRole("status")).toHaveText("Товаров: 18")
  await expect(page.getByText("Смарт-часы X100", { exact: true })).toBeVisible()
})

test("shows skeletons while the JSON request is pending", async ({ page }) => {
  let release!: () => void
  const gate = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route("**/products.json", async (route) => {
    await gate
    await route.continue()
  })
  try {
    await page.goto("/")
    await expect(page.getByRole("status")).toHaveText("Загрузка товаров…")
    await expect(
      page.locator(".catalog-grid [data-slot='skeleton']").first(),
    ).toBeVisible()
  } finally {
    release()
  }
  await expect(page.getByRole("status")).toHaveText("Товаров: 18")
})

test("recovers from HTTP failure without reloading the page", async ({
  page,
}) => {
  await page.route("**/products.json", (route) =>
    route.fulfill({ status: 503 }),
  )
  await page.goto("/")
  await expect(page.getByRole("alert")).toContainText(
    "Не удалось загрузить товары",
  )
  await page.keyboard.press("Tab")
  await expect(page.getByRole("button", { name: "Повторить" })).toBeFocused()
  await page.unroute("**/products.json")
  await page.getByRole("button", { name: "Повторить" }).click()
  await expect(page.getByRole("status")).toHaveText("Товаров: 18")
  await expect(page.getByRole("alert")).toHaveCount(0)
})

test("demonstrates an initial failure by URL and retries the real JSON request", async ({
  page,
}) => {
  let requests = 0
  page.on("request", (request) => {
    if (request.url().endsWith("/products.json")) requests += 1
  })

  await page.goto("/?demo=error")
  await expect(page.getByRole("alert")).toContainText(
    "Не удалось загрузить товары",
  )
  expect(requests).toBe(0)
  await page.getByRole("button", { name: "Повторить" }).click()
  await expect(page.getByRole("status")).toHaveText("Товаров: 18")
  await expect(page.getByRole("alert")).toHaveCount(0)
  expect(requests).toBe(1)
  await expect(page).toHaveURL(/\?demo=error$/)
})

test("shows an error when the network request is aborted", async ({ page }) => {
  await page.route("**/products.json", (route) => route.abort())
  await page.goto("/")
  await expect(page.getByRole("alert")).toContainText(
    "Не удалось загрузить товары",
  )
})

test("shows an error when the server returns invalid JSON", async ({
  page,
}) => {
  await page.route("**/products.json", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: '{"broken":',
    }),
  )
  await page.goto("/")
  await expect(page.getByRole("alert")).toContainText(
    "Не удалось загрузить товары",
  )
})

test("shows an error for valid JSON with an invalid shape", async ({
  page,
}) => {
  await page.route("**/products.json", (route) =>
    route.fulfill({
      status: 200,
      json: [{ id: 1, title: "Invalid" }],
    }),
  )
  await page.goto("/")
  await expect(page.getByRole("alert")).toContainText(
    "Не удалось загрузить товары",
  )
})
