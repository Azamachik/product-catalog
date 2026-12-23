import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function CatalogGridSkeleton() {
  return (
    <div aria-hidden="true" className="catalog-grid">
      {Array.from({ length: 8 }, (_, index) => (
        <Card
          key={index}
          className="gap-0 rounded-none border border-border py-0 ring-0"
        >
          <Skeleton className="aspect-[5/3] w-full motion-reduce:animate-none rounded-none" />
          <CardContent className="grid min-h-24 content-center gap-2 p-3">
            <Skeleton className="h-2.5 w-16 motion-reduce:animate-none" />
            <Skeleton className="h-4 w-4/5 motion-reduce:animate-none" />
            <Skeleton className="mt-1 h-5 w-20 motion-reduce:animate-none" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
