// A benchmark's icon on its color, from src/data/benchmarks.js. Used on its card and in its page title.
export default function BenchIcon({ bench, className = 'size-14 rounded-lg', iconClassName = 'w-8' }) {
  return (
    <span className={`flex flex-shrink-0 items-center justify-center text-[#131612] ${className}`} style={{ backgroundColor: bench.color }}>
      <svg viewBox={bench.icon.viewBox} className={iconClassName} fill="none" stroke="currentColor" strokeWidth="4.1" strokeLinecap="round" aria-hidden="true">
        <path d={bench.icon.path} />
      </svg>
    </span>
  )
}
