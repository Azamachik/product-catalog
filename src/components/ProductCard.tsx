import { ArrowUpRight } from "lucide-react"
import { ProductImage } from "@/components/ProductImage"
import { Card, CardContent } from "@/components/ui/card"
import { formatPrice, type Product } from "@/lib/products"

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="h-full gap-0 rounded-none bg-transparent py-0 text-foreground ring-0">
      <ProductImage
        key={product.image}
        src={product.image}
        alt={product.title}
      />
      <CardContent className="flex flex-1 flex-col gap-1 px-0 pt-3">
        <p className="text-xs leading-4 text-muted-foreground">
          {product.category}
        </p>
        <h3 className="text-lg leading-snug font-semibold tracking-tight wrap-break-word">
          {product.title}
        </h3>
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <p className="font-mono text-base font-semibold tabular-nums">
            {formatPrice(product.price)}
          </p>
          <ArrowUpRight
            aria-hidden="true"
            className="size-5 shrink-0 text-primary opacity-0 transition-opacity group-hover/card:opacity-100 motion-reduce:transition-none"
          />
        </div>
      </CardContent>
    </Card>
  )
}
