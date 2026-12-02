import { useEffect } from "react"

export default function RevealWatcher({ routeKey }: { routeKey?: string }) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-reveal], [data-async-reveal]"))
    if (els.length === 0) return

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.setAttribute("data-in", ""))
      return
    }

    const revealInView = () => {
      const vh = window.innerHeight || 900
      for (const el of els) {
        if (el.hasAttribute("data-in")) continue
        const rect = el.getBoundingClientRect()
        if (rect.width === 0 && rect.height === 0) continue
        if (rect.top < vh * 0.98) {
          el.setAttribute("data-in", "")
          seen.unobserve(el)
        }
      }
    }

    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute("data-in", "")
          seen.unobserve(entry.target)
        }
      },
      { rootMargin: "0px 0px -2% 0px", threshold: 0.01 },
    )

    els.forEach((el) => seen.observe(el))
    const raf = window.requestAnimationFrame(revealInView)
    window.addEventListener("scroll", revealInView, { passive: true })
    window.addEventListener("resize", revealInView, { passive: true })

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener("scroll", revealInView)
      window.removeEventListener("resize", revealInView)
      seen.disconnect()
    }
  }, [routeKey])

  return null
}
