import { useRef } from 'react'
import ResolutionNotice from './ResolutionNotice'
import useTouchDrag from '../hooks/useTouchDrag'
import '../styles/phone-sims.css'

// The landscape message of the other pages. The simulations have their own fullscreen message for laptops.
export function LandscapeNotice() {
  return <div className="landscape-notice"><ResolutionNotice /></div>
}

// Shown on phones, in both directions, on the simulations whose phone version isn't ready.
// To take it back, use LandscapeNotice in its place.
export function PhoneBetaNotice() {
  return <div className="phone-beta-notice">Phone version is <strong>under development</strong></div>
}

// Around a simulation: its phone layout (styles/phone-sims.css, by name), finger dragging, and
// its own dark colors in the light theme too.
export default function PhoneSim({ name, grabPoint, children }) {
  const ref = useRef(null)
  useTouchDrag(ref, grabPoint)
  return <div ref={ref} className={`sim-dark phone-sim-${name}`}>{children}</div>
}
