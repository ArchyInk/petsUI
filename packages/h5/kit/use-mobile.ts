import { useSyncExternalStore } from 'react'
const query = '(max-width: 767px)'
function listen(change: () => void) {
  const m = window.matchMedia(query)
  m.addEventListener('change', change)
  return () => m.removeEventListener('change', change)
}
export function useIsMobile() {
  return useSyncExternalStore(
    listen,
    () => window.matchMedia(query).matches,
    () => false,
  )
}
