import { useRef, useState } from "react"
import { CatalogHeader } from "@/components/CatalogHeader"
import { CatalogSearch } from "@/components/CatalogSearch"
import { CatalogResults } from "@/components/CatalogResults"
import { PRODUCT_PAGE_SIZE } from "@/lib/products"
import { useProducts } from "@/hooks/useProducts"

export default function App() {
  const { state, retry } = useProducts()
  const [query, setQuery] = useState("")
  const [visibleCount, setVisibleCount] = useState(PRODUCT_PAGE_SIZE)
  const searchInput = useRef<HTMLInputElement>(null)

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
      <CatalogHeader purchaseCount={0} />
      <main className="mx-auto max-w-[1440px] px-4 pt-8 pb-12 sm:px-6 lg:px-16 lg:pt-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <h1 className="text-[2.125rem] leading-tight font-bold tracking-tight sm:text-5xl xl:text-[3.375rem]">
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
          onClear={clearSearch}
        />
      </main>
    </div>
  )
}
