import { Stage, Slide, Chip, DataCard } from '../../components/phone/PhoneParts'
import './EarnshawPhone.css'

// Earnshaw's theorem on a phone. At the center the forces cancel, and still the charge does not stay: to hold it,
// the arrows on the ring would all have to point in (cyan), and there are always some that point out (red).
// The charge, its ring, Release and those words are on the screen together.
export default function EarnshawPhone({
  canvas, fell, animating, toggle, center, magnitude, isAtCenter, landed, surface, setSurface, lines, setLines, vectors, setVectors,
  radius, setRadius, data,
}) {
  const state = landed ? (fell ? 'It fell onto a fixed charge' : 'On a fixed charge')
    : animating ? (isAtCenter ? 'A tiny push…' : '… and it runs away')
    : isAtCenter ? '⚠️ At center (unstable!)' : magnitude < 0.05 ? 'Hardly any force here. Release it!' : 'Off-center: a force pulls on it'
  const panel = (
    <>
      <div className="ph-row">
        <button onClick={center}>⊙ Center</button>
        {landed
          ? <button className="ew-main ph-amber" onClick={center}>↺ Again from the center</button>
          : <button className={`ew-main ${animating ? 'ph-stop' : 'ph-go'}`} onClick={toggle}>{animating ? '⏹ Stop' : '▶ Release Charge!'}</button>}
      </div>
      <p className="ew-state">
        <span className="ph-num">|E| at P₀: <b>{magnitude === null ? '–' : magnitude.toFixed(2)}</b></span>
        <span className={isAtCenter ? 'at' : ''}>{state}</span>
      </p>
      <p className="ew-why">
        To hold the charge, all arrows on the ring would have to point <b className="in">in</b>. With no other charge inside, some always point <b className="out">out</b>.
      </p>
      <div className="ph-row ew-chips">
        <Chip on={surface} onChange={setSurface} color="#facc15">Surface</Chip>
        <Chip on={lines} onChange={setLines} color="#93b4f5">Lines</Chip>
        <Chip on={vectors} onChange={setVectors} color="#ffb464">Vectors</Chip>
      </div>
      <Slide label="Ring size" show={radius} color="#facc15" min="20" max="80" value={radius} onChange={setRadius} disabled={!surface} />
    </>
  )
  return (
    <Stage name="earnshaw ph-fixed" view={canvas} panel={panel}>
      <div className="ph-card">
        <h3>The Physics: Earnshaw's Theorem</h3>
        <p><b className="try">Try it:</b> Drag the red charge anywhere, then release it. Then put it at the center and release it: E ≈ 0 there, but any tiny displacement will cause it to accelerate away.</p>
        <p><b className="why">Why?</b> For stable equilibrium, a displaced charge must feel a restoring force (E pointing back). This means E must point <em>inward</em> everywhere around P₀ → negative flux through any surrounding surface.</p>
        <p><b className="out">But Gauss's Law says:</b> ∮E·dA = Q<sub>enclosed</sub>/ε₀ = 0 (no charge inside). The flux <em>must</em> be zero, not negative. <b>Contradiction!</b></p>
        <p>The ring is a slice through a sphere. More goes out through the ring than comes in, because the field also comes in from in front of the screen and from behind it: over the whole sphere the total is zero.</p>
      </div>
      <DataCard {...data} unit="snapshots recorded" />
    </Stage>
  )
}
