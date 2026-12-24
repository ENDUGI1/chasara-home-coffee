import { cx } from '../../lib/cx'

const smallVersion = (src) => src.replace(/\.webp$/, '-720.webp')

/** Foto responsif: versi 720px untuk layar kecil, 1440px untuk layar besar. */
export default function Photo({ src, alt, sizes = '100vw', className, ...rest }) {
  return (
    <img
      src={src}
      srcSet={`${smallVersion(src)} 720w, ${src} 1440w`}
      sizes={sizes}
      alt={alt}
      loading="lazy"
      className={cx('h-full w-full object-cover', className)}
      {...rest}
    />
  )
}
