import { useLayoutEffect } from 'react'
import { Link } from 'react-router-dom'
import { House } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

// Shell for the card pages (benchmarks, writing): home at top left, theme toggle at top right.
export default function BenchLayout({ children }) {
  // The bench and scroll icons follow the scroll on the main page, so start the new page at its top.
  useLayoutEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="relative min-h-screen bg-dark-bg text-dark-text transition-colors duration-300">
      <Link to="/" className="round-link absolute top-6 left-6 z-40" aria-label="Home" title="Home">
        <House size={21} aria-hidden="true" />
      </Link>
      <ThemeToggle />
      {children}
    </div>
  )
}
