import { useRef } from 'react'
import ResolutionNotice from './ResolutionNotice'
import useTouchDrag from '../hooks/useTouchDrag'
import '../styles/phone-sims.css'

// The landscape message of the other pages, on the list of simulations.
export function LandscapeNotice() {
  return <div className="landscape-notice"><ResolutionNotice /></div>
}

// On every simulation. Phones show it in both directions, however good the phone version is: the laptop in full
// screen is the version that is checked, against the demo films. It stands in the line with the way back.
export function PhoneNotice() {
  return (
    <div className="phone-notice">
      Phone mode is <strong>still in development</strong>. For the best experience, use a laptop in full screen mode.
    </div>
  )
}

// The message for a laptop's split screen
export function SplitNotice() {
  return <div className="split-notice">USE FULLSCREEN MODE FOR BEST EXPERIENCE</div>
}

// Around a simulation: its phone layout (styles/phone-sims.css, by name), finger dragging, and
// its own dark colors in the light theme too.
export default function PhoneSim({ name, grabPoint, children }) {
  const ref = useRef(null)
  useTouchDrag(ref, grabPoint)
  return <div ref={ref} className={`sim-dark phone-sim-${name}`}>{children}</div>
}
