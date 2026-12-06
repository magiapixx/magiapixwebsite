import { useEffect, useRef } from "react"
import { useTextAnimation } from "./TextAnimationContext"

const REVEAL_SELECTOR =
  "[data-reveal], [data-async-reveal], [data-narrative-reveal], [data-line-reveal]"

function markElementIn(el: Element) {
  if (
    el.hasAttribute("data-reveal") ||
    el.hasAttribute("data-async-reveal") ||
    el.hasAttribute("data-narrative-reveal") ||
    el.hasAttribute("data-line-reveal")
  ) {
    el.setAttribute("data-in", "")
  }
  if (el.hasAttribute("data-reveal-group")) {
    const children = el.querySelectorAll(REVEAL_SELECTOR)
    for (const child of children) {
      child.setAttribute("data-in", "")
    }
  }
}

export default function RevealWatcher({ routeKey }: { routeKey?: string }) {
  const { replayVersion } = useTextAnimation()
  const prevReplayRef = useRef(replayVersion)

  useEffect(() => {
    const allRevealEls = Array.from(document.querySelectorAll(REVEAL_SELECTOR))
    const groupEls = Array.from(document.querySelectorAll("[data-reveal-group]"))
    const standaloneEls = allRevealEls.filter((el) => {
      const parentGroup = el.closest("[data-reveal-group]")
      return !parentGroup || parentGroup === el
    })
    const targets = Array.from(new Set([...groupEls, ...standaloneEls]))
    if (targets.length === 0) return

    const isReplay = prevReplayRef.current !== replayVersion
    prevReplayRef.current = replayVersion

    if (isReplay) {
      for (const el of allRevealEls) {
        if (
          el.hasAttribute("data-async-reveal") ||
          el.hasAttribute("data-narrative-reveal") ||
          el.hasAttribute("data-line-reveal")
        ) {
          el.removeAttribute("data-in")
        }
      }
      for (const group of groupEls) {
        group.removeAttribute("data-in")
      }
    }

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => markElementIn(el))
      return
    }

    const revealed = new WeakSet<Element>()

    const revealInView = () => {
      const vh = window.innerHeight || 900
      for (const el of targets) {
        if (revealed.has(el)) continue
        const rect = el.getBoundingClientRect()
        if (rect.width === 0 && rect.height === 0) continue
        if (rect.top < vh * 0.94 && rect.bottom > 0) {
          revealed.add(el)
          markElementIn(el)
          seen.unobserve(el)
        }
      }
    }

    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const target = entry.target
          if (!revealed.has(target)) {
            revealed.add(target)
            markElementIn(target)
          }
          seen.unobserve(target)
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 },
    )

    let raf1 = 0
    let raf2 = 0

    if (isReplay) {
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          targets.forEach((el) => seen.observe(el))
          revealInView()
        })
      })
    } else {
      targets.forEach((el) => seen.observe(el))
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
