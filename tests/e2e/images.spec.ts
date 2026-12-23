import { expect, test } from "@playwright/test"

const firstImageUrl = /\/products\/1\.webp$/

test("renders all 18 distinct local product illustrations with accessible alt text", async ({
  page,
}) => {
  await page.goto("/")
  await expect(page.getByRole("status")).toHaveText("Товаров: 18")
  const images = page.locator(".catalog-grid > li img")
  await expect(images).toHaveCount(8)
  for (const count of [16, 18]) {
    await page
      .getByRole("button", { name: "Показать ещё" })
      .scrollIntoViewIfNeeded()
    await expect(images).toHaveCount(count)
  }
  const sources = await images.evaluateAll((elements) =>
    elements.map((element) => (element as HTMLImageElement).src),
  )
  expect(new Set(sources).size).toBe(18)
  expect(
    sources.every(
      (src) =>
        src.startsWith(new URL(page.url()).origin + "/products/") &&
        src.endsWith(".webp"),
    ),
  ).toBe(true)
  const image = page.getByRole("img", { name: "Смарт-часы X100", exact: true })
  await expect(image).toHaveAttribute("src", "products/1.webp")
  await expect(image).toHaveAttribute("loading", "eager")
  await expect(image).toHaveAttribute("fetchpriority", "high")
  await expect(images.nth(1)).toHaveAttribute("loading", "lazy")
  await expect(image).toHaveJSProperty("naturalWidth", 510)
  await expect(image).toHaveCSS("opacity", "1")
})

test("keeps image dimensions stable while the image is loading", async ({
  page,
}) => {
  let release!: () => void
  const gate = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route(firstImageUrl, async (route) => {
    await gate
    await route.continue()
  })
  await page.goto("/")
  const panel = page.locator('[data-slot="product-image"]').first()
  let before
  try {
    await expect(panel.locator('[data-slot="skeleton"]')).toBeVisible()
    before = await panel.boundingBox()
  } finally {
    release()
  }
  await expect(panel.locator("img")).toHaveJSProperty("naturalWidth", 510)
  await expect(panel.locator('[data-slot="skeleton"]')).toHaveCount(0)
  const after = await panel.boundingBox()
  expect(before).not.toBeNull()
  expect(after?.width).toBe(before?.width)
  expect(after?.height).toBe(before?.height)
})

test("replaces a failed image with a stable fallback without hiding the other products", async ({
  page,
}) => {
  await page.route(firstImageUrl, (route) => route.abort())
  await page.goto("/")
  const fallback = page.getByRole("img", {
    name: "Смарт-часы X100: изображение недоступно",
  })
  await expect(fallback).toBeVisible()
  await expect(fallback).toContainText("Нет изображения")
  await expect(page.locator(".catalog-grid > li")).toHaveCount(8)
  await expect(
    page.getByRole("img", { name: "Беспроводные наушники AirBeat" }),
  ).toHaveJSProperty("naturalWidth", 510)
  await expect(page.getByRole("alert")).toHaveCount(0)
})

test("uses a subtle hover zoom and respects reduced motion", async ({
  page,
}) => {
  await page.goto("/")
  const panel = page.locator('[data-slot="product-image"]').first()
  const image = panel.locator("img")
  await expect(image).toHaveJSProperty("naturalWidth", 510)
  await expect(image).toHaveCSS("scale", "none")
  await page
    .getByRole("button", { name: "Открыть товар: Смарт-часы X100" })
    .hover()
  await expect(image).toHaveCSS("scale", "1.025")
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(image).toHaveCSS("scale", "none")
  await expect(image).toHaveCSS("transition-duration", "0s")
})
