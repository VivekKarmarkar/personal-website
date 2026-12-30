import { useEffect } from 'react'

// What a finger may grab when a simulation gives no rule of its own: whatever shows a grab or move cursor.
const grabByCursor = (touch) =>
  ['grab', 'grabbing', 'move'].includes(getComputedStyle(touch.target).cursor) ? { x: touch.clientX, y: touch.clientY } : null

// The simulations are dragged with mouse events, which a finger never sends while it moves.
// This sends them. A tap is left to the browser, and a finger beside the draggable things scrolls the page.
// grabPoint(touch) returns the point where the mouse should press, or null.
export default function useTouchDrag(ref, grabPoint = grabByCursor) {
  useEffect(() => {
    const root = ref.current
    if (!root) return
    let drag = null

    const send = (type, touch) => {
      const target = drag.target.isConnected ? drag.target : document
      target.dispatchEvent(new MouseEvent(type, {
        bubbles: true, cancelable: true, view: window, button: 0, buttons: type === 'mouseup' ? 0 : 1,
        clientX: touch.clientX + drag.dx, clientY: touch.clientY + drag.dy,
      }))
    }
    const own = (e) => drag && [...e.changedTouches].find(t => t.identifier === drag.id)

    const onStart = (e) => {
      if (drag || e.touches.length > 1) return
      const touch = e.changedTouches[0]
      const point = grabPoint(touch)
      if (!point) return
      drag = {
        id: touch.identifier, target: touch.target, pressed: false,
        startX: touch.clientX, startY: touch.clientY,
        dx: point.x - touch.clientX, dy: point.y - touch.clientY,
      }
    }
    const onMove = (e) => {
      const touch = own(e)
      if (!touch) return
      if (e.cancelable) e.preventDefault()
      if (!drag.pressed) {
        drag.pressed = true
        send('mousedown', { clientX: drag.startX, clientY: drag.startY })
      }
      send('mousemove', touch)
    }
    const onEnd = (e) => {
      const touch = own(e)
      if (!touch) return
      if (drag.pressed) {
        if (e.cancelable) e.preventDefault()
        send('mouseup', touch)
      }
      drag = null
    }

    root.addEventListener('touchstart', onStart, { passive: true })
    root.addEventListener('touchmove', onMove, { passive: false })
    root.addEventListener('touchend', onEnd, { passive: false })
    root.addEventListener('touchcancel', onEnd)
    return () => {
      root.removeEventListener('touchstart', onStart)
      root.removeEventListener('touchmove', onMove)
      root.removeEventListener('touchend', onEnd)
      root.removeEventListener('touchcancel', onEnd)
    }
  }, [ref, grabPoint])
}
