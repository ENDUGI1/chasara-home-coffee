import Reveal from '../ui/Reveal'
import { cx } from '../../lib/cx'

// Pola grid asimetris (6 kolom) — foto pertama jadi sorotan.
const SPANS = [
  'col-span-6 md:col-span-4 md:row-span-2',
  'col-span-3 md:col-span-2',
  'col-span-3 md:col-span-2',
  'col-span-3 md:col-span-2',
  'col-span-3 md:col-span-2',
  'col-span-6 md:col-span-2',
]

export default function RoomGallery({ images }) {
  return (
    <div className="grid auto-rows-[160px] grid-cols-6 gap-2 sm:auto-rows-[220px] md:gap-3">
      {images.map((image, i) => (
        <Reveal key={image.src} delay={i * 60} as="figure" className={cx('group relative overflow-hidden', SPANS[i % SPANS.length])}>
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <figcaption className="eyebrow absolute bottom-0 left-0 bg-paper-100 px-2 py-1 text-[9px] text-ink-500">
            {String(i + 1).padStart(2, '0')}
          </figcaption>
        </Reveal>
      ))}
    </div>
  )
}
