import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import './steps-chart.css'

// Garmin steps per day, 14 July to 19 August 2026. null = no data that day.
const steps = [
  23371, 27328, 27790, 30396, null, 25113, 42619, 34640, 36502, 43504, 33873, 30955, 53337, 54369, 42465, null, 26648, 50609, // July
  42430, 35813, null, 27110, 32409, 33701, 41340, 22849, 19421, 21879, 31742, 8635, null, 56256, null, null, null, null, null, // August
]
const counted = steps.filter(Boolean)
const total = counted.reduce((sum, n) => sum + n, 0)
const average = Math.round(total / counted.length)

// One blue that gets darker up to 50,000, then a different color.
const levels = [
  { id: 'below', label: 'Below average', from: 0 },
  { id: 'above', label: 'Above average', from: average },
  { id: 'over40', label: 'Above 40,000', from: 40000 },
  { id: 'over50', label: 'Above 50,000', from: 50000 },
]
const levelOf = n => levels.findLast(level => n > level.from).id

const dayName = i => (i < 18 ? `${14 + i} July` : `${i - 17} August`)
const dateTicks = [[0, '14 Jul'], [13, '27 Jul'], [31, '14 Aug']]

function Bars({ width, height, className, selected, onSelect }) {
  const left = 34
  const bottom = height - 24
  const slot = (width - left) / steps.length
  // The bars are too thin for a finger, so the whole chart listens and picks the day under it, also while sliding.
  const pick = e => {
    const box = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - box.left) / box.width) * width
    onSelect(Math.min(steps.length - 1, Math.max(0, Math.floor((x - left) / slot))))
  }
  const y = n => bottom - (n / 60000) * (bottom - 12)
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={`da-bars ${className}`} role="img" onPointerDown={pick} onPointerMove={pick}
      aria-label={`Bar chart: ${total.toLocaleString('en-US')} steps, an average of ${average.toLocaleString('en-US')} on the ${counted.length} days with data, and ${Math.max(...counted).toLocaleString('en-US')} on the biggest day, 14 August`}>
      {[0, 20000, 40000, 60000].map(n => (
        <g key={n}>
          <line x1={left} x2={width} y1={y(n)} y2={y(n)} className="da-grid" />
          <text x={left - 6} y={y(n) + 4} textAnchor="end">{n ? `${n / 1000}k` : 0}</text>
        </g>
      ))}
      {steps.map((n, i) => (
        <g key={i}>
          {selected === i && <rect x={left + i * slot - 1} y="0" width={slot + 2} height={bottom} className="da-day" />}
          {n
            ? <rect x={left + i * slot + 1} y={y(n)} width={slot - 2} height={bottom - y(n)} rx="1.5"
                className={`da-bar da-${levelOf(n)}${selected === i ? ' da-on' : ''}`} />
            : <circle cx={left + (i + 0.5) * slot} cy={bottom - 5} r="1.8" className="da-missing" />}
        </g>
      ))}
      <line x1={left} x2={width} y1={y(average)} y2={y(average)} className="da-average" />
      {dateTicks.map(([i, label]) => (
        <text key={i} x={left + (i + 0.5) * slot} y={height - 5} textAnchor={i ? 'middle' : 'start'} dx={i ? 0 : -slot / 2}>{label}</text>
      ))}
    </svg>
  )
}

export default function StepsChart() {
  const [selected, setSelected] = useState(null)
  const value = selected === null ? null : steps[selected]
  const move = by => setSelected(selected === null ? (by > 0 ? 0 : steps.length - 1) : Math.min(steps.length - 1, Math.max(0, selected + by)))
  const props = { selected, onSelect: setSelected }
  return (
    <figure className="da-chart">
      <figcaption>
        <strong>{total.toLocaleString('en-US')} steps in New York City</strong>
        <span>Steps per day, 14 July to 19 August 2026 (Garmin)</span>
      </figcaption>
      <ul className="da-legend">
        {levels.map(level => <li key={level.id}><span className={`da-${level.id}`} aria-hidden="true" />{level.label}</li>)}
      </ul>
      <div className="da-picker">
        <button type="button" aria-label="Previous day" disabled={selected === 0} onClick={() => move(-1)}><ChevronLeft size={22} aria-hidden="true" /></button>
        <p className="da-readout" aria-live="polite">
          {selected === null
            ? 'Tap or slide across the bars'
            : <>{dayName(selected)}: <strong>{value ? `${value.toLocaleString('en-US')} steps` : 'no data'}</strong></>}
        </p>
        <button type="button" aria-label="Next day" disabled={selected === steps.length - 1} onClick={() => move(1)}><ChevronRight size={22} aria-hidden="true" /></button>
      </div>
      <Bars width={340} height={230} className="sm:hidden" {...props} />
      <Bars width={660} height={300} className="hidden sm:block" {...props} />
      <p className="da-note">{`Dashed line: average of ${average.toLocaleString('en-US')} on days with data. Dots: no data.`}</p>
    </figure>
  )
}
