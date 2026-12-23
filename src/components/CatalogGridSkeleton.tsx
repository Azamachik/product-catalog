import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { PRODUCT_PAGE_SIZE } from "@/lib/products"

export function CatalogGridSkeleton() {
  return (
    <div aria-hidden="true" className="catalog-grid">
      {Array.from({ length: PRODUCT_PAGE_SIZE }, (_, index) => (
        <Card
          key={index}
          className="gap-0 rounded-none bg-transparent py-0 ring-0"
        >
          <Skeleton className="aspect-square w-full motion-reduce:animate-none rounded-none" />
          <CardContent className="flex flex-1 flex-col gap-1 px-0 pt-3">
            <Skeleton className="h-4 w-16 motion-reduce:animate-none" />
            <Skeleton className="h-6 w-4/5 motion-reduce:animate-none" />
            <Skeleton className="mt-auto h-6 w-20 motion-reduce:animate-none" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
