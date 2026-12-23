import type { Ref } from "react"
import { Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface CatalogSearchProps {
  query: string
  disabled: boolean
  inputRef: Ref<HTMLInputElement>
  onChange: (value: string) => void
  onClear: () => void
}

export function CatalogSearch({
  query,
  disabled,
  inputRef,
  onChange,
  onClear,
}: CatalogSearchProps) {
  return (
    <div className="relative w-full lg:max-w-[380px]">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        type="search"
        aria-label="Поиск по названию"
        placeholder="Поиск по названию"
        className="h-12 rounded-md border-input bg-transparent pr-12 pl-12 text-base focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary disabled:bg-muted/40 disabled:opacity-100 [&::-webkit-search-cancel-button]:appearance-none"
        ref={inputRef}
        value={query}
        onChange={(event) => onChange(event.currentTarget.value)}
        disabled={disabled}
      />
      {query && !disabled && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-1/2 right-1 size-10 -translate-y-1/2 rounded-sm text-muted-foreground"
          aria-label="Очистить поиск"
          onClick={onClear}
        >
          <X aria-hidden="true" />
        </Button>
      )}
    </div>
  )
}
