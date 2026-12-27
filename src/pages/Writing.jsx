import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import BenchLayout from '../components/BenchLayout'
import { writing } from '../data/writing'

function WritingCard({ piece }) {
  const Icon = piece.icon
  return (
    // A full page load, like the station links, so each piece opens at its top.
    <Link
      to={piece.url}
      reloadDocument
      className="flex items-center gap-4 rounded-lg border border-neutral-800 bg-neutral-900/30 p-4 transition-colors hover:border-neutral-500 hover:bg-neutral-900/50"
    >
      <span className="flex size-14 flex-shrink-0 items-center justify-center rounded-lg text-[#131612]" style={{ backgroundColor: piece.color }}>
        <Icon size={28} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-semibold leading-snug">{piece.title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-dark-muted">{piece.description}</span>
        <span className="mt-2 flex flex-wrap items-center gap-2 text-xs text-dark-muted">
          {piece.tags.map(tag => (
            <span key={tag} className="rounded-full border border-dark-muted/40 px-2.5 py-0.5">{tag}</span>
          ))}
          <span>{piece.date}</span>
        </span>
      </span>
      <ChevronRight size={20} className="flex-shrink-0 text-dark-muted" aria-hidden="true" />
    </Link>
  )
}

export default function Writing() {
  return (
    <BenchLayout>
      <main className="mx-auto max-w-2xl px-4 pb-16 pt-28">
        <h1 className="text-3xl font-bold tracking-tight">Writing</h1>
        <p className="mb-8 mt-2 text-dark-muted">
          Short write-ups, essays and position papers, some co-authored with Claude.
        </p>
        <ul className="space-y-4">
          {writing.map(piece => (
            <li key={piece.id}><WritingCard piece={piece} /></li>
          ))}
        </ul>
      </main>
    </BenchLayout>
  )
}
