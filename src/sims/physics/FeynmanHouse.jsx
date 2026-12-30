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

// Places on the floor, so that a block lands where it can be seen and taken. A little disorder is kept.
const spot = (index, count) => {
  const wide = window.matchMedia('(orientation: landscape)').matches
  const columns = count > 15 ? (wide ? 6 : 10) : count > 8 ? 5 : 4
  const rows = Math.ceil(count / columns)
  const jitter = () => count > 15 ? 0 : (Math.random() - 0.5) * 0.08
  return {
    x: Math.max(0, Math.min(1, (index % columns) / (columns - 1) + jitter())),
    y: Math.max(0, Math.min(1, (rows > 1 ? Math.floor(index / columns) / (rows - 1) : 0.4) + jitter())),
  }
}
// A free place on the floor: of many, the one farthest from the blocks that lie there
const free = (others, ratio = 2) => {
  let best = null
  for (let i = 0; i < 200; i++) {
    const at = { x: Math.random(), y: Math.random() }
    const room = Math.min(9, ...others.map(b => Math.max(Math.abs(b.x - at.x) * ratio, Math.abs(b.y - at.y))))
    if (!best || room > best.room) best = { ...at, room }
  }
  return { x: best.x, y: best.y }
}

const place = (counts) => {
  let id = 0
  return Object.entries(counts).flatMap(([at, count]) => Array.from({ length: count }, (_, i) => ({ id: id++, at, ...spot(i, count) })))
}

// The same house as on the laptop: the game starts with the blocks hidden, the playground with all in sight
export const newHouse = (game) => ({
  blocks: place(game ? { living: 6, bath: 3, toybox: 5, rug: 4, garden: 2, tub: 8 } : { living: TOTAL }),
  room: 'living',
  doors: { living: false, bath: false },
  windowOpen: false, rugFolded: false, boxOpen: false, boxOnScale: false, ruler: false, mom: game,
  measurements: [], formula: [], target: 'toybox', results: { toybox: null, tub: null, total: null },
})

// The value of the formula, or null while it is not complete
const evaluate = (formula) => {
  let i = 0
  const primary = () => {
    const item = formula[i++]
    if (item?.op === '(') {
      const value = sum()
      return formula[i++]?.op === ')' ? value : NaN
    }
    return item && !item.op ? item.value : NaN
  }
  const quotient = () => {
    let value = primary()
    while (formula[i]?.op === '÷') { i++; value /= primary() }
    return value
  }
  const sum = () => {
    let value = quotient()
    while (formula[i]?.op === '+' || formula[i]?.op === '−') value = formula[i++].op === '+' ? value + quotient() : value - quotient()
    return value
  }
  const value = sum()
  return formula.length && i === formula.length && Number.isFinite(value) ? value : null
}
const written = (value) => (Number.isInteger(value) ? String(value) : value.toFixed(2))

const RESULTS = { toybox: ['🧸', 'Toybox'], tub: ['🛁', 'Bathtub'], total: ['🎯', 'Total'] }

function Calculator({ house, change, count, isOld, onClose, say }) {
  const { formula, measurements, target } = house
  const [own, setOwn] = useState(null)
  const [wrong, setWrong] = useState('')
  const value = evaluate(formula)
  const add = (item) => { setWrong(''); change(h => ({ ...h, formula: [...h.formula, item] })) }
  const text = formula.map(item => item.op || written(item.value)).join(' ')
  const save = () => {
    const right = Math.abs(value - (target === 'total' ? TOTAL : count(target))) < 0.01
    const used = formula.filter(item => item.id).map(item => measurements.find(m => m.id === item.id)).filter(Boolean)
    const old = used.find(isOld)
    if (target === 'total' && right && !used.some(m => m.kind)) return setWrong('28 it is, but only a number you typed. Find it from what you saw and measured.')
    const name = RESULTS[target][1]
    const number = measurements.filter(m => m.name.startsWith(`${name} #`)).length + 1
    change(h => ({
      ...h, formula: right ? [] : h.formula, results: { ...h.results, [target]: { value, kind: target, was: count(target) } },
      measurements: [{ id: Date.now(), name: `${name} #${number}`, value, unit: 'blocks', kind: target, was: count(target) }, ...h.measurements],
    }))
    if (!right) return setWrong(old ? `A block moved after you saved “${old.name}”. Measure it again.` : 'Not right yet. Try another formula.')
    say(target === 'total'
      ? `🎉 ${text} = 28. Wherever the blocks are, their number stays the same.`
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
    <button key={m.id} className="fh-measure" onClick={() => add({ value: m.value, id: m.id })}>
      <span>{m.name}{isOld(m) && <i> old</i>}</span><b>{written(m.value)} {m.unit}</b>
    </button>
  )

  return (
    <div className="fh-calculator" role="dialog" aria-label="Calculator">
      <div className="fh-sum">
        <div className="fh-display">
          <p>{text || 'Tap measurements and signs'}</p>
          <b>{value === null ? '--' : `= ${written(value)}`}{wrong && ' ❌'}</b>
          {wrong && <p className="out" role="status">{wrong}</p>}
        </div>
        <div className="fh-signs">
          {['(', ')', '+', '−', '÷'].map(op => <button key={op} onClick={() => add({ op })}>{op}</button>)}
          <button className="ph-stop" aria-label="Delete the last" disabled={!formula.length} onClick={() => change(h => ({ ...h, formula: h.formula.slice(0, -1) }))}>⌫</button>
          <button className="ph-stop" aria-label="Delete all" disabled={!formula.length} onClick={() => { setWrong(''); change(h => ({ ...h, formula: [] })) }}>C</button>
        </div>
        <Tabs label="Calculate for" value={target} onChange={(key) => { change(h => ({ ...h, target: key, formula: wrong ? [] : h.formula })); setWrong('') }} options={Object.entries(RESULTS).map(([key, [icon, name]]) => [key, `${icon} ${name}`, '#c4b5fd'])} />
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
            <button className="ph-go">Add</button>
          </form>
        ) : (
          <div className="ph-row">
            <button onClick={() => setOwn({ name: '', value: '', unit: 'blocks' })}>+ My own</button>
            {measurements.length > 0 && <button onClick={() => change(h => ({ ...h, measurements: [] }))}>Clear all</button>}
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
  const [drag, setDrag] = useState(null)
  const [calculating, setCalculating] = useState(false)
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

  const save = (name, value, unit, kind) => {
    const first = !measurements.some(m => m.kind === kind)
    change(h => ({ ...h, measurements: [{ id: Date.now(), name, value, unit, kind, was: now(kind) }, ...h.measurements] }))
    const next = !first ? ''
      : kind === 'toybox' && !measurements.some(m => m.kind === 'pad') ? ' What does one block weigh?'
      : kind === 'tub' ? ' How far does one more block raise it?' : ''
    setMessage(`💾 ${name}: ${written(value)} ${unit}, saved for the calculator.${next}`)
  }
  const put = (id, at, where = {}) => change(h => ({ ...h, blocks: h.blocks.map(b => (b.id === id ? { ...b, at, ...where } : b)) }))
  const place = (to) => {
    const floor = to === room && floorRef.current
    return free(blocks.filter(b => b.at === to), floor ? (floor.clientWidth - 34) / (floor.clientHeight - 34) : 2)
  }
  const takeOut = (from, id = blocks.filter(b => b.at === from).pop()?.id) => {
    if (id === undefined) return
    const to = from === 'tub' ? 'bath' : 'living'
    put(id, to, place(to))
    setMessage(`On the floor, and counted. Tap ${to === 'bath' ? '🚿' : '🛋️'} at the top to save the count.`)
  }

  // Which part of the room is under the finger
  const under = (x, y) => [...stageRef.current.querySelectorAll('[data-drop]')].find(el => {
    const r = el.getBoundingClientRect()
    return x >= r.left - 6 && x <= r.right + 6 && y >= r.top - 6 && y <= r.bottom + 6
  })?.dataset.drop

  const dropBlock = (id, x, y) => {
    const target = under(x, y)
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
      if (count('tub') >= TUB_HOLDS) return setMessage('The tub is full to the rim.')
      put(id, 'tub')
      return setMessage('Splash! It is gone in the dirty water, but the water rose.')
    }
    if (target === 'door') {
      if (!doors[other(room)]) return setMessage(`The door of the ${ROOMS[other(room)].slice(3).trim().toLowerCase()} is closed. Open it first.`)
      put(id, other(room), place(other(room)))
      return setMessage(`The block is now in the ${ROOMS[other(room)].slice(3).trim().toLowerCase()}.`)
    }
    const floor = floorRef.current.getBoundingClientRect()
    const size = parseFloat(getComputedStyle(stageRef.current).getPropertyValue('--block')) * 16
    put(id, room, {
      x: Math.max(0, Math.min(1, (x - floor.left - size / 2) / (floor.width - size))),
      y: Math.max(0, Math.min(1, (y - floor.top - size / 2) / (floor.height - size))),
    })
  }
  const dropBox = (x, y) => {
    const onScale = under(x, y) === 'pad' && !onPad
    if (under(x, y) === 'pad' && onPad) return setMessage('There is a block on the scale. Take it off first.')
    if (onScale !== house.boxOnScale) change(h => ({ ...h, boxOnScale: onScale }))
    if (onScale) setMessage('The box and what is in it. Tap 💾 to keep the weight.')
  }
  const dropRuler = (x, y) => {
    const inTub = under(x, y) === 'tub'
    change(h => ({ ...h, ruler: inTub }))
    if (inTub) setMessage('The height of the water. Tap 💾 to keep it.')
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
      if (drag?.moved) onDrop(e.clientX + drag.cx, e.clientY + drag.cy)
      else onTap?.()
      setDrag(null)
    },
    onPointerCancel: () => setDrag(null),
    style: drag && drag.kind === kind && drag.id === id && drag.moved ? { transform: `translate(${drag.dx}px, ${drag.dy}px)`, zIndex: 20 } : undefined,
    'data-held': drag?.kind === kind && drag.id === id ? '' : undefined,
  })

  const block = (b) => {
    const { style, ...hands } = grab('block', (x, y) => dropBlock(b.id, x, y), undefined, b.id)
    const at = b.at === 'pad' ? {} : { left: `calc(${b.x} * (100% - var(--block)))`, top: `calc(${b.y} * (100% - var(--block)))` }
    return <div key={b.id} className="fh-block" aria-label={`Block ${b.id + 1}`} {...hands} style={{ ...at, ...style }}>{b.id + 1}</div>
  }
  const small = (from) => blocks.filter(b => b.at === from).map(b => (
    <button key={b.id} className="fh-small" aria-label="Take the block out" onClick={(e) => { e.stopPropagation(); takeOut(from, b.id) }}>{b.id + 1}</button>
  ))
  const openDoor = () => {
    change(h => ({ ...h, doors: { ...h.doors, [room]: true } }))
    setMessage(game
      ? room === 'living' ? 'Look under the rug and out of the window. Weigh the toy box.' : 'Blocks may be in the dirty water. Drag the ruler to the tub.'
      : room === 'living' ? 'Drag blocks into the toy box, under the rug, out of the window or to the bathroom.' : 'Drag blocks into the tub, and the ruler too.')
  }
  const go = (to) => { change(h => ({ ...h, room: to })); setDrag(null) }

  const account = [
    ['living', '🛋️', doors.living ? seen.living : null, null, 'Seen in living room'],
    ['bath', '🚿', doors.bath ? seen.bath : null, null, 'Seen in bathroom'],
    ['toybox', '🧸', results.toybox?.value ?? null, count('toybox'), 'Toybox'],
    ['tub', '🛁', results.tub?.value ?? null, count('tub'), 'Bathtub'],
    ['total', '🎯', results.total?.value ?? null, TOTAL, 'Total'],
  ]
  const calculate = (target) => { change(h => ({ ...h, target })); setCalculating(true) }

  useEffect(() => { window.scrollTo(0, 0) }, [])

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
    if (!house[key]) setMessage(count(at) ? `${plural(count(at))} ${words}! Tap them to bring them in, so that they are counted.` : 'Nothing here.')
  }

  return (
    <div className={`ph ph-feynman fh ${!game && room === 'living' ? 'many' : ''}`} ref={stageRef}>
      <div className="fh-account">
        {account.map(([key, icon, value, truth, label]) => (
          <button
            key={key} className={`${truth === null ? 'counted' : 'found'} ${key === 'total' && value === TOTAL ? 'won' : ''}`} aria-label={label}
            onClick={() => {
              if (truth !== null) return calculate(key)
              if (value === null) { go(key); return setMessage('Open the door to count the blocks inside.') }
              return save(label, value, 'blocks', key)
            }}
          >
            <small>{icon}{truth === null ? <i> seen</i> : key === 'total' ? ' of 28' : ''}</small>
            <b>{value === null ? (truth === null ? '--' : '?') : written(value)}{truth !== null && value !== null && (isOld(results[key]) ? <i> old</i> : Math.abs(value - truth) < 0.01 ? ' ✅' : ' ❌')}</b>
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
            <div data-drop="garden" role="button" aria-label={house.windowOpen ? 'Close the window' : 'Open the window'} className={`fh-garden ${house.windowOpen ? 'open' : ''}`} onClick={() => uncover('windowOpen', 'garden', 'in the garden')}>
              <span>{house.windowOpen ? '🌿 Garden' : '🪟 Open window'}</span>
              {house.windowOpen && <div className="fh-fit">{small('garden')}</div>}
            </div>
            <div data-drop="rug" role="button" aria-label={house.rugFolded ? 'Unfold the rug' : 'Look under the rug'} className={`fh-rug ${house.rugFolded ? 'folded' : ''}`} onClick={() => uncover('rugFolded', 'rug', 'under the rug')}>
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
                className="fh-who" onClick={(e) => { e.stopPropagation(); if (!game) change(h => ({ ...h, mom: !h.mom })) }}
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
              if (game) return setMessage('The toy box is locked. Drag it to the scale to weigh it.')
              return change(h => ({ ...h, boxOpen: !h.boxOpen }))
            })}
          >
            {house.boxOpen
              ? <div className="fh-inside fh-fit" onPointerDown={(e) => e.target !== e.currentTarget && e.stopPropagation()}>{small('toybox')}</div>
              : <em>📦</em>}
            <span>Toy Box {house.boxOpen ? '🔓' : '🔒'}</span>
          </div>
        )}
      </div>

      <p className="fh-message" role="status">{message}</p>

      <div className="fh-tools">
        <button className="ph-violet" onClick={() => setCalculating(true)}>🧮 Calculator{measurements.length ? ` (${measurements.length})` : ''}</button>
        <button
          className={`ph-fit ${sure ? 'ph-stop' : ''}`} onBlur={() => setSure(false)}
          onClick={() => {
            if (!sure) return setSure(true)
            setSure(false); setHouse(newHouse(game)); setMessage('A new day. The doors are closed again.')
          }}
        >{sure ? 'Sure?' : '↺ Reset'}</button>
        <button className="ph-fit" onClick={onBack}>{game ? 'Rules' : 'Guide'}</button>
      </div>

      {calculating && <Calculator house={house} change={change} count={count} isOld={isOld} say={setMessage} onClose={() => setCalculating(false)} />}
    </div>
  )
}
