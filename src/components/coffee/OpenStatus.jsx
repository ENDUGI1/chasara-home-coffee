import { isCoffeeOpen } from '../../features/hours/coffeeHours'
import { useWitaHour } from '../../hooks/useWitaHour'
import { COFFEE, HOURS } from '../../data/site'
import { cx } from '../../lib/cx'

/** Status buka/tutup coffee shop berdasarkan jam Balikpapan sekarang. */
export default function OpenStatus({ className }) {
  const open = isCoffeeOpen(useWitaHour())

  return (
    <p className={cx('flex items-center gap-3 font-medium', className)}>
      <span aria-hidden="true" className={cx('h-3 w-3 shrink-0 rounded-full', open ? 'bg-lampu' : 'border-2 border-current')} />
      {open ? 'Buka sekarang' : 'Lagi tutup'}. {COFFEE.days} jam {HOURS.coffeeOpen}–{HOURS.coffeeClose} {HOURS.timezone}.
    </p>
  )
}
