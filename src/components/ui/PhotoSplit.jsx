import Photo from './Photo'
import { cx } from '../../lib/cx'

/** Panel teks berdampingan dengan foto sampai tepi layar; di HP foto berada di atas teks. */
export default function PhotoSplit({ photo, priority = false, className, photoClassName, children }) {
  return (
    <section className={cx('grid bg-laut-900 text-white lg:grid-cols-[1.05fr_1fr]', className)}>
      <div className="order-2 flex flex-col justify-center px-6 py-10 lg:order-1 lg:py-16 lg:pl-[max(3rem,calc((100vw-75rem)/2))] lg:pr-16">
        {children}
      </div>
      <div className="order-1 h-[44svh] min-h-0 lg:order-2 lg:h-auto">
        <Photo
          src={photo.src}
          alt={photo.alt}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={photoClassName}
          {...(priority && { loading: 'eager', fetchpriority: 'high' })}
        />
      </div>
    </section>
  )
}
