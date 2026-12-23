import { useRef, useState } from "react"
import { CatalogHeader } from "@/components/CatalogHeader"
import { BackToTop } from "@/components/BackToTop"
import { CatalogSearch } from "@/components/CatalogSearch"
import { CatalogResults } from "@/components/CatalogResults"
import { PRODUCT_PAGE_SIZE, type Product } from "@/lib/products"
import { toast } from "@/components/ui/toast"
import { useProducts } from "@/hooks/useProducts"

export default function App() {
  const { state, retry } = useProducts()
  const [purchaseCount, setPurchaseCount] = useState(0)
  const [query, setQuery] = useState("")
  const [visibleCount, setVisibleCount] = useState(PRODUCT_PAGE_SIZE)
  const searchInput = useRef<HTMLInputElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  function purchase(product: Product) {
    setPurchaseCount((count) => count + 1)
    toast.add({
      id: "demo-purchase",
      title: "Демо-покупка учтена",
      description: product.title,
      type: "success",
    })
  }

  function changeQuery(value: string) {
    setQuery(value)
    setVisibleCount(PRODUCT_PAGE_SIZE)
  }

  function clearSearch() {
    changeQuery("")
    searchInput.current?.focus()
  }

  return (
    <div className="min-h-dvh">
      <CatalogHeader purchaseCount={purchaseCount} />
      <main className="mx-auto max-w-[1440px] px-4 pt-8 pb-12 sm:px-6 lg:px-16 lg:pt-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="text-[2.125rem] leading-tight font-bold tracking-tight sm:text-5xl xl:text-[3.375rem]"
          >
            Каталог товаров
          </h1>
          <CatalogSearch
            query={query}
            disabled={state.status !== "success"}
            inputRef={searchInput}
            onChange={changeQuery}
            onClear={clearSearch}
          />
        </div>
        <CatalogResults
          state={state}
          query={query}
          visibleCount={visibleCount}
          onVisibleCountChange={setVisibleCount}
          onRetry={retry}
          onPurchase={purchase}
          onClear={clearSearch}
        />
      </main>
      <BackToTop headingRef={headingRef} />
    </div>
  )
}
