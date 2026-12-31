import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import BenchIcon from '../components/BenchIcon'
import BenchLayout from '../components/BenchLayout'
import { benchmarks } from '../data/benchmarks'

function Tag({ bench, kind }) {
  // Most have one word per kind. A bench that tests two capabilities has a tag for each.
  return [bench[kind]].flat().map(word => (
    <span key={word} className={`bench-tag bench-tag-${kind} whitespace-nowrap rounded-full border px-2.5 py-0.5`}>{word}</span>
  ))
}

function BenchmarkCard({ bench }) {
  return (
    <Link
      to={bench.url}
      className="flex items-center gap-4 rounded-lg border border-neutral-800 bg-neutral-900/30 p-4 transition-colors hover:border-neutral-500 hover:bg-neutral-900/50"
    >
      <BenchIcon bench={bench} />
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-semibold leading-snug">{bench.title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-dark-muted">{bench.description}</span>
        {/* Phones: model (and platform, if there is one) on its own line, capability and space together below, however long the words are.
            The row may run under the chevron so that it fits. Wider screens: all in one row. */}
        <span className="-mr-9 mt-2 flex flex-col items-start gap-2 text-xs sm:mr-0 sm:flex-row">
          <span className="flex flex-wrap gap-2">
            <Tag bench={bench} kind="model" />
            {bench.platform && <Tag bench={bench} kind="platform" />}
          </span>
          <span className="flex flex-wrap gap-2 max-[349px]:flex-col max-[349px]:items-start">
            <Tag bench={bench} kind="capability" />
            <Tag bench={bench} kind="space" />
          </span>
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
