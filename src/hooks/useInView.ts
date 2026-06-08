import { useState, useEffect, useRef } from 'react'

interface UseInViewOptions {
  threshold?: number   // 0–1, how much of element must be visible
  once?: boolean       // only fire once (don't un-trigger when scrolling back up)
  rootMargin?: string  // CSS margin around root, e.g. "0px 0px -100px 0px"
}

/**
 * Returns [ref, isInView].
 * Attach `ref` to any DOM element to detect when it enters the viewport.
 *
 * Usage:
 *   const [ref, inView] = useInView({ threshold: 0.2, once: true })
 *   <div ref={ref} className={inView ? 'animate-fadeInUp' : 'opacity-0'} />
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: UseInViewOptions = {}
): [React.RefObject<T | null>, boolean] {
  const { threshold = 0.15, once = true, rootMargin = '0px' } = options
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.unobserve(el)
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, once, rootMargin])

  return [ref, inView]
}