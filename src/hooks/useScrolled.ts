import { useState, useEffect } from 'react'

/**
 * Returns true once the page scrolls past `threshold` pixels.
 * Used by Navbar to switch from transparent → solid background.
 */
export function useScrolled(threshold = 50): boolean {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > threshold)

    // Set initial state in case page loads mid-scroll
    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return scrolled
}