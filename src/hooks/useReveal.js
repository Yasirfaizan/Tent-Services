import { useEffect, useRef } from 'react'

// Custom hook for scroll-reveal animation using IntersectionObserver
export function useReveal(className = 'reveal', threshold = 0.15) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold }
    )

    // Observe all elements with the className within the container
    const targets = el.querySelectorAll(`.${className}, .reveal-left, .reveal-right`)
    targets.forEach((t) => observer.observe(t))

    return () => observer.disconnect()
  }, [className, threshold])

  return ref
}
