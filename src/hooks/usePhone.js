import { useSyncExternalStore } from 'react'

// The same condition as in styles/phone-sims.css: a touch screen narrower than a laptop window.
export const PHONE_QUERY = '(pointer: coarse) and (max-width: 1023px)'

const subscribe = (onChange) => {
  const query = window.matchMedia(PHONE_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export default function usePhone() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(PHONE_QUERY).matches)
}
