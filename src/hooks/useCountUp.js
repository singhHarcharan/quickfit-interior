import { useEffect, useRef, useState } from 'react'

/**
 * Animates a number from 0 to `end` once the element scrolls into view.
 * Returns { count, ref } — attach ref to the element you want to observe.
 */
export function useCountUp(end, { duration = 2000, start = 0 } = {}) {
  const [count, setCount] = useState(start)
  const ref = useRef(null)
  const hasRun = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || hasRun.current) return
          hasRun.current = true

          if (prefersReduced) {
            setCount(end)
            return
          }

          const startTime = performance.now()
          const tick = (now) => {
            const progress = Math.min((now - startTime) / duration, 1)
            // easeOutExpo for a satisfying deceleration
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
            setCount(Math.round(start + (end - start) * eased))
            if (progress < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        })
      },
      { threshold: 0.4 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [end, duration, start])

  return { count, ref }
}
