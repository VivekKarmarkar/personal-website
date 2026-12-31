import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import './cloud-flow.css'

// A diagram that plays step by step, in the look of CloudFlowDiagram. It is plain data:
// nodes: { id: { x, y, w, h, icon, label, note, step } }, where step is the one a tap opens and note is a small line under the label
// lines: { id: path }
// tips: [[line id, x, y, degrees]], arrowheads on the lines. 0 degrees points right
// notes: [{ x, y, text, anchor }]
// steps: [{ title, text, nodes: [ids], lines: [ids], back: [ids drawn in green] }]

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Node({ node, active, onSelect }) {
  const { x, y, w, h = 64, icon, label, note } = node
  const onKeyDown = e => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    onSelect()
  }
  return (
    <g role="button" tabIndex={0} aria-label={label} aria-pressed={active}
      className={active ? 'cf-node cf-on' : 'cf-node'} onClick={onSelect} onKeyDown={onKeyDown}>
      <rect x={x} y={y} width={w} height={h} rx="12" />
      <text x={x + w / 2} y={y + 28} fontSize="20">{icon}</text>
      <text x={x + w / 2} y={y + 50} className="cf-label">{label}</text>
      {note && <text x={x + w / 2} y={y + 70} className="cf-check">{note}</text>}
    </g>
  )
}

export default function StepFlow({ label, height, nodes, lines, tips = [], notes = [], steps }) {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const current = steps[step]
  const last = steps.length - 1

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (step === last) setPlaying(false)
      else setStep(step + 1)
    }, 4500)
    return () => clearTimeout(timer)
  }, [playing, step, last])

  const show = next => {
    setPlaying(false)
    setStep(next)
  }

  const togglePlay = () => {
    if (!playing && step === last) setStep(0)
    setPlaying(!playing)
  }

  const shown = current.lines ?? []
  const tone = id => (current.back?.includes(id) ? ' cf-back' : '')

  return (
    <figure className="cf" aria-label={label}>
      <svg viewBox={`0 0 360 ${height}`} className="cf-canvas">
        {Object.entries(lines).map(([id, path]) => (
          <path key={id} d={path} className={shown.includes(id) ? `cf-line cf-on${tone(id)}` : 'cf-line'} />
        ))}
        {tips.map(([id, x, y, degrees]) => (
          <path key={id + x + y} d="M7 0L-5 -6.5V6.5Z" transform={`translate(${x} ${y}) rotate(${degrees})`}
            className={shown.includes(id) ? `cf-tip cf-on${tone(id)}` : 'cf-tip'} />
        ))}
        {notes.map(note => (
          <text key={note.text} x={note.x} y={note.y} className="cf-note" style={{ textAnchor: note.anchor }}>{note.text}</text>
        ))}
        {!reducedMotion && shown.map(id => (
          <circle key={step + id} r="4.5" className={`cf-dot${tone(id)}`}>
            <animateMotion dur="1.8s" repeatCount="indefinite" path={lines[id]} />
          </circle>
        ))}
        {Object.entries(nodes).map(([id, node]) => (
          <Node key={id} node={node} active={current.nodes.includes(id)} onSelect={() => show(node.step)} />
        ))}
      </svg>

      <figcaption className="cf-side">
        <div className="cf-detail" aria-live="polite">
          <p className="cf-count">Step {step + 1} of {steps.length}</p>
          <p className="cf-title">{current.title}</p>
          <p className="cf-text">{current.text}</p>
        </div>
        <div className="cf-controls">
          <button type="button" className="cf-play" onClick={togglePlay}>
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <div className="cf-steps">
            {steps.map((s, i) => (
              <button key={s.title} type="button" aria-label={`Step ${i + 1}: ${s.title}`}
                aria-current={step === i ? 'step' : undefined} onClick={() => show(i)}>
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </figcaption>
    </figure>
  )
}
