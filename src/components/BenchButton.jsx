import { Link } from 'react-router-dom'

// Sits just left of the ThemeToggle (fixed, top-6 right-6, 48px) and matches its shape.
export default function BenchButton() {
  return (
    <Link
      to="/benchmarks"
      className="round-link fixed top-6 right-[84px] z-50"
      aria-label="Benchmarks"
      title="Benchmarks"
    >
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 5h16v5H4zM4 7.5h16M7 10v4M17 10v4M2 14h20M5 14v5.5M19 14v5.5" />
      </svg>
    </Link>
  )
}
