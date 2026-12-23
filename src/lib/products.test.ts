import { describe, expect, it } from "vitest"
import {
  filterProducts,
  formatPrice,
  parseProducts,
  type Product,
} from "./products"

const product: Product = {
  id: 1,
  title: "Тестовый товар",
  price: 7490,
  category: "Гаджеты",
  image: "https://example.com/image.jpg",
  description: "Описание",
}

describe("parseProducts", () => {
  it("accepts valid items and an empty catalog", () => {
    expect(parseProducts([product])).toEqual([product])
    expect(parseProducts([])).toEqual([])
  })

  it.each([
    { name: "null", data: null },
    { name: "object", data: {} },
    { name: "null item", data: [null] },
    { name: "non-numeric price", data: [{ ...product, price: "7490" }] },
    { name: "negative price", data: [{ ...product, price: -1 }] },
    { name: "empty title", data: [{ ...product, title: "" }] },
    {
      name: "missing description",
      data: [{ ...product, description: undefined }],
    },
  ])("rejects $name", ({ data }) => {
    expect(() => parseProducts(data)).toThrow("Invalid product data")
  })

  it("rejects duplicate IDs", () => {
    expect(() => parseProducts([product, product])).toThrow(
      "Duplicate product IDs",
    )
  })
})

it("formats the numeric price as rubles", () => {
  expect(formatPrice(7490).replace(/\s/g, " ")).toBe("7 490 ₽")
})

describe("filterProducts", () => {
  const watch = { ...product, id: 2, title: "Смарт-часы X100" }
  const lamp = { ...product, id: 3, title: "Умная лампа GlowColor" }
  const items = [watch, lamp]

  it("finds partial titles ignoring case and surrounding whitespace", () => {
    expect(filterProducts(items, "  СМАРТ  ")).toEqual([watch])
    expect(filterProducts(items, "GLOW")).toEqual([lamp])
  })

  it("returns all items for empty and whitespace-only queries", () => {
    expect(filterProducts(items, "")).toEqual(items)
    expect(filterProducts(items, "   ")).toEqual(items)
  })

  it("matches titles only, not category or description", () => {
    expect(filterProducts(items, "Гаджеты")).toEqual([])
    expect(filterProducts(items, "Описание")).toEqual([])
  })

  it("returns an empty result without modifying the source list", () => {
    expect(filterProducts(items, "unknown")).toEqual([])
    expect(items).toEqual([watch, lamp])
  })
})
