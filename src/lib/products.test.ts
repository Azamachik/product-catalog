import { describe, expect, it } from "vitest"
import { formatPrice, parseProducts, type Product } from "./products"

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
