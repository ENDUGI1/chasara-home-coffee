import { formatRupiah } from '../../lib/format'
import { cx } from '../../lib/cx'

/** Harga kamar: "Mulai" + angka serif + catatan kecil. */
export default function PriceTag({ price, note, tone = 'light', className }) {
  const dark = tone === 'dark'
  return (
    <p className={cx('flex flex-wrap items-baseline gap-x-4 gap-y-1', className)}>
      <span className={cx('label', dark ? 'text-bone-200/60' : 'text-mist-600')}>Mulai</span>
      <span className="font-serif text-3xl">{formatRupiah(price)}</span>
      {note && <span className={cx('text-sm', dark ? 'text-bone-200/60' : 'text-mist-600')}>{note}</span>}
    </p>
  )
}
