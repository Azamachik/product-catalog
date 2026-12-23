export function CatalogHeader({ purchaseCount }: { purchaseCount: number }) {
  return (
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
        <span className="text-sm text-muted-foreground">
          Покупок: {purchaseCount}
        </span>
      </div>
    </header>
  )
}
