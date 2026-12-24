import { useSky } from '../../features/sky/useSky'
import { isCoffeeOpen } from '../../features/sky/dayAtChasara'
import { COFFEE, HOURS } from '../../data/site'
import { cx } from '../../lib/cx'

/** Status buka/tutup coffee shop berdasarkan jam Balikpapan sekarang. */
export default function OpenStatus({ className }) {
  const { now } = useSky()
  const open = isCoffeeOpen(now)

  return (
    <p className={cx('flex items-center gap-3 font-medium', className)}>
      <span aria-hidden="true" className={cx('h-3 w-3 shrink-0 rounded-full', open ? 'bg-lampu' : 'border-2 border-current')} />
      {open ? 'Buka sekarang' : 'Lagi tutup'}. {COFFEE.days} jam {HOURS.coffeeOpen}–{HOURS.coffeeClose} {HOURS.timezone}.
    </p>
  )
}
