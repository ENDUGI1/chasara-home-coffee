import { cx } from '../../lib/cx'

/** Atap dari logo Chasara. Warna mengikuti `currentColor`. */
export function RoofMark({ className }) {
  return (
    <svg viewBox="0 0 40 20" aria-hidden="true" className={className}>
      <path d="M2 18 20 3l18 15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11 14.6 20 7l3.4 2.9L14.4 17z" fill="currentColor" />
    </svg>
  )
}

const SIZES = {
  nav: { roof: 'mb-0.5 h-2.5 w-5', name: 'text-xl tracking-[0.26em]', sub: 'mt-1 text-[0.5625rem] tracking-[0.42em]' },
  etched: { roof: 'mb-0.5 h-4 w-8', name: 'text-3xl tracking-[0.2em]' },
}

/** Wordmark dari logo resmi: atap di atas "CHASARA". */
export function Wordmark({ size = 'nav', className }) {
  const s = SIZES[size]
  return (
    <span className={cx('inline-flex shrink-0 flex-col items-center font-logo leading-none', className)}>
      <RoofMark className={s.roof} />
      <span className={cx('-mr-[0.2em]', s.name)}>CHASARA</span>
      {s.sub && <span className={cx('-mr-[0.4em]', s.sub)}>HOME &amp; COFFEE</span>}
    </span>
  )
}
