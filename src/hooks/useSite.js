import { createContext, useContext, useSyncExternalStore } from 'react'
export const Site = createContext(null)
export const useSite = () => useContext(Site)
const media = matchMedia('(prefers-reduced-motion: reduce)')
const subscribe = (fn) => {
  media.addEventListener('change', fn)
  return () => media.removeEventListener('change', fn)
}
export const useReduced = () => useSyncExternalStore(subscribe, () => media.matches)
