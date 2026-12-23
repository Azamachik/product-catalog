import { expect, test } from "@playwright/test"

test("shows back to top after one screen, restores keyboard focus, and respects reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  const backToTop = page.getByRole("button", { name: "Вернуться наверх" })
  await expect(page.getByRole("status")).toHaveText("Товаров: 18")
  await expect(backToTop).toHaveCount(0)
  const more = page.getByRole("button", { name: "Показать ещё" })
  await more.scrollIntoViewIfNeeded()
  await expect(page.locator(".catalog-grid > li")).toHaveCount(16)
  await more.scrollIntoViewIfNeeded()
  await expect(page.locator(".catalog-grid > li")).toHaveCount(18)
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  )
  await expect(backToTop).toBeVisible()
  await backToTop.focus()
  await page.keyboard.press("Enter")
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
  await expect(
    page.getByRole("heading", { name: "Каталог товаров" }),
  ).toBeFocused()
  await expect(backToTop).toHaveCount(0)
  await page.keyboard.press("Tab")
  await expect(page.getByRole("searchbox")).toBeFocused()
})

test.describe("mobile navigation", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  })

  test("does not cover a purchase notification and returns to the top by touch", async ({
    page,
  }, testInfo) => {
    await page.goto("/")
    const backToTop = page.getByRole("button", { name: "Вернуться наверх" })
    await expect(page.getByRole("status")).toHaveText("Товаров: 18")
    await expect(backToTop).toHaveCount(0)
    const more = page.getByRole("button", { name: "Показать ещё" })
    await more.scrollIntoViewIfNeeded()
    await expect(page.locator(".catalog-grid > li")).toHaveCount(16)
    await page
      .getByRole("button", { name: "Открыть товар: Смарт-часы X100" })
      .scrollIntoViewIfNeeded()
    const trigger = page.getByRole("button", {
      name: "Открыть товар: Фитнес-браслет PulseBand",
    })
    await trigger.scrollIntoViewIfNeeded()
    await expect(backToTop).toBeInViewport({ ratio: 1 })
    await page.screenshot({
      path: testInfo.outputPath("back-to-top.png"),
      animations: "disabled",
    })
    await trigger.tap()
    const drawer = page.getByRole("dialog", {
      name: "Фитнес-браслет PulseBand",
    })
    await drawer.getByRole("button", { name: "Купить" }).tap()
    await expect(drawer).toBeHidden()
    const toast = page.locator('[data-slot="toast"]')
    await expect(toast).toBeInViewport()
    await expect(backToTop).toHaveCount(0)
    await toast.getByRole("button", { name: "Закрыть уведомление" }).tap()
    await expect(backToTop).toBeVisible()
    await backToTop.tap()
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
    await expect(backToTop).toHaveCount(0)
  })
})
