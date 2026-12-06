import { useEffect } from 'react'
import { X } from 'lucide-react'

const AUTO_DISMISS_MS = 6000

/** Notifikasi singkat di bawah layar; tertutup otomatis. */
export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(onClose, AUTO_DISMISS_MS)
    return () => clearTimeout(timer)
  }, [message, onClose])

  if (!message) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-[100] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-start gap-4 border-l-4 border-amber-400 bg-ink-900 px-5 py-4 text-paper-50 shadow-2xl"
    >
      <p className="flex-1 text-sm leading-relaxed">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup notifikasi"
        className="-mr-1 p-1 text-paper-200 transition hover:text-amber-400"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
