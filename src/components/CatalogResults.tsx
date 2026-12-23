import { AlertCircle, Search } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty"
import { CatalogGridSkeleton } from "@/components/CatalogGridSkeleton"
import { ProductGrid } from "@/components/ProductGrid"
import { filterProducts, type Product } from "@/lib/products"
import type { ProductsState } from "@/hooks/useProducts"

interface CatalogResultsProps {
  state: ProductsState
  query: string
  visibleCount: number
  onVisibleCountChange: (count: number) => void
  onRetry: () => void
  onPurchase: (product: Product) => void
  onClear: () => void
}

export function CatalogResults({
  state,
  query,
  visibleCount,
  onVisibleCountChange,
  onRetry,
  onPurchase,
  onClear,
}: CatalogResultsProps) {
  const products =
    state.status === "success" ? filterProducts(state.products, query) : []
  const isSearching = query.trim().length > 0

  return (
    <section aria-labelledby="catalog-heading" className="mt-7 lg:mt-9">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="catalog-heading" className="text-sm font-semibold">
          {isSearching ? "Результаты поиска" : "Все товары"}
        </h2>
        <p
          role="status"
          className="font-mono text-sm text-muted-foreground tabular-nums"
        >
          {state.status === "loading"
            ? "Загрузка товаров…"
            : state.status === "success"
              ? isSearching
                ? `Найдено: ${products.length}`
                : `Товаров: ${products.length}`
              : "Не загружено"}
        </p>
      </div>

      {state.status === "loading" && <CatalogGridSkeleton />}
      {state.status === "error" && (
        <Alert
          variant="destructive"
          className="flex flex-col items-center gap-3 rounded-none p-10 text-center"
        >
          <AlertCircle aria-hidden="true" className="size-7" />
          <AlertTitle className="text-lg font-semibold">
            Не удалось загрузить товары
          </AlertTitle>
          <AlertDescription className="text-muted-foreground">
            Проверьте соединение и повторите попытку.
          </AlertDescription>
          <Button
            onClick={onRetry}
            className="mt-1 h-11 px-6 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Повторить
          </Button>
        </Alert>
      )}
      {state.status === "success" &&
        (products.length === 0 ? (
          <Empty className="min-h-72 rounded-none border-none py-14">
            <EmptyHeader>
              <Search
                aria-hidden="true"
                className="size-8 text-muted-foreground stroke-[1.5]"
              />
              <EmptyTitle className="text-xl font-semibold">
                {isSearching ? "Ничего не найдено" : "Нет товаров"}
              </EmptyTitle>
              {isSearching && (
                <EmptyDescription>
                  Попробуйте другое название или очистите поиск.
                </EmptyDescription>
              )}
            </EmptyHeader>
            {isSearching && (
              <Button
                variant="outline"
                className="h-10 rounded-none px-5"
                onClick={onClear}
              >
                Сбросить поиск
              </Button>
            )}
          </Empty>
        ) : (
          <ProductGrid
            products={products}
            visibleCount={visibleCount}
            onVisibleCountChange={onVisibleCountChange}
            onPurchase={onPurchase}
          />
        ))}
    </section>
  )
}
