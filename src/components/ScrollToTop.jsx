import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Reset scroll to the top whenever the route changes,
// so a new page never opens at the previous page's scroll position.
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // 'instant' overrides the global smooth scrolling so the page doesn't animate up from the bottom
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}
