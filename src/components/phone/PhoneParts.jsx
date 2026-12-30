import './phone-parts.css'

// The parts that the phone versions of the simulations are made of. A phone version is one screen: what the
// player looks at (view), and what changes it (panel), below it upright and beside it on its side. Everything
// that is only read, or rarely used, comes after that screen (children).
export function Stage({ name, view, panel, children }) {
  return (
    <>
      <div className={`ph ph-stage ph-${name}`}>
        <div className="ph-view">{view}</div>
        <div className="ph-panel">{panel}</div>
      </div>
      {children && <div className="ph ph-more">{children}</div>}
    </>
  )
}

export function Slide({ label, value, show, color, onChange, ...range }) {
  return (
    <label className="ph-slide" style={{ '--c': color }}>
      <span>{label}</span>
      <input type="range" value={value} onChange={(e) => onChange(Number(e.target.value))} {...range} />
      <b>{show}</b>
    </label>
  )
}

export function Tabs({ options, value, onChange, label }) {
  return (
    <div className="ph-tabs" role="group" aria-label={label}>
      {options.map(([key, text, color]) => (
        <button key={key} aria-pressed={value === key} style={{ '--c': color }} onClick={() => onChange(key)}>{text}</button>
      ))}
    </div>
  )
}

export function Chip({ on, onChange, color, children }) {
  return <button className="ph-chip" aria-pressed={on} style={{ '--c': color }} onClick={() => onChange(!on)}>{children}</button>
}

// Recording the motion as data, below the first screen
export function DataCard({ collecting, count, unit, onToggle, onDownload }) {
  return (
    <div className="ph-card">
      <h3>Data Collection</h3>
      <div className="ph-row">
        <button className={collecting ? 'ph-stop' : 'ph-violet'} onClick={onToggle}>{collecting ? '⏹ Stop' : '📊 Collect Data'}</button>
        <button className="ph-go" disabled={!count} onClick={onDownload}>💾 Download JSON</button>
      </div>
      {count > 0 && <p>{count} {unit}</p>}
    </div>
  )
}
