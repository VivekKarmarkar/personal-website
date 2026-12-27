import BenchIcon from './BenchIcon'
import { benchmarks } from '../data/benchmarks'

// The title of a benchmark page, with the icon from its card.
export default function BenchTitle({ id }) {
  const bench = benchmarks.find(b => b.id === id)
  return (
    <div className="flex items-center gap-3">
      <BenchIcon bench={bench} className="size-11 rounded-lg" iconClassName="w-6" />
      <h1 className="text-3xl font-bold tracking-tight">{bench.title}</h1>
    </div>
  )
}
