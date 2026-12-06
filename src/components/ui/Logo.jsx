import { cx } from '../../lib/cx'

/** Ikon atap dari logo Chasara. Warna mengikuti `currentColor`. */
export function RoofMark({ className }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cx('h-7 w-7', className)}>
      <path d="M4 22 16 10l12 12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" />
      <path d="M10 18.2 16 12.4l2.6 2.5-6.2 5z" fill="currentColor" />
    </svg>
  )
}

/** Wordmark "Chasara" + sub-label. */
export function Wordmark({ className, markClassName, sub = 'Home & Coffee' }) {
  return (
    <span className={cx('flex items-center gap-2.5', className)}>
      <RoofMark className={markClassName} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.4rem] tracking-tight">Chasara</span>
        <span className="eyebrow mt-1 whitespace-nowrap text-[9px] opacity-70">{sub}</span>
      </span>
    </span>
  )
}
