import PhoneSim from '../../components/PhoneSim'
import ElectrostaticEquilibrium from '../../sims/physics/EarnshawSim'

// A finger is wide, so it takes the charge from a little farther away than the mouse does.
const REACH = 34

const grabCharge = (touch) => {
  const { charge } = touch.target.dataset
  if (!charge) return null
  const rect = touch.target.getBoundingClientRect()
  const [cx, cy] = charge.split(',').map(Number)
  const x = rect.left + cx * rect.width / touch.target.width
  const y = rect.top + cy * rect.height / touch.target.height
  return Math.hypot(touch.clientX - x, touch.clientY - y) < REACH ? { x, y } : null
}

export default function EarnshawTheorem() {
  return (
    <PhoneSim name="earnshaw" grabPoint={grabCharge}>
      <ElectrostaticEquilibrium />
    </PhoneSim>
  )
}
