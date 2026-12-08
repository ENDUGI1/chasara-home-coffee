import { RoofMark } from './Logo'
import { cx } from '../../lib/cx'

/** Pemisah dekoratif: garis — atap — garis. */
export default function Ornament({ className }) {
  return (
    <div aria-hidden className={cx('flex items-center justify-center gap-4 text-teal-500', className)}>
      <span className="h-px w-12 bg-current opacity-40" />
      <RoofMark />
      <span className="h-px w-12 bg-current opacity-40" />
    </div>
  )
}
