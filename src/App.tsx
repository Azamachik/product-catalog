import { AlertCircle, Search } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useProducts } from "@/hooks/useProducts"
import { formatPrice } from "@/lib/products"
import { CatalogGridSkeleton } from "@/components/CatalogGridSkeleton"
import { Input } from "@/components/ui/input"

export default function App() {
  const { state, retry } = useProducts()

  return (
    <div className="min-h-dvh">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-16">
          <div className="flex shrink-0 items-center gap-2">
            <img
              src={`${import.meta.env.BASE_URL}logo.svg`}
              alt=""
              className="size-5 shrink-0"
              width={20}
              height={20}
            />
            <img
              src={`${import.meta.env.BASE_URL}wordmark.svg`}
              alt="catalog."
              width={112}
              height={24}
              className="h-6 w-28"
            />
          </div>
          <span className="text-sm text-muted-foreground">Покупок: 0</span>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 pt-8 pb-12 sm:px-6 lg:px-16 lg:pt-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <h1 className="text-[2.125rem] leading-tight font-bold tracking-tight sm:text-5xl xl:text-[3.375rem]">
            Каталог товаров
          </h1>
          <div className="relative w-full lg:max-w-[380px]">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="search"
              aria-label="Поиск по названию"
              placeholder="Поиск по названию"
              className="h-12 rounded-md bg-card pl-12 text-base"
              disabled
            />
          </div>
        </div>

        <section aria-labelledby="catalog-heading" className="mt-7 lg:mt-9">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="catalog-heading" className="text-sm font-semibold">
              Все товары
            </h2>
            <p
              role="status"
              className="font-mono text-sm text-muted-foreground tabular-nums"
            >
              {state.status === "loading"
                ? "Загрузка товаров…"
                : state.status === "success"
                  ? `Товаров: ${state.products.length}`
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
              <Button onClick={retry} className="mt-1 h-11 px-6">
                Повторить
              </Button>
            </Alert>
          )}
          {state.status === "success" &&
            (state.products.length === 0 ? (
              <p className="border border-border p-8 text-center text-muted-foreground">
                Нет товаров
              </p>
            ) : (
              <ul className="catalog-grid">
                {state.products.map((product) => (
                  <li key={product.id}>
                    <Card className="h-full gap-0 rounded-none border border-border py-0 ring-0">
                      <CardContent className="grid min-h-24 content-center gap-1 p-3">
                        <p className="text-xs text-muted-foreground">
                          {product.category}
                        </p>
                        <h3 className="font-semibold">{product.title}</h3>
                        <p className="font-mono text-base font-semibold tabular-nums">
                          {formatPrice(product.price)}
                        </p>
                      </CardContent>
                    </Card>
                  </li>
                ))}
              </ul>
            ))}
        </section>
      </main>
    </div>
  )
}
