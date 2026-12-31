import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import BenchIcon from '../components/BenchIcon'
import BenchLayout from '../components/BenchLayout'
import { benchmarks } from '../data/benchmarks'

// One line of tags of one kind. Models are orange, capabilities blue, and the space (the audience) green.
function Tags({ bench, kind }) {
  return (
    <span className="flex flex-wrap gap-2">
      {[bench[kind]].flat().map(word => (
        <span key={word} className={`bench-tag bench-tag-${kind} whitespace-nowrap rounded-full border px-2.5 py-0.5`}>{word}</span>
      ))}
    </span>
  )
}

function BenchmarkCard({ bench }) {
  return (
    <Link
      to={bench.url}
      className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 rounded-lg border border-neutral-800 bg-neutral-900/30 p-4 transition-colors hover:border-neutral-500 hover:bg-neutral-900/50"
    >
      <span className="sm:row-span-2"><BenchIcon bench={bench} /></span>
      <span>
        <span className="block text-lg font-semibold leading-snug">{bench.title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-dark-muted">{bench.description}</span>
      </span>
      <ChevronRight size={20} className="text-dark-muted sm:row-span-2" aria-hidden="true" />
      {/* Phones: one line per kind, across the whole card, so that two capabilities fit side by side. Wider screens: all in one row. */}
      <span className="col-span-3 mt-3 flex flex-col items-start gap-2 text-xs sm:col-span-1 sm:col-start-2 sm:mt-2 sm:flex-row">
        <Tags bench={bench} kind="model" />
        <Tags bench={bench} kind="capability" />
        <Tags bench={bench} kind="space" />
      </span>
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
