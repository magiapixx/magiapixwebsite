import { useEffect, useRef } from "react"
import { useTextAnimation } from "./TextAnimationContext"

export default function RevealWatcher({ routeKey }: { routeKey?: string }) {
  const { replayVersion } = useTextAnimation()
  const prevReplayRef = useRef(replayVersion)

  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll("[data-reveal], [data-async-reveal], [data-narrative-reveal], [data-line-reveal]"),
    )
    if (els.length === 0) return

    const isReplay = prevReplayRef.current !== replayVersion
    prevReplayRef.current = replayVersion

    if (isReplay) {
      for (const el of els) {
        if (
          el.hasAttribute("data-async-reveal") ||
          el.hasAttribute("data-narrative-reveal") ||
          el.hasAttribute("data-line-reveal")
        ) {
          el.removeAttribute("data-in")
        }
      }
    }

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

    let raf1 = 0
    let raf2 = 0

    if (isReplay) {
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          els.forEach((el) => seen.observe(el))
          revealInView()
        })
      })
    } else {
      els.forEach((el) => seen.observe(el))
      raf1 = window.requestAnimationFrame(revealInView)
    }

    window.addEventListener("scroll", revealInView, { passive: true })
    window.addEventListener("resize", revealInView, { passive: true })

    return () => {
      window.cancelAnimationFrame(raf1)
      window.cancelAnimationFrame(raf2)
      window.removeEventListener("scroll", revealInView)
      window.removeEventListener("resize", revealInView)
      seen.disconnect()
    }
  }, [routeKey, replayVersion])

  return null
}
