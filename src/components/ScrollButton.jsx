import { Link } from 'react-router-dom'
import { ScrollText } from 'lucide-react'

// Sits just left of the BenchButton (fixed, top-6 right-[84px], 48px) and matches its shape.
export default function ScrollButton() {
  return (
    <Link
      to="/writing"
      className="round-link fixed top-6 right-[144px] z-50"
      aria-label="Writing"
      title="Writing"
    >
      <ScrollText size={23} strokeWidth={1.8} aria-hidden="true" />
    </Link>
  )
}
