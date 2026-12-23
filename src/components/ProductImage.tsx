import { useState } from "react"
import { ImageOff } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

interface ProductImageProps {
  src: string
  alt: string
  loading?: "lazy" | "eager"
}

export function ProductImage({
  src,
  alt,
  loading = "lazy",
}: ProductImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading",
  )

  return (
    <div
      data-slot="product-image"
      className="relative aspect-square overflow-hidden bg-muted"
    >
      {status === "error" ? (
        <div
          role="img"
          aria-label={`${alt}: изображение недоступно`}
          className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground"
        >
          <ImageOff aria-hidden="true" className="size-7 stroke-[1.5]" />
          <span className="text-sm">Нет изображения</span>
        </div>
      ) : (
        <>
          <img
            src={src}
            alt={alt}
            loading={loading}
            fetchPriority={loading === "eager" ? "high" : undefined}
            decoding="async"
            referrerPolicy="no-referrer"
            className={`absolute inset-0 size-full object-cover motion-safe:transition-[opacity,scale] motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover/card:scale-[1.025] ${status === "loading" ? "opacity-0" : ""}`}
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("error")}
          />
          {status === "loading" && (
            <Skeleton
              aria-hidden="true"
              className="absolute inset-0 rounded-none bg-foreground/10 motion-reduce:animate-none"
            />
          )}
        </>
      )}
    </div>
  )
}
