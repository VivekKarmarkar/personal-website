import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

// The rooms are laid out and dragged in pixels for a laptop screen. In a frame of that size, scaled down
// to the phone, they keep their proportions, and the finger stays on what it drags.
const ROOMS = { width: 1060, height: 900 }

export default function FeynmanPhone() {
  const boxRef = useRef(null)
  const frameRef = useRef(null)
  const [width, setWidth] = useState(0)
  const [stage, setStage] = useState({ playing: false, height: 700 })
  const navigate = useNavigate()

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(boxRef.current)
    const onMessage = (e) => {
      if (e.source === frameRef.current?.contentWindow && e.data?.feynmanStage) setStage(e.data.feynmanStage)
    }
    window.addEventListener('message', onMessage)
    return () => { observer.disconnect(); window.removeEventListener('message', onMessage) }
  }, [])

  // The Demo Video button is inside the frame, but its page belongs outside it
  const openLinksOutside = () => {
    frameRef.current.contentDocument.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="/"]')
      if (!link) return
      e.preventDefault()
      e.stopPropagation()
      navigate(link.getAttribute('href'))
    }, true)
  }

  const scale = stage.playing ? width / ROOMS.width : 1
  const height = stage.playing ? ROOMS.height : stage.height

  return (
    <div ref={boxRef} style={{ height: height * scale, overflow: 'hidden' }}>
      <iframe
        ref={frameRef}
        src="/sims/feynman-conservation/stage"
        title="Feynman's Conservation of Energy"
        onLoad={openLinksOutside}
        style={{
          display: 'block', border: 0, height,
          width: stage.playing ? ROOMS.width : '100%',
          transform: `scale(${scale})`, transformOrigin: '0 0',
        }}
      />
    </div>
  )
}
