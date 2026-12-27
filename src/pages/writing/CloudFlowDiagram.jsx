import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import './cloud-flow.css'

// The flow of one project: voice note, orchestrator, threads, and the result coming back.
const steps = [
  { nodes: ['phone'], flow: 'ask', title: 'I send a voice note',
    text: 'I talk to my phone. I give a high level instruction and some context. My laptop is shut.' },
  { nodes: ['orchestrator'], title: 'The orchestrator picks it up',
    text: 'This is Claude Code running in the cloud, which is another computer that’s not my laptop. It works out what needs doing.' },
  { nodes: ['threads'], flow: 'brief', title: 'It sends off threads',
    text: 'Each thread is its own session with its own piece of the work. Tap a thread to see what it did.' },
  { nodes: ['threads', 'orchestrator'], flow: 'report', title: 'The threads report back',
    text: 'Each one does its work, checks it, and tells the orchestrator how it went.' },
  { nodes: ['orchestrator', 'phone'], flow: 'result', title: 'I get the result',
    text: 'The orchestrator tells me it’s done, with a link I can open on my phone.' },
]

const threads = [
  { id: 'audiobench', icon: '🎧', label: 'AudioBench',
    text: 'Read the three repositories, then built the bench icon, the cards page and the AudioBench page, and put them live.' },
  { id: 'skill', icon: '🛠️', label: 'New skill',
    text: 'Wrote the add-benchmark skill, with AudioBench as its example, and pushed it to Claude Code OS.' },
  { id: 'writing', icon: '📜', label: 'Writing',
    text: 'Built the page of cards behind the scroll icon, moved my older write-ups onto it, and retired the W line.' },
  { id: 'essay', icon: '✍️', label: 'This essay',
    text: 'Turned my voice note into this essay and drew this diagram, at the same time as the Writing thread.' },
]

const threadX = i => 14 + i * 84
const askPath = 'M75 78C75 125 145 120 145 170'
const resultPath = 'M205 170C205 120 125 125 125 78'
const threadPath = i => `M180 236C180 285 ${threadX(i) + 40} 270 ${threadX(i) + 40} 318`

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Dot({ path, back, delay = 0 }) {
  if (reducedMotion) return null
  return (
    <circle r="4.5" className={back ? 'cf-dot cf-back' : 'cf-dot'}>
      <animateMotion dur="1.6s" begin={`-${delay}s`} repeatCount="indefinite" path={path}
        calcMode="linear" keyTimes="0;1" keyPoints={back === 'reverse' ? '1;0' : '0;1'} />
    </circle>
  )
}

function Node({ x, y, w, icon, label, name, active, onSelect }) {
  const onKeyDown = e => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    onSelect()
  }
  return (
    <g role="button" tabIndex={0} aria-label={name || label} aria-pressed={active}
      className={active ? 'cf-node cf-on' : 'cf-node'} onClick={onSelect} onKeyDown={onKeyDown}>
      <rect x={x} y={y} width={w} height="64" rx="12" />
      <text x={x + w / 2} y={y + 28} fontSize="20">{icon}</text>
      <text x={x + w / 2} y={y + 50} className="cf-label">{label}</text>
    </g>
  )
}

export default function CloudFlowDiagram() {
  const [step, setStep] = useState(0)
  const [thread, setThread] = useState(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (step === steps.length - 1) setPlaying(false)
      else setStep(step + 1)
    }, 4500)
    return () => clearTimeout(timer)
  }, [playing, step])

  const show = (nextStep, nextThread = null) => {
    setPlaying(false)
    setStep(nextStep)
    setThread(nextThread)
  }

  const togglePlay = () => {
    if (!playing && step === steps.length - 1) setStep(0)
    setThread(null)
    setPlaying(!playing)
  }

  const current = steps[step]
  const picked = threads.find(t => t.id === thread)
  const lit = node => !picked && current.nodes.includes(node)
  const flow = picked ? null : current.flow

  return (
    <figure className="cf" aria-label="Interactive diagram: a voice note goes to an orchestrator in the cloud, which runs several threads and sends back the result">
      <svg viewBox="0 0 360 432" className="cf-canvas">
        <rect x="8" y="136" width="344" height="288" rx="18" className="cf-cloud" />
        <text x="180" y="408" className="cf-note">☁️ The cloud, not my laptop</text>

        <path d={askPath} className={flow === 'ask' ? 'cf-line cf-on' : 'cf-line'} />
        <path d={resultPath} className={flow === 'result' ? 'cf-line cf-on cf-back' : 'cf-line'} />
        {threads.map((t, i) => (
          <path key={t.id} d={threadPath(i)}
            className={`cf-line${flow === 'brief' || thread === t.id ? ' cf-on' : ''}${flow === 'report' ? ' cf-on cf-back' : ''}`} />
        ))}
        <text x="70" y="116" className="cf-note" style={{ textAnchor: 'end' }}>voice note</text>
        <text x="182" y="116" className="cf-note" style={{ textAnchor: 'start' }}>result</text>

        {flow === 'ask' && <Dot path={askPath} />}
        {flow === 'result' && <Dot path={resultPath} back="forward" />}
        {(flow === 'brief' || flow === 'report') && threads.map((t, i) => (
          <Dot key={flow + t.id} path={threadPath(i)} back={flow === 'report' && 'reverse'} delay={i * 0.2} />
        ))}

        <Node x={25} y={12} w={150} icon="📱" label="Me, on my phone" active={lit('phone')} onSelect={() => show(0)} />
        <g className="cf-laptop">
          <rect x="240" y="12" width="100" height="64" rx="12" />
          <text x="290" y="40" fontSize="20">💻</text>
          <text x="290" y="62" className="cf-label">Laptop, shut</text>
        </g>
        <Node x={95} y={172} w={170} icon="🧠" label="Orchestrator Claude" active={lit('orchestrator')} onSelect={() => show(1)} />
        {threads.map((t, i) => (
          <Node key={t.id} x={threadX(i)} y={320} w={80} icon={t.icon} label={t.label} name={`Thread: ${t.label}`}
            active={lit('threads') || thread === t.id} onSelect={() => show(2, t.id)} />
        ))}
      </svg>

      <figcaption className="cf-side">
        <div className="cf-detail" aria-live="polite">
          <p className="cf-count">{picked ? 'Thread' : `Step ${step + 1} of ${steps.length}`}</p>
          <p className="cf-title">{picked ? picked.label : current.title}</p>
          <p className="cf-text">{picked ? picked.text : current.text}</p>
        </div>
        <div className="cf-controls">
          <button type="button" className="cf-play" onClick={togglePlay}>
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <div className="cf-steps">
            {steps.map((s, i) => (
              <button key={s.title} type="button" aria-label={`Step ${i + 1}: ${s.title}`}
                aria-current={!picked && step === i ? 'step' : undefined} onClick={() => show(i)}>
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </figcaption>
    </figure>
  )
}
