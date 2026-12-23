import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/ProductCard"
import { ProductDetails } from "@/components/ProductDetails"
import { useProductDetails } from "@/hooks/useProductDetails"
import { PRODUCT_PAGE_SIZE, type Product } from "@/lib/products"

interface ProductGridProps {
  products: Product[]
  visibleCount: number
  onVisibleCountChange: (count: number) => void
  onPurchase: (product: Product) => void
}

export function ProductGrid({
  products,
  visibleCount,
  onVisibleCountChange,
  onPurchase,
}: ProductGridProps) {
  const moreButton = useRef<HTMLButtonElement>(null)
  const { detail, triggerRef, openProduct, changeOpen } = useProductDetails()
  const hasMore = visibleCount < products.length
  const nextCount = Math.min(visibleCount + PRODUCT_PAGE_SIZE, products.length)

  useEffect(() => {
    const button = moreButton.current
    if (!hasMore || !button || typeof IntersectionObserver === "undefined")
      return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          observer.disconnect()
          onVisibleCountChange(nextCount)
        }
      },
      { rootMargin: "0px 0px 120px 0px" },
    )
    observer.observe(button)
    return () => observer.disconnect()
  }, [hasMore, nextCount, onVisibleCountChange])

  return (
    <>
      <ul className="catalog-grid motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200">
        {products.slice(0, visibleCount).map((product, index) => (
          <li key={product.id} className="min-w-0">
            <ProductCard
              product={product}
              priority={index === 0}
              onOpen={openProduct}
            />
          </li>
        ))}
      </ul>
      {detail && (
        <ProductDetails
          key={detail.product.id}
          product={detail.product}
          drawer={detail.drawer}
          open={detail.open}
          triggerRef={triggerRef}
          onOpenChange={changeOpen}
          onPurchase={onPurchase}
        />
      )}
      {products.length > PRODUCT_PAGE_SIZE && (
        <div className="mt-10 flex flex-col items-center gap-3 border-t border-border pt-5">
          <p className="font-mono text-xs text-muted-foreground tabular-nums">
            Показано {Math.min(visibleCount, products.length)} из{" "}
            {products.length}
          </p>
          {hasMore && (
            <Button
              ref={moreButton}
              variant="outline"
              className="h-10 rounded-none px-6"
              onClick={() => onVisibleCountChange(nextCount)}
            >
              Показать ещё
            </Button>
          )}
        </div>
      )}
    </>
  )
}
