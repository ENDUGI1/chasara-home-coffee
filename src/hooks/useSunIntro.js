import { useEffect } from 'react'
import { useSky } from '../features/sky/useSky'

const DURATION_MS = 2400
const HOURS_REPLAYED = 9

let hasPlayed = false

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const easeOut = (t) => 1 - (1 - t) ** 3

/**
 * Saat beranda dibuka, langit bergerak cepat dari beberapa jam lalu sampai jam sekarang.
 * Diputar sekali per kunjungan.
 */
export function useSunIntro() {
  const { now, setReplayHour } = useSky()

  useEffect(() => {
    if (hasPlayed || prefersReducedMotion()) return

    const from = Math.max(0, now - HOURS_REPLAYED)
    let startedAt
    let frame = requestAnimationFrame(function step(time) {
      startedAt ??= time
      const progress = Math.min((time - startedAt) / DURATION_MS, 1)
      setReplayHour(progress < 1 ? from + (now - from) * easeOut(progress) : null)
      if (progress < 1) frame = requestAnimationFrame(step)
      else hasPlayed = true
    })

    const stop = () => {
      cancelAnimationFrame(frame)
      setReplayHour(null)
    }
    const skip = () => {
      hasPlayed = true
      stop()
    }
    window.addEventListener('pointerdown', skip, { once: true })
    window.addEventListener('keydown', skip, { once: true })

    return () => {
      stop()
      window.removeEventListener('pointerdown', skip)
      window.removeEventListener('keydown', skip)
    }
    // Hanya sekali saat beranda dibuka; `now` sengaja tidak memicu ulang.
  }, [])
}
