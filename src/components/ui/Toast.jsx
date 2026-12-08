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
      className="fixed bottom-6 left-1/2 z-[100] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-start gap-4 bg-slate-900 px-6 py-5 text-bone-50 shadow-2xl shadow-slate-950/30"
    >
      <p className="flex-1 text-[0.9375rem] leading-relaxed">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup notifikasi"
        className="-mr-1 p-1 text-bone-200/70 transition-colors hover:text-teal-300"
      >
        <X className="h-4 w-4" strokeWidth={1.5} />
      </button>
    </div>
  )
}
