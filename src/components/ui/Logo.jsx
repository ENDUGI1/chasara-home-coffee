import { cx } from '../../lib/cx'

/** Atap dari logo Chasara (garis tipis). Warna mengikuti `currentColor`. */
export function RoofMark({ className }) {
  return (
    <svg viewBox="0 0 40 20" aria-hidden="true" className={cx('h-3 w-6', className)}>
      <path d="M2 18 20 3l18 15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11 14.6 20 7l3.4 2.9L14.4 17z" fill="currentColor" />
    </svg>
  )
}

/**
 * Wordmark meniru logo resmi: atap di atas "CHASARA", sans tipis berspasi lebar.
 * size: 'sm' (navbar) | 'lg' (footer)
 */
export function Wordmark({ size = 'sm', className, roofClassName = 'text-teal-300' }) {
  const large = size === 'lg'
  return (
    <span className={cx('inline-flex flex-col items-center leading-none', className)}>
      <RoofMark className={cx(roofClassName, large ? 'mb-2 h-5 w-10' : 'mb-1 h-2.5 w-5')} />
      <span
        className={cx(
          'font-sans font-light uppercase',
          large ? 'text-4xl tracking-[0.32em]' : 'text-[1.05rem] tracking-[0.34em]',
        )}
      >
        Chasara
      </span>
      <span
        className={cx(
          'font-sans font-light uppercase opacity-80',
          large ? 'mt-2 text-xs tracking-[0.6em]' : 'mt-1 text-[0.5rem] tracking-[0.55em]',
        )}
      >
        Home &amp; Coffee
      </span>
    </span>
  )
}
