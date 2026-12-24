import { useEffect, useState } from 'react'
import { witaHour } from '../features/hours/clock'

const REFRESH_MS = 30_000

/** Jam Balikpapan sekarang, diperbarui berkala. */
export function useWitaHour() {
  const [hour, setHour] = useState(() => witaHour())

  useEffect(() => {
    const timer = setInterval(() => setHour(witaHour()), REFRESH_MS)
    return () => clearInterval(timer)
  }, [])

  return hour
}
