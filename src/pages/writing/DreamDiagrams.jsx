import { useState } from 'react'
import { Arrow, Box, Canvas, DiagramFigure, bottom, left, top } from '../../components/card-diagram/CardDiagram'
import { Icon } from '../../components/card-diagram/icons'

// The three slides of "The dream architecture", rebuilt for the web from the code that made them.

const place = (boxes, layout) =>
  Object.fromEntries(Object.entries(layout).map(([name, spot]) => [name, { ...boxes[name], ...spot }]))

/* ── 1. The dream ─────────────────────────────────────────────── */

const dream = {
  vivek: { icon: 'voice', title: 'Vivek', words: 'talks from a phone, by voice', status: 'today', tone: 'gold',
    detail: 'I talk by voice note or in a live conversation, so I’m not bound to my desk.' },
  main: { icon: 'network', title: 'One main orchestrator', words: ['always running, remembers everything,', 'understands emotions'], status: 'hope',
    detail: 'One surface, so I don’t have to keep switching context. It manages the layers below.' },
  claude: { icon: 'robot', title: 'Claude Code', words: 'orchestrator above its projects', status: 'hope',
    detail: 'One of two vendors, so I’m not locked in. Claude and Codex would check each other’s work until they’re both satisfied.' },
  codex: { icon: 'code', title: 'Codex', words: 'orchestrator above its projects', status: 'hope',
    detail: 'The other vendor, with its own strengths. Right now, one of them is generating sound.' },
  claudeProjects: { icon: 'folder', title: 'Claude Code projects', words: 'already use the harness', status: 'today', tone: 'green',
    detail: 'These work today. Each project has its own orchestrator, its own threads and its own memory.' },
  codexProjects: { icon: 'folder', title: 'Codex projects', words: 'using the same harness', status: 'hope',
    detail: 'The same harness should work here too. I haven’t run it in Codex’s cloud yet.' },
}

const dreamWide = place(dream, {
  vivek: { x: 240, y: 12, w: 320, h: 82, iconRoom: 100 },
  main: { x: 210, y: 152, w: 380, h: 88 },
  claude: { x: 40, y: 290, w: 330, h: 76, iconHeight: 42 },
  codex: { x: 430, y: 290, w: 330, h: 76, iconHeight: 42 },
  claudeProjects: { x: 40, y: 410, w: 330, h: 76, iconHeight: 40 },
  codexProjects: { x: 430, y: 410, w: 330, h: 76, iconHeight: 40 },
})

const narrowWords = ['orchestrator', 'above its projects']
const dreamNarrow = place(dream, {
  vivek: { x: 20, y: 12, w: 320, h: 74, iconRoom: 88, iconHeight: 40 },
  main: { x: 14, y: 156, w: 332, h: 94, iconRoom: 78, words: ['always running,', 'remembers everything,', 'understands emotions'] },
  claude: { x: 14, y: 292, w: 160, h: 122, stacked: true, iconHeight: 38, words: narrowWords },
  codex: { x: 186, y: 292, w: 160, h: 122, stacked: true, iconHeight: 38, words: narrowWords },
  claudeProjects: { x: 14, y: 456, w: 160, h: 138, stacked: true, iconHeight: 36, title: ['Claude Code', 'projects'], words: ['already use', 'the harness'] },
  codexProjects: { x: 186, y: 456, w: 160, h: 138, stacked: true, iconHeight: 36, title: ['Codex', 'projects'], words: ['using the', 'same harness'] },
})

function DreamDrawing({ boxes, area, spread, picked, onSelect }) {
  const arrows = [
    ['vivek', 'main', 0],
    ['main', 'claude', -spread],
    ['main', 'codex', spread],
    ['claude', 'claudeProjects', 0],
    ['codex', 'codexProjects', 0],
  ]
  return (
    <>
      <rect {...area} rx="16" className="cd-area cd-blue" />
      <text x={area.x + 14} y={area.y + 24} className="cd-area-title">In the cloud</text>
      {arrows.map(([from, to, dx], i) => (
        <Arrow key={to} from={bottom(boxes[from], dx)} to={top(boxes[to])} delay={i * 0.5} active={picked === from || picked === to} />
      ))}
      {Object.entries(boxes).map(([name, box]) => (
        <Box key={name} name={name} box={box} active={picked === name} onSelect={onSelect} />
      ))}
    </>
  )
}

export function DreamDiagram() {
  const [picked, setPicked] = useState(null)
  const props = { picked, onSelect: setPicked }
  return (
    <DiagramFigure title="The dream architecture" byline="by Vivek Karmarkar, Codex and Claude Code"
      label="Interactive diagram: Vivek talks to one main orchestrator in the cloud, which directs a Claude Code orchestrator and a Codex orchestrator, each above its own projects">
      <Canvas size={[800, 506]} wide>
        <DreamDrawing boxes={dreamWide} area={{ x: 4, y: 122, width: 792, height: 382 }} spread={65} {...props} />
      </Canvas>
      <Canvas size={[360, 608]}>
        <DreamDrawing boxes={dreamNarrow} area={{ x: 2, y: 116, width: 356, height: 490 }} spread={86} {...props} />
      </Canvas>
      <div className="cd-detail" aria-live="polite">
        <p>{picked ? <><strong>{dream[picked].title}.</strong> {dream[picked].detail}</> : 'Tap a box to see why it’s there.'}</p>
      </div>
    </DiagramFigure>
  )
}

/* ── 2. Today and the hope ────────────────────────────────────── */

const lists = [
  { icon: 'robot', title: 'Today', mark: '✔', className: 'cd-green', items: [
    'The harness runs in the cloud, in Claude Code projects',
    'Each project has its own orchestrator',
    'It starts separate threads to do the work',
    'Each project keeps its own memory',
  ] },
  { icon: 'network', title: 'Still a hope', mark: '○', className: 'cd-dashed', items: [
    'One orchestrator above all projects',
    'It never stops running, and it remembers everything',
    'It understands emotions',
    'It directs both Claude Code and Codex',
  ] },
]

function List({ icon, title, mark, className, items }) {
  return (
    <div className={`cd-list ${className}`}>
      <Icon name={icon} height={60} />
      <p>{title}</p>
      <ul>{items.map(item => <li key={item}><span aria-hidden="true">{mark}</span>{item}</li>)}</ul>
    </div>
  )
}

export function TodayDiagram() {
  return (
    <DiagramFigure title="What exists today, and what is still a hope">
      <div className="cd-lists">
        <List {...lists[0]} />
        <svg viewBox="0 0 14 40" aria-hidden="true"><Arrow from={[7, 0]} to={[7, 40]} /></svg>
        <List {...lists[1]} />
      </div>
    </DiagramFigure>
  )
}

/* ── 3. The keys ──────────────────────────────────────────────── */

const keys = {
  environment: { icon: 'globe', title: 'Environment', words: 'hard requirements', tone: 'purple' },
  blueprint: { icon: 'code', title: 'claude-code-os', words: 'the blueprint', tone: 'blue' },
  installation: { icon: 'folder', title: 'cloud-setup', words: 'the installation', tone: 'green' },
  project: { icon: 'robot', title: 'A project’s orchestrator', words: 'uses these keys now', status: 'today', tone: 'green' },
  above: { icon: 'network', title: 'An orchestrator above projects', words: 'should be able to use the same keys', status: 'hope' },
}

const keysWide = place(keys, {
  environment: { x: 24, y: 52, w: 252, h: 92 },
  blueprint: { x: 24, y: 160, w: 252, h: 92 },
  installation: { x: 24, y: 268, w: 252, h: 92 },
  project: { x: 420, y: 52, w: 376, h: 108, iconHeight: 54 },
  above: { x: 420, y: 252, w: 376, h: 108, iconHeight: 50 },
})

const keysNarrow = place(keys, {
  environment: { x: 16, y: 42, w: 328, h: 68 },
  blueprint: { x: 16, y: 120, w: 328, h: 68 },
  installation: { x: 16, y: 198, w: 328, h: 68 },
  project: { x: 2, y: 324, w: 172, h: 142, stacked: true, iconHeight: 38, title: ['A project’s', 'orchestrator'], words: ['uses these keys', 'now'] },
  above: { x: 186, y: 324, w: 172, h: 142, stacked: true, iconHeight: 38, title: ['An orchestrator', 'above projects'], words: ['should be able to', 'use the same keys'] },
})

function KeysDrawing({ boxes, area, arrowsFrom, arrowTo }) {
  return (
    <>
      <rect {...area} rx="16" className="cd-area cd-gold" />
      <text x={area.x + area.width / 2} y={area.y + 27} textAnchor="middle" className="cd-area-title">The keys to the harness</text>
      <Arrow from={arrowsFrom(boxes.project)} to={arrowTo(boxes.project)} solid />
      <Arrow from={arrowsFrom(boxes.above)} to={arrowTo(boxes.above)} delay={1.2} />
      {Object.entries(boxes).map(([name, box]) => <Box key={name} box={box} />)}
    </>
  )
}

export function KeysDiagram() {
  return (
    <DiagramFigure title="The same keys should open the next door"
      label="Diagram: the environment, claude-code-os and cloud-setup are the keys to the harness. A project’s orchestrator uses them now, and an orchestrator above projects should be able to use the same ones">
      <Canvas size={[800, 380]} wide>
        <KeysDrawing boxes={keysWide} area={{ x: 4, y: 8, width: 292, height: 368 }}
          arrowsFrom={box => [296, left(box)[1]]} arrowTo={left} />
      </Canvas>
      <Canvas size={[360, 470]}>
        <KeysDrawing boxes={keysNarrow} area={{ x: 2, y: 4, width: 356, height: 276 }}
          arrowsFrom={box => [top(box)[0], 280]} arrowTo={top} />
      </Canvas>
      <p className="cd-principle"><strong>Forward compatibility:</strong> when a new model or harness arrives, move the keys instead of rebuilding.</p>
    </DiagramFigure>
  )
}
