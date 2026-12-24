import { useCallback, useEffect, useMemo, useState } from 'react'
import { witaHour } from './clock'
import { skyAt } from './skyAt'
import { SkyContext } from './useSky'

const REFRESH_MS = 30_000

/**
 * Satu sumber jam & warna langit untuk seluruh web.
 * Urutan: jam animasi pembuka (`setReplayHour`), jam pilihan pengunjung (`setHour`),
 * lalu jam Balikpapan sekarang.
 */
export function SkyProvider({ children }) {
  const [now, setNow] = useState(witaHour)
  const [chosenHour, setHour] = useState(null)
  const [replayHour, setReplayHour] = useState(null)

  useEffect(() => {
    const timer = setInterval(() => setNow(witaHour()), REFRESH_MS)
    return () => clearInterval(timer)
  }, [])

  const followClock = useCallback(() => setHour(null), [])

  const value = useMemo(() => {
    const hour = replayHour ?? chosenHour ?? now
    return { hour, now, isLive: chosenHour === null, sky: skyAt(hour), setHour, setReplayHour, followClock }
  }, [replayHour, chosenHour, now, followClock])

  return <SkyContext.Provider value={value}>{children}</SkyContext.Provider>
}
