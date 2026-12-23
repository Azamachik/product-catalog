import { expect, test } from "@playwright/test"

test("opens product details, renders its data, and restores focus after closing", async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/")
  const trigger = page.getByRole("button", {
    name: "Открыть товар: Смарт-часы X100",
  })
  await trigger.click()
  const dialog = page.getByRole("dialog", { name: "Смарт-часы X100" })
  await expect(dialog).toBeVisible()
  await expect(dialog).toHaveAttribute("data-slot", "dialog-content")
  await expect(dialog).toHaveAttribute("aria-modal", "true")
  await expect(
    dialog.getByText("Водонепроницаемые", { exact: false }),
  ).toBeVisible()
  await expect(dialog.getByText("7 490 ₽")).toBeVisible()
  const image = dialog.getByRole("img", { name: "Смарт-часы X100" })
  await expect(image).toHaveAttribute("loading", "eager")
  await expect(image).toHaveJSProperty("naturalWidth", 510)
  await expect(image).toHaveCSS("opacity", "1")
  await expect(dialog.getByRole("button", { name: "Купить" })).toBeDisabled()
  await page.screenshot({
    path: testInfo.outputPath("desktop-details.png"),
    animations: "disabled",
  })

  await dialog.getByRole("button", { name: "Закрыть" }).click()
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
  const next = page.getByRole("button", {
    name: "Открыть товар: Беспроводные наушники AirBeat",
  })
  await next.click()
  const nextDialog = page.getByRole("dialog", {
    name: "Беспроводные наушники AirBeat",
  })
  await expect(nextDialog).toBeVisible()
  await expect(
    nextDialog.getByRole("img", { name: "Беспроводные наушники AirBeat" }),
  ).toHaveAttribute("src", "products/2.webp")
  await page.keyboard.press("Escape")
  await expect(nextDialog).toBeHidden()
  await expect(next).toBeFocused()
})

test("opens by keyboard, traps focus, and dismisses with Escape and outside click", async ({
  page,
}) => {
  await page.goto("/")
  const trigger = page.getByRole("button", {
    name: "Открыть товар: Кофемашина Compacto",
  })
  await trigger.focus()
  await page.keyboard.press("Enter")
  const dialog = page.getByRole("dialog", { name: "Кофемашина Compacto" })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("button", { name: "Закрыть" })).toBeFocused()
  for (const key of ["Tab", "Shift+Tab", "Tab"]) {
    await page.keyboard.press(key)
    await expect
      .poll(() =>
        dialog.evaluate((element) => element.contains(document.activeElement)),
      )
      .toBe(true)
  }
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
  await trigger.click()
  await expect(dialog).toBeVisible()
  await page.mouse.click(10, 10)
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("uses a drawer at tablet width even with a mouse", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 900 })
  await page.goto("/")
  const trigger = page.getByRole("button", {
    name: "Открыть товар: Смарт-часы X100",
  })
  await trigger.click()
  const dialog = page.getByRole("dialog")
  await expect(dialog).toHaveAttribute("data-slot", "drawer-popup")
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("opens a searched product even when its image fails", async ({ page }) => {
  await page.route(/\/products\/13\.webp$/, (route) => route.abort())
  await page.goto("/")
  await page.getByRole("searchbox").fill("AquaBoil")
  const trigger = page.getByRole("button", {
    name: "Открыть товар: Электрочайник AquaBoil",
  })
  await trigger.click()
  const dialog = page.getByRole("dialog", { name: "Электрочайник AquaBoil" })
  await expect(
    dialog.getByRole("img", {
      name: "Электрочайник AquaBoil: изображение недоступно",
    }),
  ).toBeVisible()
  await expect(dialog.getByRole("button", { name: "Купить" })).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
})

test.describe("touch devices", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  })

  test("opens a bottom sheet with image, fixed purchase controls and no horizontal overflow", async ({
    page,
  }, testInfo) => {
    await page.goto("/")
    const trigger = page.getByRole("button", {
      name: "Открыть товар: Смарт-часы X100",
    })
    await trigger.tap()
    const drawer = page.getByRole("dialog", { name: "Смарт-часы X100" })
    await expect(drawer).toHaveAttribute("data-slot", "drawer-popup")
    await expect(
      drawer.getByRole("img", { name: "Смарт-часы X100" }),
    ).toHaveJSProperty("naturalWidth", 510)
    await expect(
      drawer.getByRole("button", { name: "Купить" }),
    ).toBeInViewport()
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(390)
    await page.screenshot({
      path: testInfo.outputPath("mobile-details.png"),
      animations: "disabled",
    })
    await drawer.getByRole("button", { name: "Закрыть" }).tap()
    await expect(drawer).toBeHidden()
  })

  test("dismisses a bottom sheet with a downward touch gesture", async ({
    page,
  }) => {
    await page.goto("/")
    await page
      .getByRole("button", { name: "Открыть товар: Смарт-часы X100" })
      .tap()
    const drawer = page.getByRole("dialog")
    const handle = drawer.locator('[data-slot="drawer-swipe-handle"]')
    await expect(handle).toBeVisible()
    await expect
      .poll(async () => {
        const box = await drawer.boundingBox()
        return box ? Math.abs(box.y + box.height - 844) : 999
      })
      .toBeLessThan(3)
    const box = await handle.boundingBox()
    if (!box) throw new Error("Missing swipe handle")
    const x = box.x + box.width / 2
    const y = box.y + box.height / 2
    const session = await page.context().newCDPSession(page)
    await session.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x, y }],
    })
    for (let distance = 40; distance <= 440; distance += 40) {
      await session.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x, y: Math.min(832, y + distance) }],
      })
      await page.waitForTimeout(20)
    }
    await session.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    })
    await expect(drawer).toBeHidden()
    await session.detach()
  })

  test("keeps price and purchase controls visible on a short mobile screen", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 480 })
    await page.goto("/")
    await page
      .getByRole("button", { name: "Открыть товар: Смарт-часы X100" })
      .tap()
    const drawer = page.getByRole("dialog", { name: "Смарт-часы X100" })
    await expect(drawer.getByRole("button", { name: "Купить" })).toBeInViewport(
      { ratio: 1 },
    )
    await drawer
      .getByText("Водонепроницаемые", { exact: false })
      .scrollIntoViewIfNeeded()
    await expect(
      drawer.getByText("Водонепроницаемые", { exact: false }),
    ).toBeInViewport()
    await expect(drawer.getByRole("button", { name: "Купить" })).toBeInViewport(
      { ratio: 1 },
    )
    await page.touchscreen.tap(10, 5)
    await expect(drawer).toBeHidden()
  })

  test("uses a bottom sheet on a wide touch viewport", async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 900 })
    await page.goto("/")
    await page
      .getByRole("button", { name: "Открыть товар: Смарт-часы X100" })
      .tap()
    await expect(page.getByRole("dialog")).toHaveAttribute(
      "data-slot",
      "drawer-popup",
    )
  })
})
