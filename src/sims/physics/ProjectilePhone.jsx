import { Stage, Slide, Chip, DataCard } from '../../components/phone/PhoneParts'
import './ProjectilePhone.css'

// Colliding Projectile on a phone. The player aims, launches, and compares the path with what they expected:
// the dashed arrow, the path, the sliders and Launch are always on the screen together.
export default function ProjectilePhone({
  canvas, launched, launch, reset, angle, setAngle, speed, setSpeed, wind, setWind, damping, setDamping, phys, velocity, compare, data,
}) {
  const state = [
    ['x', phys.x, 'm', '#fbbf24'], ['y', Math.max(0, phys.y), 'm', '#fbbf24'],
    [<>v<sub>x</sub></>, velocity.vx, 'm/s', '#f87171'], [<>v<sub>y</sub></>, velocity.vy, 'm/s', '#f87171'],
  ]
  const panel = (
    <>
      <div className="pj-state ph-num">
        {state.map(([name, value, unit, color], i) => (
          <span key={i}>{name} <b style={{ color }}>{value.toFixed(1)}</b> <small>{unit}</small></span>
        ))}
      </div>
      <Slide label="Angle" show={`${angle}°`} min="10" max="80" value={angle} onChange={setAngle} disabled={launched} />
      <Slide label="Speed" show={`${speed} m/s`} min="5" max="25" value={speed} onChange={setSpeed} disabled={launched} />
      <Slide label="Wind" show={`${wind < 0 ? '←' : wind > 0 ? '→' : ''}${Math.abs(wind).toFixed(1)} m/s²`} color="#38bdf8" min="-5" max="5" step="0.5" value={wind} onChange={setWind} />
      <div className="ph-row">
        <Chip on={damping} onChange={setDamping} color="#fbbf24">Air resistance {damping ? 'on' : 'off'}</Chip>
        {launched
          ? <button className="pj-main" onClick={reset}>🔄 Reset</button>
          : <button className="pj-main ph-go" onClick={launch}>🚀 Launch!</button>}
      </div>
    </>
  )
  return (
    <Stage name="projectile ph-fixed" view={<>{canvas}{compare && <p className="pj-last"><i /> last launch</p>}</>} panel={panel}>
      <DataCard {...data} unit="points" />
      <div className="ph-card">
        <h3>Constants</h3>
        <p>g = 9.8 m/s² · e = 0.5 (each bounce keeps half of the speed into the surface) · the ground also takes 5% of the speed along it at each touch · b = 0.3 /s (air resistance)</p>
      </div>
    </Stage>
  )
}
