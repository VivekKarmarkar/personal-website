import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import BenchLayout from '../components/BenchLayout'
import { benchmarks } from '../data/benchmarks'

function BenchmarkCard({ bench }) {
  return (
    <Link
      to={bench.url}
      className="flex items-center gap-4 rounded-lg border border-neutral-800 bg-neutral-900/30 p-4 transition-colors hover:border-neutral-500 hover:bg-neutral-900/50"
    >
      <span className="flex size-14 flex-shrink-0 items-center justify-center rounded-lg text-[#131612]" style={{ backgroundColor: bench.color }}>
        <svg viewBox={bench.icon.viewBox} className="w-8" fill="none" stroke="currentColor" strokeWidth="4.1" strokeLinecap="round" aria-hidden="true">
          <path d={bench.icon.path} />
        </svg>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-semibold leading-snug">{bench.title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-dark-muted">{bench.description}</span>
        <span className="mt-2 flex flex-wrap gap-2 text-xs text-dark-muted">
          {[bench.model, bench.capability].map(tag => (
            <span key={tag} className="rounded-full border border-dark-muted/40 px-2.5 py-0.5">{tag}</span>
          ))}
        </span>
      </span>
      <ChevronRight size={20} className="flex-shrink-0 text-dark-muted" aria-hidden="true" />
    </Link>
  )
}

export default function Benchmarks() {
  return (
    <BenchLayout>
      <main className="mx-auto max-w-2xl px-4 pb-16 pt-28">
        <h1 className="text-3xl font-bold tracking-tight">Benchmarks</h1>
        <p className="mb-8 mt-2 text-dark-muted">
          Mini benchmarks I run my own way when a new model comes out, each testing one capability.
        </p>
        <ul className="space-y-4">
          {benchmarks.map(bench => (
            <li key={bench.id}><BenchmarkCard bench={bench} /></li>
          ))}
        </ul>
      </main>
    </BenchLayout>
  )
}
