import { Search } from "lucide-react"
import { CatalogGridSkeleton } from "@/components/CatalogGridSkeleton"
import { Input } from "@/components/ui/input"

export default function App() {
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
            <p className="text-sm text-muted-foreground">Предпросмотр сетки</p>
          </div>
          <CatalogGridSkeleton />
        </section>
      </main>
    </div>
  )
}
