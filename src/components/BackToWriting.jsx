import { Link } from 'react-router-dom'

// Goes at the top of every piece listed on /writing.
export default function BackToWriting() {
  return (
    <Link to="/writing" className="inline-flex min-h-11 items-center gap-2 text-sm text-dark-muted! no-underline! hover:text-dark-text!">
      <span aria-hidden="true">←</span> Back to Writing
    </Link>
  )
}
