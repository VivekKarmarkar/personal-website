import { Stage, Slide, Tabs } from '../../components/phone/PhoneParts'
import './MatrixPhone.css'

const AXES = [['x', 'X', '#ff6b6b'], ['y', 'Y', '#4ade80'], ['z', 'Z', '#7d9bff']]
const MODES = [['identity', 'Identity'], ['rotation', 'Rotation'], ['uniform', 'Uniform'], ['nonuniform', 'Non-uniform']]

// Matrix Transforms on a phone. The point is that nine numbers are a motion of space: the ball, the slider under
// the finger and the matrix are always on the screen together, and the numbers that the slider moves stand out.
export default function MatrixPhone({
  viewRef, matrix, mode, setMode, axis, setAxis, angle, setAngle, uniformScale, setUniformScale, scales, reset,
}) {
  // Which entries this kind of matrix changes
  const moves = (row, column) => {
    if (mode === 'rotation') return AXES[row][0] !== axis && AXES[column][0] !== axis
    return mode !== 'identity' && row === column
  }
  const colorOf = (row) => (mode === 'nonuniform' ? AXES[row][2] : '#22d3ee')

  // Under a finger the slider holds on at every 45°, where the matrix is easiest to read
  const turn = (value) => {
    const near = Math.round(value / 45) * 45
    setAngle(Math.abs(value - near) <= 3 && Math.abs(value - angle) > 1 ? near : value)
  }

  const view = (
    <>
      <div ref={viewRef} className="mx-view" />
      <button className="mx-reset" onClick={reset}>Reset</button>
      <p className="mx-hint">Follow the yellow patch · Drag to look around</p>
    </>
  )
  const panel = (
    <>
      <Tabs label="Transform" options={MODES} value={mode} onChange={setMode} />
      <div className={`mx-work ${mode}`}>
        <div className="mx-sliders">
          {mode === 'identity' && <p>The identity leaves every point where it is. Choose a transform.</p>}
          {mode === 'rotation' && (
            <>
              <Tabs label="Axis" options={AXES} value={axis} onChange={setAxis} />
              <Slide label="Angle" show={`${angle}°`} color="#22d3ee" min="0" max="360" value={angle} onChange={turn} />
            </>
          )}
          {mode === 'uniform' && (
            <>
              <p>The same number on all three axes: the ball stays a ball.</p>
              <Slide label="Scale" show={uniformScale.toFixed(1)} color="#22d3ee" min="0.1" max="3" step="0.1" value={uniformScale} onChange={setUniformScale} />
            </>
          )}
          {mode === 'nonuniform' && AXES.map(([key, name, color], i) => (
            <Slide key={key} label={name} show={scales[i][0].toFixed(1)} color={color} min="0.1" max="3" step="0.1" value={scales[i][0]} onChange={scales[i][1]} />
          ))}
        </div>
        <div className="mx-matrix" aria-label="Matrix">
          {matrix.flatMap((row, i) => row.map((value, j) => (
            <span key={`${i}${j}`} style={moves(i, j) ? { color: colorOf(i), fontWeight: 700 } : undefined}>
              {(Math.abs(value) < 0.005 ? 0 : value).toFixed(2)}
            </span>
          )))}
        </div>
      </div>
    </>
  )
  return <Stage name="matrix" view={view} panel={panel} />
}
