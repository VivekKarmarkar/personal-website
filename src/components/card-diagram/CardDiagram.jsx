import { Icon, iconWidth } from './icons'
import './card-diagram.css'

// The pieces of a card diagram, after box() and the arrow styles in Vivek's LaTeX slides.
// A box is plain data: { x, y, w, h, icon, title, words, status, tone, stacked }.
// Solid boxes and arrows exist today, dashed ones are still a hope.

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const top = (box, dx = 0) => [box.x + box.w / 2 + dx, box.y]
export const bottom = (box, dx = 0) => [box.x + box.w / 2 + dx, box.y + box.h]
export const left = box => [box.x, box.y + box.h / 2]

const lines = text => (Array.isArray(text) ? text : [text])

function Status({ x, y, status }) {
  const w = status === 'today' ? 50 : 44
  return (
    <g className={`cd-status cd-${status}`}>
      <rect x={x - w} y={y - 9} width={w} height="18" rx="9" />
      <text x={x - w / 2} y={y + 4} textAnchor="middle">{status.toUpperCase()}</text>
    </g>
  )
}

// stacked: the picture sits above the words, for narrow boxes.
export function Box({ box, name, active, onSelect }) {
  const { x, y, w, h, icon, status, tone, stacked, iconHeight = 44, iconRoom = 84 } = box
  const title = lines(box.title)
  const words = lines(box.words)
  const textX = stacked ? x + 12 : x + iconRoom + 20
  const textHeight = title.length * 19 + words.length * 17
  const textY = stacked ? y + iconHeight + 34 : y + (h - textHeight) / 2 + 15
  const picture = iconWidth(icon, iconHeight)
  const buttonProps = onSelect && {
    role: 'button',
    tabIndex: 0,
    'aria-pressed': active,
    'aria-label': `${title.join(' ')}: ${words.join(' ')}${status ? `, ${status}` : ''}`,
    onClick: () => onSelect(name),
    onKeyDown: e => {
      if (e.key !== 'Enter' && e.key !== ' ') return
      e.preventDefault()
      onSelect(name)
    },
  }
  return (
    <g className={`cd-box${status === 'hope' ? ' cd-dashed' : ` cd-${tone}`}${onSelect ? ' cd-button' : ''}${active ? ' cd-on' : ''}`} {...buttonProps}>
      <rect x={x} y={y} width={w} height={h} rx="10" className="cd-card" />
      <Icon name={icon} height={iconHeight}
        x={stacked ? x + 8 : x + 10 + (iconRoom - picture) / 2} y={stacked ? y + 14 : y + (h - iconHeight) / 2} />
      <text className="cd-title">
        {title.map((line, i) => <tspan key={line} x={textX} y={textY + i * 19}>{line}</tspan>)}
      </text>
      <text className="cd-words">
        {words.map((line, i) => <tspan key={line} x={textX} y={textY + title.length * 19 + i * 17}>{line}</tspan>)}
      </text>
      {status && <Status x={x + w - 12} y={y} status={status} />}
    </g>
  )
}

export function Arrow({ from, to, solid, active, delay = 0 }) {
  const [x1, y1] = from
  const [x2, y2] = to
  const angle = Math.atan2(y2 - y1, x2 - x1)
  const back = [x2 - 9 * Math.cos(angle), y2 - 9 * Math.sin(angle)]
  const path = `M${x1} ${y1}L${back[0]} ${back[1]}`
  return (
    <g className={`cd-arrow${solid ? ' cd-solid' : ''}${active ? ' cd-on' : ''}`}>
      <path d={path} />
      <polygon points="0,0 -11,-5 -8.5,0 -11,5" transform={`translate(${x2} ${y2}) rotate(${(angle * 180) / Math.PI})`} />
      {!reducedMotion && (
        <circle r="3.5">
          <animateMotion dur="2.4s" begin={`-${delay}s`} repeatCount="indefinite" path={path} />
        </circle>
      )}
    </g>
  )
}

// One drawing for phones and one for wider screens, made from the same pieces.
export function Canvas({ size, wide, children }) {
  return (
    <svg viewBox={`0 0 ${size[0]} ${size[1]}`} className={wide ? 'hidden sm:block' : 'sm:hidden'}>
      {children}
    </svg>
  )
}

export function DiagramFigure({ title, byline, label, children }) {
  return (
    <figure className="cd" aria-label={label}>
      <div className="cd-head">
        <p className="cd-heading">{title}</p>
        {byline && <p className="cd-byline">{byline}</p>}
      </div>
      {children}
      <figcaption className="cd-key">Solid = exists today, dashed = still a hope</figcaption>
    </figure>
  )
}
