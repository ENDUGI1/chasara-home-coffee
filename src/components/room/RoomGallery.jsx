import Reveal from '../ui/Reveal'
import { cx } from '../../lib/cx'

// Pola editorial berulang (12 kolom): satu foto besar, lalu pasangan foto.
const LAYOUT = [
  'md:col-span-7 md:row-span-2',
  'md:col-span-5',
  'md:col-span-5',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-12 md:aspect-[21/9]',
]

export default function RoomGallery({ images }) {
  return (
    <div className="grid gap-4 md:grid-cols-12 md:gap-5">
      {images.map((image, i) => (
        <Reveal
          key={image.src}
          as="figure"
          delay={(i % 3) * 120}
          className={cx('overflow-hidden', i === 0 ? 'aspect-[4/5]' : 'aspect-[4/3]', LAYOUT[i % LAYOUT.length])}
        >
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out hover:scale-[1.04]"
          />
        </Reveal>
      ))}
    </div>
  )
}
