import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import './cloud-flow.css'

// A diagram that plays step by step, in the look of CloudFlowDiagram. It is plain data:
// nodes: { id: { x, y, w, h, icon, label, note, step } }, where step is the one a tap opens and note is a small line under the label
// lines: { id: path }
// tips: [[line id, x, y, degrees]], arrowheads on the lines. 0 degrees points right
// notes: [{ x, y, text, anchor }]
// steps: [{ title, text, nodes: [ids], lines: [ids], back: [ids drawn in green] }]
//
// Loop is the same picture without steps: everything moves at once, and there is nothing to tap. back: [ids with a green dot],
// seconds: { line id: how long its dot takes }. children are drawn on top.
// An icon is an emoji, or an SVG element drawn around 0,0

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Node({ node, active, onSelect }) {
  const { x, y, w, h = 64, icon, label, note } = node
  const onKeyDown = e => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    onSelect()
  }
  const tap = onSelect && { role: 'button', tabIndex: 0, 'aria-label': label, 'aria-pressed': active, onClick: onSelect, onKeyDown }
  return (
    <g {...tap} className={`cf-node${active ? ' cf-on' : ''}${tap ? '' : ' cf-still'}`}>
      <rect x={x} y={y} width={w} height={h} rx="12" />
      {typeof icon === 'string'
        ? <text x={x + w / 2} y={y + 28} fontSize="20">{icon}</text>
        : <g transform={`translate(${x + w / 2} ${y + 21})`}>{icon}</g>}
      <text x={x + w / 2} y={y + 50} className="cf-label">{label}</text>
      {note && <text x={x + w / 2} y={y + 70} className="cf-check">{note}</text>}
    </g>
  )
}

function Dot({ path, seconds = 1.8, green }) {
  if (reducedMotion) return null
  return (
    <circle r="4.5" className={green ? 'cf-dot cf-back' : 'cf-dot'}>
      <animateMotion dur={`${seconds}s`} repeatCount="indefinite" path={path} />
    </circle>
  )
}

export function Loop({ label, height, nodes, lines, tips, notes, back = [], seconds = {}, children }) {
  return (
    <figure className="cf cf-loop" role="img" aria-label={label}>
      <svg viewBox={`0 0 360 ${height}`} className="cf-canvas" aria-hidden="true">
        {Object.entries(lines).map(([id, path]) => <path key={id} d={path} className="cf-line" />)}
        <Tips tips={tips} />
        <Notes notes={notes} />
        {Object.entries(lines).map(([id, path]) => <Dot key={id} path={path} seconds={seconds[id]} green={back.includes(id)} />)}
        {Object.entries(nodes).map(([id, node]) => <Node key={id} node={node} />)}
        {children}
      </svg>
    </figure>
  )
}

const Tips = ({ tips, tone = () => '' }) => tips.map(([id, x, y, degrees]) => (
  <path key={id + x + y} d="M7 0L-5 -6.5V6.5Z" transform={`translate(${x} ${y}) rotate(${degrees})`} className={`cf-tip${tone(id)}`} />
))

const Notes = ({ notes }) => notes.map(note => (
  <text key={note.text} x={note.x} y={note.y} className="cf-note" style={{ textAnchor: note.anchor }}>{note.text}</text>
))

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
        <Tips tips={tips} tone={id => (shown.includes(id) ? ` cf-on${tone(id)}` : '')} />
        <Notes notes={notes} />
        {shown.map(id => <Dot key={step + id} path={lines[id]} green={current.back?.includes(id)} />)}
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
