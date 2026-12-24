import { Wordmark } from '../ui/Logo'
import { cx } from '../../lib/cx'

const REPEAT = Array.from({ length: 12 }, (_, i) => i)

/** Logo berulang seperti ukiran di railing kaca rooftop Chasara. */
export default function GlassBand({ className }) {
  return (
    <div aria-hidden="true" className={cx('flex items-center gap-12 overflow-hidden', className)}>
      {REPEAT.map((i) => (
        <Wordmark key={i} size="etched" />
      ))}
    </div>
  )
}
