import { useEffect, useRef } from 'react'
import PhoneSim from '../../components/PhoneSim'
import useTouchHover from '../../hooks/useTouchHover'
import FeynmanConservationSim from '../../sims/physics/FeynmanConservationSim'

// The simulation alone, for the frame that FeynmanPhone puts on a phone. It tells the frame whether the
// rooms are on screen, which need a laptop's width, and how high its text pages are.
export default function FeynmanStage() {
  const ref = useRef(null)
  useTouchHover(ref)

  useEffect(() => {
    const root = ref.current
    const report = () => {
      const playing = !!root.querySelector('[data-room-container]')
      root.classList.toggle('playing', playing)
      window.parent.postMessage({ feynmanStage: { playing, height: root.offsetHeight } }, window.location.origin)
    }
    const changes = new MutationObserver(report)
    changes.observe(root, { childList: true, subtree: true })
    const size = new ResizeObserver(report)
    size.observe(root)
    report()
    return () => { changes.disconnect(); size.disconnect() }
  }, [])

  return (
    <div ref={ref} className="feynman-stage">
      <PhoneSim name="feynman">
        <FeynmanConservationSim />
      </PhoneSim>
    </div>
  )
}
