import { useEffect, useRef, useState } from 'react'
import { Stage, Tabs } from '../../components/phone/PhoneParts'
import './SequencePhone.css'

const LEFT = 8, RIGHT = 10, TOP = 22, BOTTOM = 20
const MAX_EPSILON = 0.5

function Plot({ data, epsilon, n, revealed, tooLow, selected, onPick }) {
  const ref = useRef(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const { terms, limit } = data
  const low = Math.min(limit - MAX_EPSILON, Math.min(...terms) - 0.05)
  const high = Math.max(limit + MAX_EPSILON, Math.max(...terms) + 0.05)
  const { width, height } = size
  const X = (k) => LEFT + (k / terms.length) * (width - LEFT - RIGHT)
  const Y = (value) => height - BOTTOM - ((value - low) / (high - low)) * (height - TOP - BOTTOM)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSize({ width: entry.contentRect.width, height: entry.contentRect.height }))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!width) return
    const canvas = ref.current
    const sharp = window.devicePixelRatio || 1
    canvas.width = width * sharp
    canvas.height = height * sharp
    const ctx = canvas.getContext('2d')
    ctx.scale(sharp, sharp)
    ctx.font = '600 12px ui-monospace, Menlo, Consolas, monospace'

    const line = (x1, y1, x2, y2, color, dash = [], thick = 1.5) => {
      ctx.strokeStyle = color; ctx.lineWidth = thick; ctx.setLineDash(dash)
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([])
    }
    // Words stand on a dark ground, so that the points behind them do not cut through
    const write = (text, x, y, color, align = 'left') => {
      const w = ctx.measureText(text).width
      const from = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x
      ctx.fillStyle = 'rgba(10,10,15,0.8)'; ctx.fillRect(from - 2, y - 11, w + 4, 15)
      ctx.fillStyle = color; ctx.textAlign = 'left'; ctx.fillText(text, from, y)
    }
    const top = Y(limit + epsilon), bottom = Y(limit - epsilon)
    const end = width - RIGHT

    // The band: faint everywhere, and full from N on, where every term is caught
    ctx.fillStyle = 'rgba(16,185,129,0.09)'
    ctx.fillRect(LEFT, top, end - LEFT, bottom - top)
    if (revealed && n <= terms.length) {
      ctx.fillStyle = 'rgba(16,185,129,0.24)'
      ctx.fillRect(X(n), top, end - X(n), bottom - top)
    }
    line(LEFT, top, end, top, '#10b981', [4, 4])
    line(LEFT, bottom, end, bottom, '#10b981', [4, 4])
    line(LEFT, Y(limit), end, Y(limit), '#f43f5e', [8, 4])
    line(LEFT, height - BOTTOM, end, height - BOTTOM, 'rgba(255,255,255,0.3)', [], 1)

    ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1; ctx.beginPath()
    terms.forEach((term, i) => ctx.lineTo(X(i + 1), Y(term)))
    ctx.stroke()
    // Red is outside the band, always; green is from N on; gray is inside, but too early
    terms.forEach((term, i) => {
      const escapes = tooLow && i + 1 >= tooLow && Math.abs(term - limit) >= epsilon
      ctx.fillStyle = escapes ? '#ef4444' : !revealed ? '#9ca3af' : i + 1 >= n ? '#10b981' : Math.abs(term - limit) >= epsilon ? '#ef4444' : '#9ca3af'
      ctx.beginPath(); ctx.arc(X(i + 1), Y(term), escapes ? 4 : 2.6, 0, 7); ctx.fill()
    })

    write('L+ε', end, top - 5, '#34d399', 'right')
    write('L−ε', end, bottom + 13 > height - BOTTOM ? bottom - 5 : bottom + 13, '#34d399', 'right')
    write(`L = ${limit}`, LEFT + 2, Y(limit) - 5, '#fb7185')
    ctx.fillStyle = '#94a3b8'; ctx.textAlign = 'right'; ctx.fillText('n →', end, height - 5)

    if (revealed && n <= terms.length) {
      line(X(n), TOP - 4, X(n), height - BOTTOM, '#a78bfa', [6, 3], 2)
      write(`N = ${n}`, Math.min(X(n), end - 26), 13, '#c4b5fd', X(n) < 34 ? 'left' : 'center')
    }
    if (revealed && n > terms.length) write(n < Infinity ? `N = ${n} →` : 'N →', end, 13, '#c4b5fd', 'right')
    if (selected) {
      const x = X(selected.n), y = Y(selected.term)
      line(x, TOP, x, height - BOTTOM, 'rgba(251,191,36,0.55)', [], 1)
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.5
      ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.stroke()
      const half = ctx.measureText(`n = ${selected.n}`).width / 2 + 2
      write(`n = ${selected.n}`, Math.max(LEFT + half, Math.min(end - half - 36, x)), height - 5, '#fbbf24', 'center')
    }
  })

  const pick = (e) => {
    const { left } = ref.current.getBoundingClientRect()
    const k = Math.round(((e.clientX - left - LEFT) / (width - LEFT - RIGHT)) * terms.length)
    onPick(Math.max(1, Math.min(terms.length, k)))
  }
  return (
    <canvas
      ref={ref} className="sq-plot" aria-label="The terms of the sequence"
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); pick(e) }}
      onPointerMove={(e) => { if (e.buttons) pick(e) }}
    />
  )
}

// Sequence Convergence on a phone. The point is that N answers to ε: the ε slider, the band, the terms it catches
// and N are always on the screen together, and the definition is written with their values. In the challenge the
// player moves N along the plot instead, and sees for the term under the finger whether it is within ε.
export default function SequencePhone({
  data, types, type, setType, renew, epsilon, setEpsilon, n, playing, playPause, speed, setSpeed,
  selected, select, clear, challenge, result, userN, setUserN, start, exit, check,
}) {
  const total = data.terms.length
  const beyond = n > total
  const caught = Math.max(0, total - n + 1)
  const guess = Number(userN) || null
  const pick = (k) => {
    if (result === 'correct') return
    select(k)
    if (challenge) setUserN(String(k))
  }
  const step = (by) => pick(Math.max(1, Math.min(total, (selected?.n ?? (challenge ? 1 : Math.min(n, total))) + by)))
  const shownN = challenge ? guess ?? 'N' : n < Infinity ? n : 'N'
  const speeds = { 0.5: 'Slow', 1: 'Medium', 2: 'Fast' }

  const view = (
    <>
      <p className="sq-definition">
        {!challenge && <>For <i className="e">ε = {epsilon.toFixed(3)}</i>: </>}
        n ≥ <i className="n">{shownN}</i> ⟹ |xₙ − <i className="l">{data.limit}</i>| &lt; <i className="e">{epsilon.toFixed(3)}</i>
        {challenge && (result === 'correct' ? <i className="in"> ✓</i> : result ? <i className="out"> ✗ false</i> : ' ?')}
      </p>
      <Plot
        data={data} epsilon={epsilon} n={n} revealed={!challenge || result === 'correct'}
        tooLow={result === 'too_low' ? guess : null} selected={selected} onPick={pick}
      />
    </>
  )

  const term = (
    <div className="sq-term">
      <button onClick={() => step(-1)} aria-label="Term before">‹</button>
      {selected ? (
        <p onClick={challenge ? undefined : clear}>
          <span>|x<sub>{selected.n}</sub> − {data.limit}| = {selected.distance.toFixed(3)}</span>
          <b className={selected.distance < epsilon ? 'in' : 'out'}>
            {selected.distance < epsilon ? '< ε: within ✓' : '≥ ε: outside'}{!challenge && <small> ✕</small>}
          </b>
        </p>
      ) : (
        <p>
          <span>{challenge ? 'Slide along the plot' : beyond ? 'N is beyond the plot:' : <>From N on, all <b className="in">{caught}</b> shown</>}</span>
          <span>{challenge ? 'to try N, step with ‹ ›' : beyond ? 'further, but it exists' : 'are inside. Touch one!'}</span>
        </p>
      )}
      <button onClick={() => step(1)} aria-label="Next term">›</button>
    </div>
  )

  const panel = (
    <>
      <div className="ph-row sq-types">
        <Tabs label="Sequence" value={type} onChange={setType} options={Object.keys(types).map(key => [key, types[key].name.split(' ')[0], '#34d399'])} />
        <button className="ph-fit" disabled={type !== 'noisy'} onClick={renew} aria-label="New random sequence">↻</button>
      </div>
      {term}
      {!challenge ? (
        <>
          <div className="sq-epsilon">
            <button className="ph-go" onClick={playPause} aria-label={playing ? 'Pause' : 'Shrink ε'}>{playing ? '❚❚' : '▶'}</button>
            <label>
              <span>ε = {epsilon.toFixed(3)}</span>
              <input
                type="range" min="0.01" max="0.5" step="0.005" value={0.51 - epsilon} style={{ '--c': '#10b981' }}
                onChange={(e) => setEpsilon(0.51 - parseFloat(e.target.value))} aria-label="Shrink ε"
              />
            </label>
            <button onClick={() => setSpeed({ 0.5: 1, 1: 2, 2: 0.5 }[speed])} aria-label="Animation speed">{speeds[speed]}</button>
          </div>
          <button className="ph-amber" onClick={start}>🎯 Challenge: I give you ε, you find N</button>
        </>
      ) : (
        <>
          <div className={`sq-result ${result || ''}`} role="status">
            {!result && <>Find the smallest N for <i className="e">ε = {epsilon.toFixed(3)}</i>.</>}
            {result === 'too_low' && <><b>✗ Too low!</b> From n = {userN} on, some terms are still outside the band: the red ones.</>}
            {result === 'correct' && (guess === n
              ? <><b>✓ Correct!</b> N = {n} is the smallest value.</>
              : <><b>✓ N = {userN} works,</b> but the smallest value is N = {n}.</>)}
          </div>
          <div className="ph-row">
            {result === 'correct'
              ? <button className="ph-go" onClick={start}>Next Challenge →</button>
              : <button className="ph-amber" disabled={!guess} onClick={check}>{guess ? `Check N = ${guess}` : 'Check'}</button>}
            {result !== 'correct' && <button className="ph-fit" onClick={start} aria-label="Another ε">New ε</button>}
            <button className="ph-fit" onClick={exit}>Exit</button>
          </div>
        </>
      )}
    </>
  )

  return (
    <Stage name="sequence" view={view} panel={panel}>
      <div className="ph-card">
        <h3>The ε-N definition</h3>
        <p className="sq-formula">∀ε &gt; 0, ∃N ∈ ℕ such that n ≥ N ⟹ |xₙ − L| &lt; ε</p>
        <p>{types[type].name}: {types[type].formula}</p>
        <p>
          This sim assumes you've seen the definition — now it's time to <b>feel</b> it. Drag the slider, watch the ε-band
          shrink, see N shift rightward. Build intuition for what "eventual capture" really means. This isn't about discovering
          the definition from scratch; it's about making the abstraction <b>visceral</b>.
        </p>
        <p>For the computational thinkers: the definition is the <b>specification</b>, this simulation is the <b>implementation</b>.</p>
        <p>Master this, and you unlock Real Analysis — the foundation for advanced math, theoretical physics, and yes, even machine learning.</p>
      </div>
    </Stage>
  )
}
