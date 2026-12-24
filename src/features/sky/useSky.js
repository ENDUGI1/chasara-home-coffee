import { createContext, useContext } from 'react'

export const SkyContext = createContext(null)

/** { hour, now, isLive, sky, setHour, setReplayHour, followClock } dari SkyProvider. */
export const useSky = () => useContext(SkyContext)
