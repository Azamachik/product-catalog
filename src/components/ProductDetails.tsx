import type { RefObject } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from "@/components/ui/drawer"
import { ProductImage } from "@/components/ProductImage"
import { formatPrice, type Product } from "@/lib/products"

interface ProductDetailsProps {
  product: Product
  drawer: boolean
  open: boolean
  triggerRef: RefObject<HTMLButtonElement | null>
  onOpenChange: (open: boolean) => void
  onPurchase: (product: Product) => void
}

export function ProductDetails({
  product,
  drawer,
  open,
  triggerRef,
  onOpenChange,
  onPurchase,
}: ProductDetailsProps) {
  function buy() {
    onPurchase(product)
    onOpenChange(false)
  }

  const body = (
    <ProductDetailsBody
      product={product}
      drawer={drawer}
      onPurchase={buy}
      purchasingDisabled={!open}
    />
  )

  if (drawer) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange} showSwipeHandle>
        <DrawerContent
          aria-modal="true"
          finalFocus={triggerRef}
          className="max-h-[calc(100dvh-1rem)] w-full rounded-t-lg motion-reduce:transition-none"
        >
          {body}
        </DrawerContent>
      </Drawer>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-modal="true"
        finalFocus={triggerRef}
        showCloseButton={false}
        className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto rounded-none p-0 sm:max-w-[880px] motion-reduce:animate-none"
      >
        {body}
      </DialogContent>
    </Dialog>
  )
}

function ProductDetailsBody({
  product,
  drawer,
  onPurchase,
  purchasingDisabled,
}: {
  product: Product
  drawer: boolean
  onPurchase: () => void
  purchasingDisabled: boolean
}) {
  const Title = drawer ? DrawerTitle : DialogTitle
  const Description = drawer ? DrawerDescription : DialogDescription
  const Close = drawer ? DrawerClose : DialogClose

  return (
    <div
      className={
        drawer
          ? "flex min-h-0 flex-1 flex-col"
          : "relative grid min-h-0 grid-cols-2 grid-rows-[1fr_auto]"
      }
    >
      <div
        className={
          drawer
            ? "flex shrink-0 justify-end px-3"
            : "absolute top-3 right-3 z-10"
        }
      >
        <Close
          render={
            <Button
              variant="ghost"
              size="icon"
              className="size-10 rounded-sm"
              aria-label="Закрыть"
            />
          }
        >
          <X aria-hidden="true" />
        </Close>
      </div>
      <div
        className={
          drawer
            ? "min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4"
            : "contents"
        }
      >
        <div
          className={
            drawer
              ? "mx-auto w-full max-w-[360px]"
              : "col-start-1 row-span-2 self-center"
          }
        >
          <ProductImage
            key={product.image}
            src={product.image}
            alt={product.title}
            loading="eager"
          />
        </div>
        <div
          className={
            drawer
              ? "mx-auto mt-5 flex max-w-xl flex-col gap-3"
              : "col-start-2 row-start-1 flex flex-col gap-4 px-8 pt-14 pb-6"
          }
        >
          <p className="text-xs text-muted-foreground">{product.category}</p>
          <Title className="text-2xl leading-tight font-semibold tracking-tight wrap-break-word">
            {product.title}
          </Title>
          <Description className="text-base leading-relaxed text-muted-foreground text-pretty">
            {product.description}
          </Description>
        </div>
      </div>
      <div
        className={
          drawer
            ? "shrink-0 border-t border-border bg-popover px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
            : "col-start-2 row-start-2 px-8 pt-0 pb-8"
        }
      >
        <div className="mx-auto flex max-w-xl flex-col gap-3">
          <p className="font-mono text-2xl font-semibold tabular-nums">
            {formatPrice(product.price)}
          </p>
          <Button
            className="h-12 w-full rounded-sm text-base font-semibold"
            onClick={onPurchase}
            disabled={purchasingDisabled}
          >
            Купить
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Демо-покупка без списания средств
          </p>
        </div>
      </div>
    </div>
  )
}
