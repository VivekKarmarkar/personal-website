// Pictures for card diagrams, drawn from the same shapes and proportions as the icon library behind
// Vivek's LaTeX slides. Colors come from card-diagram.css, so they follow the dark/light toggle.

function Robot() {
  const body = [[42, 18, 75, 54], [33, 36, 93, 18], [42, 72, 9, 18], [60, 72, 9, 18], [90, 72, 9, 18], [108, 72, 9, 18]]
  return (
    <g transform="translate(7.25 5) scale(0.5)">
      <rect width="155" height="112" rx="13" className="cd-robot-tile" />
      {body.map(([x, y, w, h]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} fill="#dc6756" />)}
      <rect x="48" y="36" width="9" height="12" fill="#252525" />
      <rect x="102" y="36" width="9" height="12" fill="#252525" />
    </g>
  )
}

function Network({ layers = [3, 4, 4, 2] }) {
  const spread = (from, to, count) => Array.from({ length: count }, (_, i) => from + (i * (to - from)) / (count - 1))
  const nodes = spread(13.9, 106.1, layers.length).map((x, i) => spread(12.9, 59.1, layers[i]).map(y => [x, y]))
  return (
    <>
      {nodes.slice(1).flatMap((layer, i) => nodes[i].flatMap(([x1, y1]) => layer.map(([x2, y2]) => (
        <line key={`${x1}-${y1}-${x2}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} className="cd-synapse" />
      ))))}
      {nodes.flat().map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.9" className="cd-fill-navy" />)}
    </>
  )
}

function Voice() {
  const wave = r => {
    const dx = 0.9 * r * Math.cos(0.733)
    const dy = r * Math.sin(0.733)
    return `M${62 + dx} ${26 - dy}A${0.9 * r} ${r} 0 0 1 ${62 + dx} ${26 + dy}`
  }
  return (
    <>
      <rect x="18.9" y="39.8" width="42.2" height="28.2" rx="8.4" className="cd-fill-slate" />
      <circle cx="40" cy="20.6" r="15.4" className="cd-face" />
      <circle cx="34.5" cy="17.9" r="1.4" className="cd-fill-slate" />
      <circle cx="45.5" cy="17.9" r="1.4" className="cd-fill-slate" />
      <ellipse cx="40" cy="26.5" rx="3.2" ry="2.6" className="cd-fill-slate" />
      {[5.7, 11.3, 17].map(r => <path key={r} d={wave(r)} className="cd-line-slate" />)}
      <rect x="107.2" y="10" width="17.7" height="29.1" rx="8.8" className="cd-fill-slate" />
      <path d="M99.9 28A16.1 16.1 0 0 0 132.1 28M116 44.2V60M105.6 60H126.4" className="cd-line-slate" strokeWidth="2.6" />
    </>
  )
}

const Folder = () => (
  <>
    <path d="M6.9 15.7V6H36.4L43.4 15.7Z" fill="#a87718" />
    <rect x="6.9" y="14.6" width="70.2" height="45.4" rx="4.3" fill="#e0a93b" stroke="#a87718" />
  </>
)

const CodeWindow = () => (
  <>
    <rect x="7" y="5" width="70" height="56" rx="5.6" className="cd-window" />
    <rect x="9.1" y="8.4" width="65.8" height="7.8" className="cd-fill-navy" />
    <text x="42" y="46.5" textAnchor="middle" fontSize="22" fontWeight="700" fontFamily="ui-monospace, Menlo, 'DejaVu Sans Mono', monospace" className="cd-fill-navy">{'</>'}</text>
  </>
)

const Globe = () => (
  <g className="cd-globe">
    <circle cx="37" cy="33" r="28" strokeWidth="2" className="cd-globe-face" />
    <ellipse cx="37" cy="33" rx="12.6" ry="28" />
    <ellipse cx="37" cy="33" rx="23.8" ry="28" />
    <path d="M9 33H65M12.75 19H61.25M12.75 47H61.25" />
  </g>
)

const icons = {
  robot: [92, 66, Robot],
  network: [120, 72, Network],
  voice: [150, 72, Voice],
  folder: [84, 66, Folder],
  code: [84, 66, CodeWindow],
  globe: [74, 66, Globe],
}

export const iconWidth = (name, height) => (icons[name][0] * height) / icons[name][1]

export function Icon({ name, height, ...props }) {
  const [w, h, Picture] = icons[name]
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={iconWidth(name, height)} height={height} aria-hidden="true" {...props}>
      <Picture />
    </svg>
  )
}
