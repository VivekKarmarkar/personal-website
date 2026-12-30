// The next step of an animation that moves a fixed distance per step. On a phone at most 60 steps a second, so that
// it isn't faster on a screen that draws 90 or 120 pictures a second. `ref` holds the request, to cancel it.
let due = 0

export default function nextFrame(ref, step, isPhone) {
  if (!isPhone) {
    ref.current = requestAnimationFrame(step)
    return
  }
  const wait = (now) => {
    if (now < due - 1) {
      ref.current = requestAnimationFrame(wait)
      return
    }
    due = Math.max(due + 1000 / 60, now)
    step(now)
  }
  ref.current = requestAnimationFrame(wait)
}
