import { expect, test } from "@playwright/test"

test("counts demo purchases exactly once and confirms them without network writes", async ({
  page,
}, testInfo) => {
  const writeRequests: string[] = []
  page.on("request", (request) => {
    if (!["GET", "HEAD", "OPTIONS"].includes(request.method())) {
      writeRequests.push(request.url())
    }
  })
  await page.goto("/")
  const first = page.getByRole("button", {
    name: "Открыть товар: Смарт-часы X100",
  })
  const header = page.locator("header")
  await expect(header).toContainText("Покупок: 0")
  await first.click()
  const dialog = page.locator('[role="dialog"][aria-modal="true"]')
  await dialog.getByRole("button", { name: "Купить" }).click()
  await expect(dialog).toBeHidden()
  await expect(first).toBeFocused()
  await expect(header).toContainText("Покупок: 1")
  const toast = page.locator('[data-slot="toast"]')
  await expect(toast).toContainText("Демо-покупка учтена")
  await expect(toast).toContainText("Смарт-часы X100")
  await expect(toast).toBeInViewport()
  await page.screenshot({
    path: testInfo.outputPath("purchase-confirmation.png"),
    animations: "disabled",
  })

  await first.click()
  await dialog.getByRole("button", { name: "Купить" }).click()
  await expect(dialog).toBeHidden()
  await expect(header).toContainText("Покупок: 2")
  await page.getByRole("searchbox").fill("лампа")
  await page
    .getByRole("button", { name: "Открыть товар: Настольная лампа DeskLight" })
    .click()
  await dialog.getByRole("button", { name: "Купить" }).click()
  await expect(dialog).toBeHidden()
  await expect(header).toContainText("Покупок: 3")
  await expect(toast).toHaveCount(1)
  await expect(toast).toContainText("Настольная лампа DeskLight")
  await expect(page.getByRole("searchbox")).toHaveValue("лампа")
  expect(writeRequests).toEqual([])
  await toast.getByRole("button", { name: "Закрыть уведомление" }).click()
  await expect(toast).toBeHidden()

  await page.reload()
  await expect(header).toContainText("Покупок: 0")
  await expect(toast).toHaveCount(0)
})

test.describe("touch purchase", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  })

  test("buys from the bottom sheet and shows the confirmation on mobile", async ({
    page,
  }, testInfo) => {
    await page.goto("/")
    await page
      .getByRole("button", { name: "Открыть товар: Смарт-часы X100" })
      .tap()
    const drawer = page.locator('[role="dialog"][aria-modal="true"]')
    await expect(drawer).toHaveAttribute("data-slot", "drawer-popup")
    await drawer.getByRole("button", { name: "Купить" }).tap()
    await expect(drawer).toBeHidden()
    await expect(page.locator("header")).toContainText("Покупок: 1")
    const toast = page.locator('[data-slot="toast"]')
    await expect(toast).toContainText("Демо-покупка учтена")
    await expect(toast).toBeInViewport({ ratio: 1 })
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(390)
    await page.screenshot({
      path: testInfo.outputPath("mobile-purchase.png"),
      animations: "disabled",
    })
  })
})
