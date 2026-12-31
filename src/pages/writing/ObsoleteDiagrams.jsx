import { useState } from 'react'
import StepFlow from './StepFlow'
import './obsolete-diagrams.css'

/* ── 1. Breaking the problem down ─────────────────────────────── */

export function BreakdownDiagram() {
  return (
    <StepFlow
      label="Interactive diagram: from the Sora clip to understanding the story, writing the rest, making the audio and making the video, with a feedback loop between audio and video"
      height={478}
      nodes={{
        clip: { x: 100, y: 12, w: 160, icon: '🎬', label: 'The Sora clip', step: 0 },
        story: { x: 100, y: 112, w: 160, icon: '🧠', label: 'Understand the story', step: 0 },
        plot: { x: 100, y: 212, w: 160, icon: '✍️', label: 'Write the rest', step: 1 },
        audio: { x: 14, y: 350, w: 150, icon: '🔊', label: 'Make the audio', step: 2 },
        video: { x: 196, y: 350, w: 150, icon: '🎥', label: 'Make the video', step: 3 },
      }}
      lines={{
        watch: 'M180 76V112',
        write: 'M180 176V212',
        speak: 'M130 276C130 312 52 304 52 350',
        film: 'M230 276C230 312 308 304 308 350',
        there: 'M100 414C100 458 260 458 260 414',
        back: 'M260 350C260 306 100 306 100 350',
      }}
      tips={[
        ['there', 180, 447, 0],
        ['back', 180, 317, 180],
      ]}
      notes={[
        { x: 268, y: 248, text: 'stays fixed', anchor: 'start' },
        { x: 180, y: 472, text: 'feedback loop' },
      ]}
      steps={[
        { title: 'Do you understand the story?', nodes: ['clip', 'story'], lines: ['watch'],
          text: 'Before you extrapolate anything, do you understand what’s already there? It did.' },
        { title: 'Can you write the rest?', nodes: ['plot'], lines: ['write'],
          text: 'No audio and no video yet. Just use your natural language abilities to write the plot for the remainder of the story.' },
        { title: 'Can you make the audio?', nodes: ['audio'], lines: ['speak'],
          text: 'Now you have the text, and you’ve understood the human voices and the suspenseful music. Generate the audio from that.' },
        { title: 'Can you build the video?', nodes: ['video'], lines: ['film', 'there'],
          text: 'Now you have the text and the audio. Build the video for it.' },
        { title: 'Let audio and video correct each other', nodes: ['audio', 'video'], lines: ['there', 'back'], back: ['back'],
          text: 'The text stays fixed. The audio and the video go around in a loop until they mesh.' },
      ]}
    />
  )
}

/* ── 2. Capability, and the plane it doesn't touch ────────────── */

// Along the human axis, along the verification axis, on a flat drawing of a tilted plane.
const human = [112, 22]
const verify = [56, -34]
const spots = [
  [0, 0], [0.5, 0.3], [-0.4, 0.5], [0.2, -0.6], [-0.6, -0.3], [0.8, -0.2], [-0.1, 0.9], [0.6, 0.8], [-0.8, 0.2],
  [0.3, 0.6], [-0.3, -0.9], [0.9, 0.4], [-0.7, 0.8], [0.7, -0.8], [-0.95, -0.6], [0.1, 0.35], [-0.2, -0.35], [0.45, -0.3],
]

function Slider({ label, low, high, value, onChange }) {
  return (
    <label className="ob-slider">
      <span className="ob-name">{label}</span>
      <input type="range" min="0" max="100" value={value} onChange={e => onChange(e.target.valueAsNumber)} />
      <span className="ob-ends" aria-hidden="true"><span>{low}</span><span>{high}</span></span>
    </label>
  )
}

export function AxesDiagram() {
  const [capability, setCapability] = useState(25)
  const [space, setSpace] = useState(35)
  const y = 252 - capability * 1.5
  const at = (h, v) => [190 + h * human[0] + v * verify[0], y + h * human[1] + v * verify[1]]
  const line = (from, to) => `M${from.join(' ')}L${to.join(' ')}`
  const spread = 0.1 + 0.0032 * space
  return (
    <figure className="ob" aria-label="Interactive diagram: model capability is a vertical axis. A plane across it holds the human axis, from problems to understanding, and the verification axis. Raising capability moves the plane up without changing it.">
      <svg viewBox="0 0 380 336" aria-hidden="true">
        <path d="M190 326V34" className="ob-capability" />
        <path d="M190 24l-6 13h12z" className="ob-tip" />
        <text x="190" y="15" className="ob-strong">Model capability</text>
        <path d={`M${at(-1, -1).join(' ')}L${at(1, -1).join(' ')}L${at(1, 1).join(' ')}L${at(-1, 1).join(' ')}Z`} className="ob-plane" />
        <path d={line(at(0, -1), at(0, 1))} className="ob-verify" />
        <path d={line(at(-1, 0), at(1, 0))} className="ob-human" />
        {spots.map(([h, v]) => {
          const [cx, cy] = at(-0.55 + h * spread, v * spread * 1.7)
          return <circle key={`${h},${v}`} cx={cx} cy={cy} r="3" className="ob-spot" />
        })}
        <text x={at(-1, 0)[0] - 8} y={at(-1, 0)[1] - 6} className="ob-human-text" style={{ textAnchor: 'end' }}>Problems</text>
        <text x={at(1, 0)[0] - 26} y={at(1, 0)[1] + 24} className="ob-human-text" style={{ textAnchor: 'start' }}>Understanding</text>
        <text x={at(0, 1)[0] + 4} y={at(0, 1)[1] - 8} className="ob-verify-text" style={{ textAnchor: 'start' }}>Verification</text>
      </svg>
      <figcaption>
        <Slider label="Model capability" low="today" high="very, very capable" value={capability} onChange={setCapability} />
        <Slider label="My problem space" low="a few problems" high="many problems" value={space} onChange={setSpace} />
        <p>Raise the capability, and the plane goes up with both of its axes still there. The dots are the problems I care about.</p>
      </figcaption>
    </figure>
  )
}

/* ── 3. Keeping software true to its math ─────────────────────── */

export function ProofLoopDiagram() {
  return (
    <StepFlow
      label="Interactive diagram: formal math, verified in Lean, and software sit side by side. The agent above them has a feedback loop with each. A deterministic translator below them takes the formal math to the software and sends errors up to the agent. An arrow around everything says the entire thing is a feedback loop"
      height={452}
      nodes={{
        agent: { x: 110, y: 40, w: 140, icon: '🤖', label: 'The agent', step: 1 },
        math: { x: 24, y: 190, w: 140, h: 84, icon: '📐', label: 'Formal math', note: '✓ Verified in Lean', step: 0 },
        software: { x: 196, y: 190, w: 140, h: 84, icon: '💻', label: 'Software', step: 1 },
        translator: { x: 100, y: 340, w: 160, icon: '⚙️', label: 'Deterministic translator', step: 2 },
      }}
      lines={{
        around: 'M180 10H330Q350 10 350 30V422Q350 442 330 442H30Q10 442 10 422V30Q10 10 30 10Z',
        prove: 'M122 104L36 190',
        proved: 'M64 190L150 104',
        code: 'M238 104L324 190',
        coded: 'M296 190L210 104',
        take: 'M59 274L125 340',
        give: 'M235 340L301 274',
        errors: 'M180 340V104',
      }}
      tips={[
        ['around', 180, 10, 0],
        ['around', 180, 442, 180],
        ['prove', 79, 147, 135],
        ['proved', 107, 147, -45],
        ['code', 281, 147, 45],
        ['coded', 253, 147, -135],
        ['take', 92, 307, 45],
        ['give', 268, 307, -45],
        ['errors', 180, 147, -90],
      ]}
      notes={[
        { x: 188, y: 180, text: 'errors', anchor: 'start' },
        { x: 180, y: 428, text: 'the entire thing is a feedback loop' },
      ]}
      steps={[
        { title: 'Verify the math first', nodes: ['agent', 'math'], lines: ['prove', 'proved'],
          text: 'The piece of math gets a formally verified version, in Lean or something like it. The agent can write it and fix it until the proof holds, or it already exists.' },
        { title: 'The agent writes the software', nodes: ['agent', 'software'], lines: ['code', 'coded'],
          text: 'The software is meant to be an implementation of that math. The agent can edit both.' },
        { title: 'The translator ties the two together', nodes: ['math', 'translator', 'software'], lines: ['take', 'give'],
          text: 'It sits between the formal math and the software. It was designed beforehand and it’s deterministic, so no new, stochastic judgment gets exercised here.' },
        { title: 'If the proof crashes, the agent hears about it', nodes: ['translator', 'agent'], lines: ['errors'],
          text: 'Then the software is not reflecting what it should. The errors go straight up to the agent, one way, and it has to go back and fix things, however good the model is.' },
        { title: 'The entire thing is a feedback loop', nodes: ['agent', 'math', 'software', 'translator'], lines: ['around'],
          text: 'It goes around until the software reflects the math.' },
      ]}
    />
  )
}
