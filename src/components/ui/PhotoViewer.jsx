import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'

const controlClass = 'flex h-12 w-12 items-center justify-center rounded-control bg-white text-laut-900 hover:bg-kaca-200'

/** Penampil foto layar penuh. `index` null = tertutup; `onChange(null)` menutup. */
export default function PhotoViewer({ images, index, onChange }) {
  const dialogRef = useRef(null)
  const isOpen = index !== null
  useLockBodyScroll(isOpen)

  useEffect(() => {
    const dialog = dialogRef.current
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  const move = (step) => onChange((index + step + images.length) % images.length)

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') move(1)
    if (event.key === 'ArrowLeft') move(-1)
  }

  const image = isOpen ? images[index] : null

  return (
    <dialog
      ref={dialogRef}
      onClose={() => onChange(null)}
      onKeyDown={handleKeyDown}
      aria-label="Foto kamar"
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-laut-950 text-white"
    >
      {image && (
        <div className="flex h-full flex-col">
          <img src={image.src} alt={image.alt} className="min-h-0 flex-1 object-contain p-4" />
          <div className="flex items-center justify-between gap-4 p-4">
            <p>{image.alt}</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => move(-1)} aria-label="Foto sebelumnya" className={controlClass}>
                <ChevronLeft aria-hidden />
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Foto berikutnya" className={controlClass}>
                <ChevronRight aria-hidden />
              </button>
              <button type="button" onClick={() => onChange(null)} aria-label="Tutup foto" className={controlClass}>
                <X aria-hidden />
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
