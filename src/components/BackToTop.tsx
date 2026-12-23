import { useEffect, useState, type RefObject } from "react"
import { ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToastManager } from "@/components/ui/toast"

export function BackToTop({
  headingRef,
}: {
  headingRef: RefObject<HTMLHeadingElement | null>
}) {
  const [visible, setVisible] = useState(
    () => window.scrollY >= window.innerHeight,
  )
  const { toasts } = useToastManager()

  useEffect(() => {
    function updateVisibility() {
      setVisible(window.scrollY >= window.innerHeight)
    }

    window.addEventListener("scroll", updateVisibility, { passive: true })
    window.addEventListener("resize", updateVisibility)
    return () => {
      window.removeEventListener("scroll", updateVisibility)
      window.removeEventListener("resize", updateVisibility)
    }
  }, [])

  if (!visible || toasts.length > 0) return null

  function scrollToTop() {
    headingRef.current?.focus({ preventScroll: true })
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" })
  }

  return (
    <Button
      variant="outline"
      size="icon-lg"
      aria-label="Вернуться наверх"
      title="Наверх"
      onClick={scrollToTop}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 size-11 rounded-sm border-border bg-background text-foreground hover:border-primary hover:text-primary focus-visible:ring-primary sm:right-6"
    >
      <ArrowUp aria-hidden="true" className="size-5 stroke-[1.5]" />
    </Button>
  )
}
