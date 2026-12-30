import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Tabs } from '../../components/phone/PhoneParts'
import './FeynmanHouse.css'

const TOTAL = 28
const BLOCK_WEIGHT = 3
const EMPTY_BOX = 16
const BASE_LEVEL = 6
const BLOCK_LEVEL = 0.25
const PAD_HOLDS = 4
const TUB_HOLDS = 12 // then the water reaches the rim at 9 inches
const KNOWN = [
  { id: 'empty', name: 'Empty toy box', value: EMPTY_BOX, unit: 'oz' },
  { id: 'base', name: 'Base water level', value: BASE_LEVEL, unit: 'in' },
]
const ROOMS = { living: '🛋️ Living Room', bath: '🚿 Bathroom' }
const other = (room) => (room === 'living' ? 'bath' : 'living')
const plural = (n) => `${n} block${n === 1 ? '' : 's'}`
const withUnit = (value, unit) => (unit === 'blocks' && value === 1 ? '1 block' : `${written(value)} ${unit}`)

// A floor is a grid of places as large as a block, so that blocks can lie there without covering each other
const cellOf = ({ columns, rows }, i) => ({
  x: columns > 1 ? (i % columns) / (columns - 1) : 0.5,
  y: rows > 1 ? Math.floor(i / columns) / (rows - 1) : 0.5,
})
const spread = (grid, i, count) => {
  const cells = grid.columns * grid.rows
  return cellOf(grid, count <= cells ? Math.floor(((i + 0.5) * cells) / count) : i % cells)
}
// Of the places, the one farthest from the blocks that lie there
const free = (others, grid = { columns: 5, rows: 3 }) => {
  let best = null
  for (let i = 0; i < grid.columns * grid.rows; i++) {
    const at = cellOf(grid, i)
    const room = Math.min(1.5, ...others.map(b => Math.max(Math.abs(b.x - at.x) * (grid.columns - 1), Math.abs(b.y - at.y) * (grid.rows - 1)))) + Math.random() * 0.1
    if (!best || room > best.room) best = { ...at, room }
  }
  return { x: best.x, y: best.y }
}

const place = (counts) => Object.entries(counts).flatMap(([at, count]) => Array(count).fill(at)).map((at, id) => ({ id, at, x: 0, y: 0 }))

// The same house as on the laptop: the game starts with the blocks hidden, the playground with all in sight
export const newHouse = (game) => ({
  blocks: place(game ? { living: 6, bath: 3, toybox: 5, rug: 4, garden: 2, tub: 8 } : { living: TOTAL }),
  room: 'living',
  doors: { living: false, bath: false },
  windowOpen: false, rugFolded: false, boxOpen: false, boxOnScale: false, ruler: false, mom: game,
  grids: {}, // the places on the floor of each room, once it has been seen
  measurements: [], formula: [], target: 'toybox', results: { toybox: null, tub: null, total: null },
})

// The value of the formula, or null while it is not complete. It carries the powers of ounces and inches along,
// because only a plain number can be a number of blocks. When different things are added, there is no unit.
const evaluate = (formula) => {
  let i = 0
  const nothing = { value: NaN, unit: null }
  const primary = () => {
    const item = formula[i++]
    if (item?.op === '(') {
      const inside = sum()
      return formula[i++]?.op === ')' ? inside : nothing
    }
    return item && !item.op ? { value: item.value, unit: [item.unit === 'oz' ? 1 : 0, item.unit === 'in' ? 1 : 0] } : nothing
  }
  const quotient = () => {
    let a = primary()
    while (formula[i]?.op === '÷') {
      i++
      const b = primary()
      a = { value: a.value / b.value, unit: a.unit && b.unit && a.unit.map((power, k) => power - b.unit[k]) }
    }
    return a
  }
  const sum = () => {
    let a = quotient()
    while (formula[i]?.op === '+' || formula[i]?.op === '−') {
      const sign = formula[i++].op === '+' ? 1 : -1
      const b = quotient()
      a = { value: a.value + sign * b.value, unit: a.unit && b.unit && String(a.unit) === String(b.unit) ? a.unit : null }
    }
    return a
  }
  const { value, unit } = sum()
  if (!formula.length || i !== formula.length || !Number.isFinite(value)) return { value: null, unit: '' }
  return { value, unit: { '0,0': 'blocks', '1,0': 'oz', '0,1': 'in' }[String(unit)] ?? (unit ? 'other' : 'mixed') }
}
const written = (value) => (Math.abs(value - Math.round(value)) < 1e-6 ? String(Math.round(value)) : value.toFixed(2))

const RESULTS_AND_ROOMS = ['living', 'bath', 'toybox', 'tub']
const RESULTS = { toybox: ['🧸', 'Toybox'], tub: ['🛁', 'Bathtub'], total: ['🎯', 'Total'] }

function Calculator({ house, change, count, now, places, solved, isOld, onClose, say, wrong, setWrong, aim }) {
  const { formula, measurements, target } = house
  const [own, setOwn] = useState(null)
  const { value, unit } = evaluate(formula)
  const typed = formula.some(item => measurements.some(m => m.id === item.id && !m.kind)) // the player answers for its unit
  const add = (item) => { setWrong(''); change(h => ({ ...h, formula: [...h.formula, item] })) }
  const text = formula.map(item => item.op || written(item.value)).join(' ')
  const save = () => {
    const right = Math.abs(value - (target === 'total' ? TOTAL : count(target))) < 0.01
    const used = formula.filter(item => item.id).map(item => measurements.find(m => m.id === item.id)).filter(Boolean)
    // An old measurement beside a new one of the same thing is how one block's share is found, so that is no mistake
    const isStale = (m) => isOld(m) && !used.some(n => n.kind === m.kind && n.unit === m.unit && !isOld(n))
    const old = used.find(isStale)
    if (right && !used.some(m => m.kind)) return setWrong('That is only a number you typed. Find it from what you measured.')
    if (!typed && unit !== 'blocks') {
      return setWrong(unit === 'oz' ? `${written(value)} ounces, not blocks. What does one block weigh?`
        : unit === 'in' ? `${written(value)} inches, not blocks. How far does one block raise it?`
        : unit === 'mixed' ? `Blocks, ounces and inches can’t be added together.${formula.some(item => item.op === '÷') ? ' Brackets?' : ''}` : 'The units don’t give blocks. Check what you divide.')
    }
    // The right number has to come from the right things, or it is luck
    if (right && target === 'total') {
      if (used.some(m => m.kind === 'total')) return setWrong('That is your earlier answer. Count every place again.')
      if (old) return setWrong('It was 28 before a block moved. Count again.')
      const looked = house.doors.living && house.doors.bath && ['toybox', 'tub'].every(kind => measurements.some(m => m.kind === kind))
      if (typed && !looked) return setWrong('28 with a number you typed. Look and measure everywhere first.')
      if (!typed && ['living', 'bath', 'toybox', 'tub', 'rug', 'garden'].some(at => now(at) && !used.some(m => m.kind === at))) return setWrong('28, but a place with blocks is not in your sum.')
    } else if (right && !typed && !used.some(m => m.kind === target || m.kind === 'total')) {
      return setWrong(target === 'toybox' ? 'This says nothing about the toy box. Weigh it.' : 'This says nothing about the tub. Measure the water.')
    }
    // A right account of the places counted so far, with others still to be found, as Feynman's mother has it
    const summed = [...new Set(used.map(m => m.kind))].filter(kind => RESULTS_AND_ROOMS.includes(kind))
    const missing = target === 'total' && value < TOTAL && summed.length > 0 && !typed && !old && !used.some(m => m.kind === 'total')
      && Math.abs(value - summed.reduce((sum, kind) => sum + now(kind), 0)) < 0.01
    // The right number for the moment of a measurement, but a block has moved since: the thinking was right
    const before = !right && target !== 'total' && used.find(m => m.kind === target && isOld(m) && Math.abs(value - m.was) < 0.01)
    if (!right && !before) {
      // A sum that is right for another place isn't a mistake, only in the wrong place
      const fits = Object.keys(RESULTS).find(key => key !== target && Math.abs(value - (key === 'total' ? TOTAL : count(key))) < 0.01
        && (key === 'total' ? new Set(used.map(m => m.kind)).size > 2 : used.some(m => m.kind === key && m.unit !== 'blocks')))
      if (fits) return setWrong(`This fits ${RESULTS[fits].join(' ')}. Tap it below and save it there.`)
      const without = (id) => !typed && !formula.some(item => item.id === id) && used.some(m => m.kind === target && m.unit !== 'blocks')
      if (target === 'toybox' && without('empty')) return setWrong('The box itself has a weight too, also without blocks.')
      if (target === 'tub' && without('base')) return setWrong('There is water in the tub also without blocks.')
      const several = target === 'toybox' && used.find(m => m.kind === 'pad' && m.was > 1 && Math.abs(value * m.was - count('toybox')) < 0.01)
      if (several) return setWrong(`You divided by the weight of ${several.was} blocks. What does one weigh?`)
      const heights = target === 'tub' ? used.filter(m => m.kind === 'tub' && m.unit === 'in').map(m => m.was) : []
      const added = Math.max(...heights) - Math.min(...heights)
      if (added > 1 && Math.abs(value * added - count('tub')) < 0.01) return setWrong(`${added} blocks lie between the two heights. How much does one add?`)
      if (solved(target)) return setWrong('This is not it, but your earlier answer is still right.')
    }
    const name = RESULTS[target][1]
    const number = measurements.filter(m => m.name.startsWith(`${name} #`)).length + 1
    change(h => ({
      ...h, formula: right ? [] : h.formula, results: { ...h.results, [target]: { value, kind: target, was: before ? before.was : count(target), missing, places } },
      measurements: right ? [{ id: Date.now(), name: `${name} #${number}`, value, unit: 'blocks', kind: target, was: count(target) }, ...h.measurements] : h.measurements,
    }))
    if (!right) return setWrong(before ? `${written(value)} was right before a block moved. How many are there now?`
      : old ? `“${old.name}” is old: a block has moved since.`
      : missing ? `${plural(TOTAL - value)} missing. What is not in your sum yet?` : 'Not right yet. Try another formula.')
    say(target === 'total'
      ? `🎉 ${text} = 28. Move a block and count again: it stays 28.`
      : `✅ ${name}: ${written(value)}. You counted them without looking.`)
    onClose()
  }
  const addOwn = (e) => {
    e.preventDefault()
    const number = parseFloat(own.value)
    if (Number.isNaN(number)) return
    change(h => ({ ...h, measurements: [{ id: Date.now(), name: own.name || 'My measurement', value: number, unit: own.unit }, ...h.measurements] }))
    setOwn(null)
  }
  const chip = (m) => (
    <button key={m.id} className="fh-measure" onClick={() => add({ value: m.value, unit: m.unit, id: m.id })}>
      <span>{m.name}{isOld(m) && <i> old</i>}</span><b>{withUnit(m.value, m.unit)}</b>
    </button>
  )

  return (
    <div className="fh-calculator" role="dialog" aria-label="Calculator">
      <div className="fh-sum">
        <div className="fh-display">
          <p>{text || 'Tap measurements and signs'}</p>
          <div><p className="out" role="status">{wrong}</p><b>{value === null ? '--' : `= ${written(value)}${!typed && (unit === 'oz' || unit === 'in') ? ` ${unit}` : ''}`}</b></div>
        </div>
        <div className="fh-signs">
          {['(', ')', '+', '−', '÷'].map(op => <button key={op} onClick={() => add({ op })}>{op}</button>)}
          <button className="ph-stop" aria-label="Delete the last" disabled={!formula.length} onClick={() => change(h => ({ ...h, formula: h.formula.slice(0, -1) }))}>⌫</button>
          <button className="ph-stop" aria-label="Delete all" disabled={!formula.length} onClick={() => { setWrong(''); change(h => ({ ...h, formula: [] })) }}>C</button>
        </div>
        <Tabs label="Calculate for" value={target} onChange={aim} options={Object.entries(RESULTS).map(([key, [icon, name]]) => [key, `${icon} ${name}`, '#c4b5fd'])} />
        <div className="ph-row">
          <button className="ph-go" disabled={value === null} onClick={save}>💾 Save as {RESULTS[target][1]}</button>
          <button className="ph-fit" onClick={onClose}>Close</button>
        </div>
      </div>
      <div className="fh-log">
        <p>Known</p>
        {KNOWN.map(chip)}
        <p>Measured</p>
        {measurements.length ? measurements.map(chip) : <small>Nothing yet. Tap 🛋️ or 🚿 at the top to save the blocks you see, and 💾 at the scale or the ruler.</small>}
        {own ? (
          <form onSubmit={addOwn}>
            <input value={own.name} onChange={(e) => setOwn({ ...own, name: e.target.value })} placeholder="Name" aria-label="Name" />
            <input value={own.value} onChange={(e) => setOwn({ ...own, value: e.target.value })} placeholder="0" inputMode="decimal" aria-label="Value" />
            <select value={own.unit} onChange={(e) => setOwn({ ...own, unit: e.target.value })} aria-label="Unit">
              {['blocks', 'oz', 'in'].map(unit => <option key={unit}>{unit}</option>)}
            </select>
            <button className="ph-go" disabled={Number.isNaN(parseFloat(own.value))}>Add</button>
          </form>
        ) : (
          <div className="ph-row">
            <button onClick={() => setOwn({ name: '', value: '', unit: 'blocks' })}>+ My own</button>
            {measurements.length > 0 && <button onClick={() => { setWrong(''); change(h => ({ ...h, measurements: [], formula: [] })) }}>Clear all</button>}
          </div>
        )}
      </div>
    </div>
  )
}

// Feynman's blocks on a phone. The point is that the number is always 28, also when most blocks can't be seen:
// some are counted, the others are found by weighing and measuring. The account of all of them stays on top of
// whichever room is open. One room fills the screen, so that a block is as large as a fingertip.
export default function FeynmanHouse({ game, house, setHouse, onBack }) {
  const floorRef = useRef(null)
  const stageRef = useRef(null)
  const pressed = useRef(null)
  const [drag, setDrag] = useState(null)
  const [calculating, setCalculating] = useState(false)
  const [wrong, setWrong] = useState('') // what the calculator says about the last sum
  const [message, setMessage] = useState(house.doors.living || house.doors.bath
    ? 'Everything is as you left it.'
    : game ? 'Dennis has hidden his 28 blocks. Open a door and look around.' : 'You are Dennis. Open the door and hide some blocks.')
  const [sure, setSure] = useState(false)
  const { room, doors, blocks, measurements, results } = house
  const open = doors[room]
  const change = setHouse
  const count = (at) => blocks.filter(b => b.at === at).length
  const onPad = blocks.filter(b => b.at === 'pad').length
  const weight = house.boxOnScale ? EMPTY_BOX + count('toybox') * BLOCK_WEIGHT : onPad * BLOCK_WEIGHT
  const level = BASE_LEVEL + count('tub') * BLOCK_LEVEL
  const seen = { living: count('living') + onPad, bath: count('bath') }

  // How many blocks a measurement was about. When that has changed since, the measurement is old.
  const now = (kind) => ({ living: seen.living, bath: seen.bath, pad: onPad }[kind] ?? count(kind))
  const isOld = (m) => !!m.kind && m.kind !== 'total' && m.kind !== 'pad' && now(m.kind) !== m.was

  // Where all blocks are. When one has moved, the total has to be counted again, although it stays 28.
  const places = [seen.living, seen.bath, count('toybox'), count('tub'), count('rug'), count('garden')].join()

  const save = (name, value, unit, kind) => {
    const first = !measurements.some(m => m.kind === kind)
    change(h => ({ ...h, measurements: [{ id: Date.now(), name, value, unit, kind, was: now(kind) }, ...h.measurements] }))
    const next = !first ? ''
      : kind === 'toybox' && !measurements.some(m => m.kind === 'pad') ? ' What does one block weigh?'
      : kind !== 'tub' ? ''
      : count('tub') < TUB_HOLDS ? ' How far does one more block raise it?'
      : game ? ' The tub is full: Reset, and measure before you add blocks.' : ' How far does it fall when Dennis takes one out?'
    setMessage(`💾 ${name}: ${withUnit(value, unit)}, saved for the calculator.${next}`)
  }
  const put = (id, at, where = {}) => change(h => ({ ...h, blocks: h.blocks.map(b => (b.id === id ? { ...b, at, ...where } : b)) }))
  const freePlace = (to) => free(blocks.filter(b => b.at === to), house.grids[to])
  const takeOut = (from, id = blocks.filter(b => b.at === from).pop()?.id) => {
    if (id === undefined) return
    const to = from === 'tub' ? 'bath' : 'living'
    put(id, to, freePlace(to))
    setMessage(`On the floor, and counted. Tap ${to === 'bath' ? '🚿' : '🛋️'} at the top to save the count.`)
  }

  const blockSize = () => parseFloat(getComputedStyle(stageRef.current).getPropertyValue('--block')) * 16

  // Which parts of the room are at one of the points: the middle of what was dragged, or the finger that dragged it
  const under = (...points) => [...stageRef.current.querySelectorAll('[data-drop]')].filter(el => {
    const r = el.getBoundingClientRect()
    return points.some(([x, y]) => x >= r.left - 6 && x <= r.right + 6 && y >= r.top - 6 && y <= r.bottom + 6)
  }).map(el => el.dataset.drop)

  const dropBlock = (id, middle, finger) => {
    const [x, y] = middle
    const target = under(middle)[0] ?? under(finger)[0]
    if (target === 'toybox') {
      if (house.boxOpen) { put(id, 'toybox'); return setMessage('In the toy box. Close it and nobody can see it.') }
      return setMessage(game ? 'The toy box is locked. You can only weigh it.' : 'The toy box is closed. Tap it to open it.')
    }
    if (target === 'garden') {
      if (house.windowOpen) { put(id, 'garden'); return setMessage('Out of the window, into the garden.') }
      return setMessage('The window is closed. Tap it to open it.')
    }
    if (target === 'rug') {
      if (!house.rugFolded) { put(id, 'rug'); return setMessage('Under the rug. It bulges a little.') }
      return setMessage('Unfold the rug first: tap it.')
    }
    if (target === 'pad') {
      if (house.boxOnScale) return setMessage('The toy box is on the scale. Drag it off first.')
      if (onPad >= PAD_HOLDS && blocks.find(b => b.id === id).at !== 'pad') return setMessage(`The scale holds ${PAD_HOLDS} blocks at a time.`)
      put(id, 'pad')
      return setMessage('Tap 💾 on the scale to keep the weight.')
    }
    if (target === 'tub') {
      if (count('tub') >= TUB_HOLDS) {
        // Without two levels, what one block adds can't be found any more
        const levels = new Set(measurements.filter(m => m.kind === 'tub').map(m => m.value))
        return setMessage(`The tub is full to the rim.${!game || levels.size > 1 ? '' : levels.size && !levels.has(level) ? ' Save this height too. How many blocks did you add?' : ' Reset, and measure before you add blocks.'}`)
      }
      put(id, 'tub')
      return setMessage('Splash! It is gone in the dirty water, but the water rose.')
    }
    if (target === 'door') {
      if (!doors[other(room)]) return setMessage(`The door of the ${ROOMS[other(room)].slice(3).trim().toLowerCase()} is closed. Open it first.`)
      put(id, other(room), freePlace(other(room)))
      return setMessage(`The block is now in the ${ROOMS[other(room)].slice(3).trim().toLowerCase()}.`)
    }
    if (onPad === 1 && blocks.find(b => b.id === id).at === 'pad') setMessage('The scale is free again.')
    const floor = floorRef.current.getBoundingClientRect()
    const size = blockSize()
    put(id, room, {
      x: Math.max(0, Math.min(1, (x - floor.left - size / 2) / (floor.width - size))),
      y: Math.max(0, Math.min(1, (y - floor.top - size / 2) / (floor.height - size))),
    })
  }
  const dropBox = (middle, finger) => {
    const over = under(middle, finger).includes('pad')
    const onScale = over && !onPad
    if (over && onPad) return setMessage('There is a block on the scale. Take it off first.')
    if (onScale !== house.boxOnScale) change(h => ({ ...h, boxOnScale: onScale }))
    if (onScale) setMessage('The box and what is in it. Tap 💾 to keep the weight.')
    else if (house.boxOnScale) setMessage('The toy box is back in its place.')
  }
  const dropRuler = (middle, finger) => {
    const inTub = under(middle, finger).includes('tub')
    change(h => ({ ...h, ruler: inTub }))
    if (inTub) setMessage('The height of the water. Tap 💾 to keep it.')
    else if (house.ruler) setMessage('The ruler is out of the tub.')
  }

  // A finger that moves drags; one that stays is a tap
  const grab = (kind, onDrop, onTap, id) => ({
    onPointerDown: (e) => {
      e.stopPropagation()
      e.currentTarget.setPointerCapture(e.pointerId)
      const r = e.currentTarget.getBoundingClientRect()
      setDrag({ kind, id, dx: 0, dy: 0, x0: e.clientX, y0: e.clientY, cx: r.left + r.width / 2 - e.clientX, cy: r.top + r.height / 2 - e.clientY, moved: false })
    },
    onPointerMove: (e) => {
      const { clientX, clientY } = e
      setDrag(d => (d ? { ...d, dx: clientX - d.x0, dy: clientY - d.y0, moved: d.moved || Math.hypot(clientX - d.x0, clientY - d.y0) > 6 } : d))
    },
    onPointerUp: (e) => {
      if (!drag) return // it went down on something else, such as a block in the open box
      if (drag?.moved) onDrop([e.clientX + drag.cx, e.clientY + drag.cy], [e.clientX, e.clientY])
      else onTap?.()
      setDrag(null)
    },
    onPointerCancel: () => setDrag(null),
    style: drag && drag.kind === kind && drag.id === id && drag.moved ? { transform: `translate(${drag.dx}px, ${drag.dy}px)`, zIndex: 20 } : undefined,
    'data-held': drag?.kind === kind && drag.id === id ? '' : undefined,
  })

  const block = (b) => {
    const { style, ...hands } = grab('block', (middle, finger) => dropBlock(b.id, middle, finger), undefined, b.id)
    const at = b.at === 'pad' ? {} : { left: `calc(${b.x} * (100% - var(--block)))`, top: `calc(${b.y} * (100% - var(--block)))` }
    return <div key={b.id} className="fh-block" aria-label={`Block ${b.id + 1}`} {...hands} style={{ ...at, ...style }}>{b.id + 1}</div>
  }
  const small = (from) => blocks.filter(b => b.at === from).map(b => (
    <button key={b.id} className="fh-small" aria-label="Take the block out"
      onPointerDown={() => { pressed.current = b.id }}
      onClick={(e) => {
        e.stopPropagation()
        // Not for a touch that began on something else, such as the box that it opened
        if (e.detail === 0 || pressed.current === b.id) takeOut(from, b.id)
        pressed.current = null
      }}
    >{b.id + 1}</button>
  ))
  const openDoor = () => {
    change(h => ({ ...h, doors: { ...h.doors, [room]: true } }))
    setMessage(game
      ? room === 'living' ? 'Look under the rug and out of the window. Weigh the toy box.' : 'Blocks may be in the dirty water. Drag the ruler to the tub.'
      : room === 'living' ? 'Drag blocks into the toy box, under the rug, out of the window or to the bathroom.' : 'Drag blocks into the tub, and the ruler too.')
  }
  const go = (to) => {
    change(h => ({ ...h, room: to }))
    setDrag(null)
    if (to !== room) {
      setMessage(!doors[to] ? 'Open the door to count the blocks inside.'
        : seen[to] ? `${plural(seen[to])} in sight here. Tap ${to === 'bath' ? '🚿' : '🛋️'} at the top to save the count.` : 'No blocks in sight here.')
    }
  }
  // While blocks lie in the open, only the title covers them again, so that a finger beside a block does nothing
  const beside = (e, at) => count(at) > 0 && !e.target.closest('span')

  const account = [
    ['living', '🛋️', doors.living ? seen.living : null, null, 'Seen in living room'],
    ['bath', '🚿', doors.bath ? seen.bath : null, null, 'Seen in bathroom'],
    ['toybox', '🧸', results.toybox?.value ?? null, count('toybox'), 'Toybox'],
    ['tub', '🛁', results.tub?.value ?? null, count('tub'), 'Bathtub'],
    ['total', '🎯', results.total?.value ?? null, TOTAL, 'Total'],
  ]
  const solved = (key) => {
    const result = results[key]
    return !!result && Math.abs(result.value - (key === 'total' ? TOTAL : count(key))) < 0.01 && (key !== 'total' || result.places === places)
  }
  const aim = (target) => { change(h => ({ ...h, target })); setWrong('') }
  // Another target, chosen at the top, starts afresh after a wrong sum
  const calculate = (target) => {
    if (target !== house.target) { if (wrong) change(h => ({ ...h, formula: [] })); aim(target) }
    setCalculating(true)
  }
  // The calculator opens for what is not found yet, first for the room where the player is
  const next = () => ((room === 'bath' ? ['tub', 'toybox'] : ['toybox', 'tub']).find(key => !solved(key) && measurements.some(m => m.kind === key))) || (solved('toybox') && solved('tub') ? 'total' : house.target)

  useEffect(() => { window.scrollTo(0, 0) }, [])

  const packed = room === 'bath' && count('bath') > 8

  // When a floor is seen for the first time, or has another shape because the phone was turned, its blocks are laid out
  useLayoutEffect(() => {
    const layOut = () => {
      const floor = floorRef.current
      if (!floor) return
      const size = blockSize() + 1
      const grid = { columns: Math.max(1, Math.floor((floor.clientWidth + 1) / size)), rows: Math.max(1, Math.floor((floor.clientHeight + 1) / size)) }
      change(h => {
        const old = h.grids[room]
        if (old && old.columns === grid.columns && old.rows === grid.rows) return h
        const here = h.blocks.filter(b => b.at === room)
        return {
          ...h, grids: { ...h.grids, [room]: grid },
          blocks: h.blocks.map(b => (b.at === room ? { ...b, ...spread(grid, here.indexOf(b), here.length) } : b)),
        }
      })
    }
    layOut()
    window.addEventListener('resize', layOut)
    return () => window.removeEventListener('resize', layOut)
  }, [room, open, packed]) // eslint-disable-line react-hooks/exhaustive-deps

  // Blocks in a hiding place are as large as they can be with all of them in sight
  useLayoutEffect(() => {
    stageRef.current.querySelectorAll('.fh-fit').forEach((box) => {
      const { clientWidth: w, clientHeight: h, childElementCount: n } = box
      let size = 28
      while (size > 8 && Math.floor((w + 2) / (size + 2)) * Math.floor((h + 2) / (size + 2)) < n) size--
      box.style.setProperty('--small', `${size}px`)
    })
  })
  const uncover = (key, at, words) => {
    change(h => ({ ...h, [key]: !h[key] }))
    if (house[key]) setMessage(key === 'rugFolded' ? 'The rug lies on the floor again.' : 'The window is closed again.')
    else setMessage(count(at) ? `${plural(count(at))} ${words}! ${count(at) === 1 ? 'Tap it to bring it in, so that it is' : 'Tap them to bring them in, so that they are'} counted.` : 'Nothing here.')
  }

  return (
    <div className={`ph ph-feynman fh ${!game && room === 'living' ? 'many' : ''} ${packed ? 'packed' : ''}`} ref={stageRef}>
      <div className="fh-account">
        {account.map(([key, icon, value, truth, label]) => (
          <button
            key={key} className={`${truth === null ? 'counted' : 'found'} ${key === 'total' && value === TOTAL && results.total.places === places ? 'won' : ''}`} aria-label={label}
            onClick={() => {
              if (truth !== null) return calculate(key)
              if (value === null) { go(key); return setMessage('Open the door to count the blocks inside.') }
              return save(label, value, 'blocks', key)
            }}
          >
            <small>{icon}{truth === null ? <i> seen</i> : key === 'total' ? ' of 28' : ''}</small>
            <b>{value === null ? (truth === null ? '--' : '?') : written(value)}{truth !== null && value !== null && (results[key].missing ? '' : isOld(results[key]) ? <i> old</i> : key === 'total' && value === TOTAL && results.total.places !== places ? <i>?</i> : Math.abs(value - truth) < 0.01 ? ' ✅' : ' ❌')}</b>
          </button>
        ))}
      </div>

      <div className="fh-doors">
        <Tabs label="Room" value={room} onChange={go} options={Object.keys(ROOMS).map(key => [key, `${ROOMS[key]}${doors[key] ? '' : ' 🔒'}`, '#fde68a'])} />
      </div>

      <div className={`fh-room ${room} ${open ? '' : 'closed'}`}>
        {!open && <button className="fh-open" onClick={openDoor}><span>🔒 Door Closed</span>🚪 Open door</button>}

        {open && room === 'living' && (
          <>
            <div data-drop="garden" role="button" aria-label={house.windowOpen ? 'Close the window' : 'Open the window'} className={`fh-garden ${house.windowOpen ? 'open' : ''}`} onClick={(e) => (house.windowOpen && beside(e, 'garden') ? null : uncover('windowOpen', 'garden', 'in the garden'))}>
              <span>{house.windowOpen ? '🌿 Garden ✕' : '🪟 Open window'}</span>
              {house.windowOpen && <div className="fh-fit">{small('garden')}</div>}
            </div>
            <div data-drop="rug" role="button" aria-label={house.rugFolded ? 'Unfold the rug' : 'Look under the rug'} className={`fh-rug ${house.rugFolded ? 'folded' : ''}`} onClick={(e) => (house.rugFolded && beside(e, 'rug') ? null : uncover('rugFolded', 'rug', 'under the rug'))}>
              <span>{house.rugFolded ? 'Unfold the rug' : '🧹 Look under rug'}</span>
              {house.rugFolded ? <div className="fh-fit">{small('rug')}</div> : <div className="fh-fit fh-bulges">{blocks.filter(b => b.at === 'rug').map(b => <i key={b.id} />)}</div>}
            </div>
            <div className="fh-scale">
              <p><b>{weight.toFixed(2)}</b> oz</p>
              <div data-drop="pad" className="fh-pad">{!house.boxOnScale && !onPad && <span>Scale</span>}{blocks.filter(b => b.at === 'pad').map(block)}</div>
              <button disabled={!weight} onClick={() => save(house.boxOnScale ? 'Toy box on scale' : `${plural(onPad)} on scale`, weight, 'oz', house.boxOnScale ? 'toybox' : 'pad')}>💾 Save</button>
            </div>
            <div data-drop="door" role="button" className="fh-way" onClick={() => go('bath')}>🚪 Bathroom</div>
          </>
        )}

        {open && room === 'bath' && (
          <>
            <div data-drop="tub" className="fh-tub" onClick={() => (house.mom ? setMessage('The water is too dirty to see or reach the blocks. Measure its height.') : takeOut('tub'))}>
              <div className="fh-water" style={{ height: `${(level / 9) * 100}%` }} />
              <span>🛁 Bathtub</span>
              <button
                className="fh-who" onClick={(e) => { e.stopPropagation(); if (game) return; change(h => ({ ...h, mom: !h.mom })); setMessage(house.mom ? 'You are Dennis: tap the water to take a block out.' : 'You are Mom: the water is too dirty to see or reach the blocks.') }}
                aria-label={house.mom ? 'You are Mom' : 'You are Dennis'}
              >{house.mom ? '👩 Mom' : '👦 Dennis'}{game && <i> (locked)</i>}</button>
            </div>
            <div className={`fh-ruler ${house.ruler ? 'in' : ''}`} {...grab('ruler', dropRuler, () => setMessage(house.ruler ? 'Tap 💾 to keep the height of the water.' : 'Drag the ruler to the tub.'))}>
              <p><b>{house.ruler ? level.toFixed(2) : '0.00'}</b> inches</p>
              <div className="fh-inches">
                {house.ruler && <div style={{ height: `${(level / 9) * 100}%` }} />}
                {Array.from({ length: 35 }, (_, i) => i + 1).map(i => (
                  <i key={i} className={i % 4 ? '' : 'full'} style={{ bottom: `${(i / 36) * 100}%` }}>{i % 4 ? '' : i / 4}</i>
                ))}
              </div>
            </div>
            <button className="fh-saveruler" disabled={!house.ruler} onClick={() => save(`Water level ${measurements.filter(m => m.name.startsWith('Water level')).length + 1}`, level, 'in', 'tub')}>💾 Save</button>
            <div data-drop="door" role="button" className="fh-way" onClick={() => go('living')}>🚪 Living Room</div>
          </>
        )}

        {open && (
          <div ref={floorRef} className="fh-floor">{blocks.filter(b => b.at === room).map(block)}</div>
        )}
        {open && room === 'living' && (
          <div
            data-drop="toybox" className={`fh-box ${house.boxOpen ? 'open' : ''} ${house.boxOnScale ? 'weighed' : ''}`}
            {...grab('box', dropBox, () => {
              if (game) return setMessage(house.boxOnScale ? 'Tap 💾 to keep the weight.' : 'The toy box is locked. Drag it to the scale to weigh it.')
              setMessage(house.boxOpen ? 'Closed. Only its weight tells how many are inside.' : 'The box is open. Drag blocks into it.')
              return change(h => ({ ...h, boxOpen: !h.boxOpen }))
            })}
          >
            {house.boxOpen
              ? <div className="fh-inside fh-fit" onPointerDown={(e) => e.target !== e.currentTarget && e.stopPropagation()}>{small('toybox')}</div>
              : <em>📦</em>}
            {house.boxOpen ? <button className="fh-close">🔒 Close</button> : <span>Toy Box 🔒</span>}
          </div>
        )}
      </div>

      <p className="fh-message" role="status">{message}</p>

      <div className="fh-tools">
        <button className="ph-violet" onClick={() => calculate(house.formula.length ? house.target : next())}>🧮 Calculator{measurements.length ? ` (${measurements.length})` : ''}</button>
        <button
          className={`ph-fit ${sure ? 'ph-stop' : ''}`} onBlur={() => setSure(false)}
          onClick={() => {
            if (!sure) return setSure(true)
            setSure(false); setHouse(newHouse(game)); setMessage('A new day. The doors are closed again.')
          }}
        >{sure ? 'Sure?' : '↺ Reset'}</button>
        <button className="ph-fit" onClick={onBack}>{game ? 'Rules' : 'Guide'}</button>
      </div>

      {calculating && <Calculator house={house} change={change} count={count} now={now} places={places} solved={solved} isOld={isOld} say={setMessage} wrong={wrong} setWrong={setWrong} aim={aim} onClose={() => setCalculating(false)} />}
    </div>
  )
}
