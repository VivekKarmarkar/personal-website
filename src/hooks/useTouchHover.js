import { useEffect } from 'react'

// Shows on a tap what a mouse shows by hovering, such as the "Open door" button of Feynman's rooms.
// The browser's own hover events after a tap do not always reach React's onMouseEnter: when the thing
// tapped before is gone from the page, React sees nothing being left, and so nothing entered.
export default function useTouchHover(ref) {
  useEffect(() => {
    const root = ref.current
    let start = null
    let hovered = null

    const onStart = (e) => { start = e.touches.length === 1 ? e.touches[0] : null }
    const onEnd = (e) => {
      const touch = e.changedTouches[0]
      if (!start || Math.hypot(touch.clientX - start.clientX, touch.clientY - start.clientY) > 10) return
      const leaving = hovered?.isConnected ? hovered : null
      if (leaving === touch.target) return
      hovered = touch.target
      const type = leaving ? 'mouseout' : 'mouseover'
      ;(leaving || hovered).dispatchEvent(new MouseEvent(type, {
        bubbles: true, relatedTarget: leaving ? hovered : null, clientX: touch.clientX, clientY: touch.clientY,
      }))
    }
    root.addEventListener('touchstart', onStart, { passive: true })
    root.addEventListener('touchend', onEnd, { passive: true })
    return () => {
      root.removeEventListener('touchstart', onStart)
      root.removeEventListener('touchend', onEnd)
    }
  }, [ref])
}
