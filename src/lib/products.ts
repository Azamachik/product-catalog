export const PRODUCT_PAGE_SIZE = 8

export interface Product {
  id: number
  title: string
  price: number
  category: string
  image: string
  description: string
}

function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) return false

  const product = value as Record<string, unknown>
  return (
    typeof product.id === "number" &&
    Number.isSafeInteger(product.id) &&
    typeof product.title === "string" &&
    product.title.trim().length > 0 &&
    typeof product.price === "number" &&
    Number.isFinite(product.price) &&
    product.price >= 0 &&
    typeof product.category === "string" &&
    typeof product.image === "string" &&
    product.image.trim().length > 0 &&
    typeof product.description === "string"
  )
}

export function parseProducts(data: unknown): Product[] {
  if (!Array.isArray(data) || !data.every(isProduct)) {
    throw new Error("Invalid product data")
  }
  if (new Set(data.map((product) => product.id)).size !== data.length) {
    throw new Error("Duplicate product IDs")
  }
  return data
}

export async function fetchProducts(signal: AbortSignal): Promise<Product[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}products.json`, {
    signal,
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const data: unknown = await response.json()
  return parseProducts(data)
}

const priceFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export const formatPrice = (price: number) => priceFormatter.format(price)

export function filterProducts(products: Product[], query: string): Product[] {
  const search = query.trim().toLowerCase()
  return search
    ? products.filter((product) => product.title.toLowerCase().includes(search))
    : products
}
