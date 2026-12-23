import { useRef, useState } from "react"
import type { Product } from "@/lib/products"

export function useProductDetails() {
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [detail, setDetail] = useState<{
    product: Product
    drawer: boolean
    open: boolean
  } | null>(null)

  function openProduct(product: Product, trigger: HTMLButtonElement) {
    triggerRef.current = trigger
    setDetail({
      product,
      drawer: window.matchMedia("(max-width: 768px), (pointer: coarse)")
        .matches,
      open: true,
    })
  }

  function changeOpen(open: boolean) {
    setDetail((current) => current && { ...current, open })
  }

  return { detail, triggerRef, openProduct, changeOpen }
}
