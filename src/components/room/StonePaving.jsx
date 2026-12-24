import { useState } from 'react'
import Photo from '../ui/Photo'
import PhotoViewer from '../ui/PhotoViewer'
import { cx } from '../../lib/cx'

// Tujuh "batu" dengan ukuran dan potongan sedikit tak rata, seperti lantai rooftop Chasara.
const STONES = [
  { place: 'col-span-2 aspect-[4/5] lg:col-[1/6] lg:row-[1/7]', cut: 'polygon(0 .6%, 99.2% 0, 100% 99.4%, .8% 100%)' },
  { place: 'lg:col-[6/10] lg:row-[1/5]', cut: 'polygon(.8% 0, 100% 1%, 99% 100%, 0 99%)' },
  { place: 'lg:col-[10/13] lg:row-[1/4]', cut: 'polygon(0 1.2%, 100% 0, 99% 98.6%, 1% 100%)' },
  { place: 'lg:col-[10/13] lg:row-[4/10]', cut: 'polygon(1.2% 0, 99.4% .8%, 100% 100%, 0 99.4%)' },
  { place: 'lg:col-[6/10] lg:row-[5/10]', cut: 'polygon(0 0, 99% 1%, 100% 99.2%, 1% 100%)' },
  { place: 'lg:col-[1/4] lg:row-[7/10]', cut: 'polygon(1% 1.4%, 100% 0, 98.8% 100%, 0 98.8%)' },
  { place: 'lg:col-[4/6] lg:row-[7/10]', cut: 'polygon(0 0, 98.6% 1.2%, 100% 98.8%, 1.6% 100%)' },
]

/** Galeri foto kamar; klik untuk memperbesar. */
export default function StonePaving({ images, className }) {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <>
      <ul className={cx('grid grid-cols-2 gap-2 lg:auto-rows-[5.75rem] lg:grid-cols-12 lg:gap-3', className)}>
        {images.map((image, i) => {
          const stone = STONES[i % STONES.length]
          return (
            <li key={image.src} className={cx('max-lg:aspect-[3/4]', stone.place)}>
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`Perbesar foto: ${image.alt}`}
                className="block h-full w-full cursor-zoom-in"
              >
                <Photo
                  src={image.src}
                  alt={image.alt}
                  sizes={i === 0 ? '(min-width: 1024px) 42vw, 100vw' : '(min-width: 1024px) 33vw, 50vw'}
                  style={{ clipPath: stone.cut }}
                />
              </button>
            </li>
          )
        })}
      </ul>
      <PhotoViewer images={images} index={openIndex} onChange={setOpenIndex} />
    </>
  )
}
