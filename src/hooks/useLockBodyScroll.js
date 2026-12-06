import { useEffect } from 'react'

/** Mengunci scroll body selama `locked` bernilai true (mis. saat menu mobile terbuka). */
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [locked])
}
