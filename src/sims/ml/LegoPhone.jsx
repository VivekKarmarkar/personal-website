import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import Prism from 'prismjs'
import './LegoPhone.css'

const MAX_LABEL = 64
const SIGMOID = '#5b9bff' // the laptop's dark blue can't be read at this size on black

// Which lines of the new code are not in the old one (longest common subsequence)
const changedLines = (before, after) => {
  const rows = Array.from({ length: before.length + 1 }, () => new Array(after.length + 1).fill(0))
  for (let i = before.length - 1; i >= 0; i--) {
    for (let j = after.length - 1; j >= 0; j--) {
      rows[i][j] = before[i] === after[j] ? rows[i + 1][j + 1] + 1 : Math.max(rows[i + 1][j], rows[i][j + 1])
    }
  }
  const changed = new Set()
  let i = 0, j = 0
  while (j < after.length) {
    if (i < before.length && before[i] === after[j]) { i++; j++ }
    else if (i < before.length && rows[i + 1][j] >= rows[i][j + 1]) i++
    else changed.add(j++)
  }
  return changed
}

// The lines that speak of one layer: those that would be different if that layer were different.
// Asking the generator itself keeps this true for every framework, whatever its code looks like.
const linesOfLayer = (generate, layers, index, optimized, only) => {
  const lines = generate(layers, optimized).split('\n')
  const found = new Set()
  const compare = (change, all) => {
    const other = generate(layers.map((layer, i) => (i === index || (all && i < layers.length - 1) ? { ...layer, ...change } : layer)), optimized).split('\n')
    if (other.length === lines.length) lines.forEach((line, i) => { if (line !== other[i]) found.add(i) })
  }
  if (only !== 'activation') compare({ neuronCount: 97 })
  // The loop has one activation for all hidden layers, so it only belongs to a layer whose activation was tapped
  if ((!optimized || only === 'activation') && index < layers.length - 1) {
    compare({ activation: layers[index].activation === 'tanh' ? 'sigmoid' : 'tanh' }, optimized)
  }
  // The output layer has no activation to compare, but where it is used is its line too
  if (index === layers.length - 1) lines.forEach((line, i) => { if (line.includes(`self.layers[${index}](x)`)) found.add(i) })
  return found
}

function useSize() {
  const ref = useRef(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  useLayoutEffect(() => {
    const measure = () => setSize({ width: ref.current.clientWidth, height: ref.current.clientHeight })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return [ref, size]
}

function Network({ layers, weights, values, activations, selected, onSelect, onCycle, onAdd, maxHidden }) {
  const [ref, { width, height }] = useSize()
  const canAdd = layers.length - 1 < maxHidden
  // Input, the layers, the + in front of the output, where a new layer goes
  const columns = layers.length + 1 + (layers.length && canAdd ? 1 : 0)
  const left = 26
  const right = layers.length ? 58 : 26
  const gap = columns > 1 ? Math.min(110, (width - left - right) / (columns - 1)) : 0
  const used = left + right + gap * (columns - 1)
  const x0 = layers.length ? left + Math.max(0, (width - used) / 2) : width * 0.3
  const columnOf = (layerIdx) => (canAdd && layerIdx === layers.length - 1 ? layerIdx + 2 : layerIdx + 1)
  const xOf = (layerIdx) => x0 + gap * columnOf(layerIdx)

  const top = 50
  const bottom = height - 24
  const middle = (top + bottom) / 2
  const most = Math.max(1, ...layers.map(l => l.neuronCount))
  const step = Math.min(34, (bottom - top) / most)
  const radius = Math.max(4, Math.min(13, step * 0.4))
  const yOf = (count, i) => middle + (i - (count - 1) / 2) * step
  const strength = (value) => (value <= 0 ? 0 : Math.min(0.9, 0.12 + value * 0.8))

  const points = [
    { x: x0, ys: [middle] },
    ...layers.map((layer, i) => ({ x: xOf(i), ys: Array.from({ length: layer.neuronCount }, (_, n) => yOf(layer.neuronCount, n)) })),
  ]
  const chip = Math.min(MAX_LABEL, gap - 4)

  return (
    <div ref={ref} className="lp-net" onClick={() => onSelect(null)}>
      {width > 0 && (
        <svg width={width} height={height}>
          {selected !== null && layers[selected] && (
            <rect
              x={xOf(selected) - Math.min(gap, 72) / 2} y={3} width={Math.min(gap, 72)} height={height - 6} rx={8}
              fill={selected === layers.length - 1 ? '#22c55e' : values[layers[selected].activation].color} opacity="0.16"
            />
          )}

          {points.slice(0, -1).map((from, l) => from.ys.map((y1, a) => points[l + 1].ys.map((y2, b) => {
            const weight = weights[l]?.[a]?.[b] ?? 0
            return (
              <line
                key={`${l}-${a}-${b}`} x1={from.x + radius} y1={y1} x2={points[l + 1].x - radius} y2={y2}
                stroke={weight >= 0 ? '#4ade80' : '#f87171'} strokeWidth={0.4 + Math.abs(weight) * 5} opacity="0.6"
              />
            )
          })))}

          <text x={x0} y={15} className="lp-label">Input</text>
          <circle cx={x0} cy={middle} r={13} fill={`rgba(252,204,10,${strength(activations[0][0])})`} stroke="#FCCC0A" strokeWidth="2" />
          <text x={x0} y={middle + 4} className="lp-name" fill="#FCCC0A">x</text>

          {layers.map((layer, i) => {
            const x = xOf(i)
            const isOutput = i === layers.length - 1
            const kind = values[layer.activation]
            const color = isOutput ? '#22c55e' : kind.color
            const outputs = activations[i + 1] || []
            return (
              <g key={layer.id}>
                {points[i + 1].ys.map((y, n) => (
                  <g key={n} className="lp-neuron" style={{ transformOrigin: `${x}px ${y}px` }}>
                    <circle cx={x} cy={y} r={radius} fill={color} fillOpacity={strength(outputs[n] || 0)} stroke={color} strokeWidth="2" />
                    {isOutput && radius >= 10 && (
                      <text x={x} y={y + 3.5} className="lp-name" fill={color} fontSize="10">y{layer.neuronCount > 1 ? n + 1 : ''}</text>
                    )}
                    {isOutput && (
                      <text x={x + radius + 5} y={y + 4} className="lp-value" fontSize={step < 14 ? 9 : 12}>{(Math.abs(outputs[n] || 0) < 0.005 ? 0 : outputs[n]).toFixed(2)}</text>
                    )}
                  </g>
                ))}
                <text x={x} y={15} className="lp-label" fontWeight={selected === i ? 700 : 500} fill={selected === i ? '#fff' : undefined}>
                  {isOutput ? 'Output' : gap < 52 ? `H${i + 1}` : `Hidden ${i + 1}`}
                </text>
                <text x={x} y={height - 9} className="lp-count" fill={selected === i ? '#fff' : '#a3a3a3'}>{layer.neuronCount}</text>
                {/* The whole column selects its layer */}
                <rect
                  role="button" aria-label={isOutput ? 'Output layer' : `Hidden layer ${i + 1}`}
                  x={x - gap / 2} y={0} width={isOutput ? gap / 2 + right : gap} height={height} fill="transparent"
                  onClick={(e) => { e.stopPropagation(); onSelect(selected === i ? null : i) }}
                />
                {!isOutput && (
                  <g role="button" aria-label={`Change activation of hidden layer ${i + 1}`} onClick={(e) => { e.stopPropagation(); onCycle(i) }}>
                    <rect x={x - gap / 2} y={19} width={gap} height={32} fill="transparent" />
                    <rect x={x - chip / 2} y={22} width={chip} height={22} rx={6} fill="#1a1a1a" stroke={color} strokeWidth="1.5" />
                    <text x={x} y={37} className="lp-name" fill={color} fontSize={chip < 56 ? 10.5 : 12}>{kind.label}</text>
                  </g>
                )}
              </g>
            )
          })}

          {canAdd && (() => {
            const first = layers.length === 0
            const x = first ? width * 0.62 : x0 + gap * layers.length
            const r = first ? 30 : 17
            return (
              <g role="button" aria-label="Add layer" onClick={(e) => { e.stopPropagation(); onAdd() }}>
                {first && <path d={`M${x0 + 18} ${middle}H${x - r - 5}`} stroke="#6b7280" strokeWidth="1.5" strokeDasharray="5,4" />}
                <rect x={x - Math.max(r, gap / 2)} y={first ? 0 : middle - 34} width={Math.max(r, gap / 2) * 2} height={first ? height : 68} fill="transparent" />
                <rect x={x - r} y={middle - r} width={r * 2} height={r * 2} rx={first ? 10 : r} fill="#0a0a0a" stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="5,3" />
                <path d={`M${x - r * 0.4} ${middle}h${r * 0.8}M${x} ${middle - r * 0.4}v${r * 0.8}`} stroke="#e5e5e5" strokeWidth="2" />
                <text x={x} y={middle + r + 15} className="lp-label">{first ? 'Add layer' : 'Layer'}</text>
              </g>
            )
          })()}
        </svg>
      )}
    </div>
  )
}

function Code({ code, language, framework, optimized, layerLines, focusLines, focusActivation, color, focus, note }) {
  const ref = useRef(null)
  const lines = useMemo(
    () => Prism.highlight(code, Prism.languages[language], language).split('\n'), [code, language])
  const [flash, setFlash] = useState({ lines: new Set(), id: 0 })
  const seen = useRef(0) // the last change that was brought into view
  const previous = useRef({ code, framework, optimized })

  // Show the lines that the last tap changed, and bring them into view
  useLayoutEffect(() => {
    const old = previous.current
    previous.current = { code, framework, optimized }
    if (old.code === code) return
    // A new framework, or the first layer, is all new: nothing to point at
    const comparable = old.framework === framework && old.code.includes('\n') && code.includes('\n')
    const now = code.split('\n')
    let changed = new Set()
    if (comparable && old.optimized === optimized) changed = changedLines(old.code.split('\n'), now)
    // The loop: its list of sizes is the picture. Back to one line for each layer: the layer that was tapped.
    else if (comparable && optimized && !focusActivation) changed = new Set(now.flatMap((line, i) => (line.startsWith('layer_sizes = ') ? [i] : [])))
    else if (comparable) changed = new Set(focusLines)
    setFlash(f => ({ lines: changed, id: f.id + 1 }))
  }, [code, framework, optimized]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const box = ref.current
    const plain = code.split('\n')
    // After a change, its lines that are the layer's own; after a tap on a layer, that layer's lines
    const isNew = seen.current !== flash.id
    seen.current = flash.id
    const own = [...flash.lines].filter(i => focusLines.has(i))
    const wanted = [...(!isNew || !flash.lines.size ? focusLines : own.length ? own : flash.lines)].filter(i => plain[i]?.trim() && !plain[i].startsWith('#'))
    if (!wanted.length) return
    const first = box.querySelector(`[data-line="${Math.min(...wanted)}"]`)
    const last = box.querySelector(`[data-line="${Math.max(...wanted)}"]`)
    if (!first || !last) return
    const start = first.offsetTop
    const end = last.offsetTop + last.offsetHeight
    if (start >= box.scrollTop && end <= box.scrollTop + box.clientHeight) return
    const room = box.clientHeight - (end - start)
    box.scrollTo({ top: Math.max(0, start - Math.max(first.offsetHeight, room / 2)), behavior: 'smooth' })
  }, [flash, focus]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={ref} className="lp-code" style={{ '--layer': color }}>
      {note && <p className="lp-note">{note}</p>}
      <pre>
        {lines.map((html, i) => (
          <div
            key={flash.lines.has(i) ? `${i}-${flash.id}` : i}
            data-line={i}
            className={`${layerLines.has(i) ? 'of-layer' : ''} ${flash.lines.has(i) ? 'changed' : ''}`}
            dangerouslySetInnerHTML={{ __html: html || ' ' }}
          />
        ))}
      </pre>
    </div>
  )
}

// Neural Net Lego on a phone. The point of the game is the way from the picture to the code, so both are always on
// the screen together: every tap lights up the lines it changed, and a selected layer shows the lines that are it.
export default function LegoPhone({
  layers, weights, activations, values: laptopValues, inputValue, setInputValue, generate, framework, setFramework, frameworks, locked,
  codeMode, setCodeMode, canOptimize, addLayer, removeLayer, deleteConfirm, addNeuron, removeNeuron, cycleActivation,
  clearAll, loadExample, randomizeWeights, copyCode, copied, maxNeurons, maxHidden, resetConfirm,
}) {
  const values = useMemo(() => ({ ...laptopValues, sigmoid: { ...laptopValues.sigmoid, color: SIGMOID } }), [laptopValues])
  const [selected, setSelected] = useState(null)
  const [focus, setFocus] = useState(0)
  const [aspect, setAspect] = useState(null)
  // The loop needs one activation for all hidden layers. With mixed ones the generator writes the raw code.
  const mixed = codeMode === 'optimized' && !canOptimize && layers.length > 1
  const optimized = codeMode === 'optimized' && canOptimize
  const layer = selected === null ? null : layers[selected]
  const isOutput = selected === layers.length - 1
  const code = generate(layers, optimized)
  const layerLines = useMemo(
    () => (layer ? linesOfLayer(generate, layers, selected, optimized) : new Set()),
    [generate, layers, layer, selected, optimized])
  const focusLines = useMemo(
    () => (layer && aspect ? linesOfLayer(generate, layers, selected, optimized, aspect) : layerLines),
    [generate, layers, layer, selected, optimized, aspect, layerLines])

  const select = (index, part = null) => { resetConfirm(); setSelected(index); setAspect(part); setFocus(f => f + 1) }
  const cycle = (index) => { cycleActivation(index); select(index, 'activation') }
  const add = () => { addLayer(); select(layers.length === 0 ? 0 : layers.length - 1) }
  // After deleting, the layer beside it is selected: another tap on the same place then does no harm
  const remove = () => {
    const sure = deleteConfirm === selected
    removeLayer(selected)
    if (sure) { setSelected(Math.max(0, selected - 1)); setAspect(null); setFocus(f => f + 1) }
  }
  const color = !layer ? '#FCCC0A' : isOutput ? '#22c55e' : values[layer.activation].color

  return (
    <div className="lp">
      <Network
        layers={layers} weights={weights} values={values} activations={activations} selected={layer ? selected : null}
        onSelect={select} onCycle={cycle} onAdd={add} maxHidden={maxHidden}
      />

      <div className="lp-strip" style={{ '--layer': color }}>
        {layer ? (
          <>
            <div className="lp-stepper">
              <button onClick={() => removeNeuron(selected)} disabled={layer.neuronCount <= 1} aria-label="Remove a neuron">−</button>
              <span><b>{layer.neuronCount}</b><small>neuron{layer.neuronCount > 1 ? 's' : ''}</small></span>
              <button onClick={() => addNeuron(selected)} disabled={layer.neuronCount >= maxNeurons} aria-label="Add a neuron">+</button>
            </div>
            {!isOutput && (
              <button className="lp-activation" onClick={() => cycle(selected)}>{values[layer.activation].label} ↻</button>
            )}
            {!isOutput && layers.length > 2 && (
              <button className={`lp-delete ${deleteConfirm === selected ? 'sure' : ''}`} onClick={remove}>
                {deleteConfirm === selected ? 'Sure?' : 'Delete'}
              </button>
            )}
          </>
        ) : (
          <>
            <span className="lp-hint">{layers.length ? 'Tap a layer to change it' : 'Add a layer, or start from the example'}</span>
            {layers.length > 0 && <button onClick={() => { clearAll(); setSelected(null) }}>Clear</button>}
            <button className="lp-example" onClick={() => { loadExample(); setSelected(null) }}>Example</button>
          </>
        )}
      </div>

      <label className="lp-input">
        <span>Input x</span>
        <input type="range" min="-1" max="1" step="0.1" value={inputValue} onChange={(e) => setInputValue(parseFloat(e.target.value))} />
        <b>{inputValue.toFixed(1)}</b>
        <button onClick={randomizeWeights} disabled={!layers.length} aria-label="New random weights">🎲 Weights</button>
      </label>

      <div className="lp-codebar">
        {locked ? <span>{frameworks[framework]}</span> : (
          <select value={framework} onChange={(e) => setFramework(e.target.value)} aria-label="Framework">
            {Object.entries(frameworks).map(([key, label]) => <option key={key} value={key}>{label.split(' / ')[0]}</option>)}
          </select>
        )}
        <div className="lp-mode">
          <button className={optimized ? '' : 'on'} onClick={() => { setAspect(null); setCodeMode('raw') }}>Raw</button>
          <button className={optimized ? 'on' : ''} disabled={!canOptimize} onClick={() => { setAspect(null); setCodeMode('optimized') }}>Optimized</button>
        </div>
        <button className={copied ? 'done' : ''} onClick={copyCode}>{copied ? '✓' : 'Copy'}</button>
      </div>

      <Code code={code} framework={framework} language={framework === 'julia' ? 'julia' : 'python'} optimized={optimized}
        layerLines={layerLines} focusLines={focusLines} focusActivation={aspect === 'activation'} color={color} focus={focus}
        note={mixed && 'Mixed activations: no single loop fits, so this is the raw code.'}
      />
    </div>
  )
}
