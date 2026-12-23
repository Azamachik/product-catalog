import { useEffect, useState } from "react"
import { fetchProducts, type Product } from "@/lib/products"

export type ProductsState =
  | { status: "loading" }
  | { status: "success"; products: Product[] }
  | { status: "error" }

export function useProducts() {
  const [state, setState] = useState<ProductsState>({ status: "loading" })
  const [requestId, setRequestId] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    fetchProducts(controller.signal).then(
      (products) => {
        if (!controller.signal.aborted)
          setState({ status: "success", products })
      },
      () => {
        if (!controller.signal.aborted) setState({ status: "error" })
      },
    )

    return () => controller.abort()
  }, [requestId])

  function retry() {
    setState({ status: "loading" })
    setRequestId((id) => id + 1)
  }

  return { state, retry }
}
