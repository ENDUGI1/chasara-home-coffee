import { formatThousands } from '../../lib/format'
import { cx } from '../../lib/cx'

/** Harga besar gaya label toko: "Rp 300rb" + catatan kecil. */
export default function PriceTag({ price, note, className }) {
  return (
    <p className={cx('flex items-end gap-3', className)}>
      <span className="font-display text-[clamp(3.5rem,7vw,5rem)] leading-[0.8]">
        <span className="align-top text-[0.4em]">Rp</span>
        {formatThousands(price)}
        <span className="text-[0.45em]">rb</span>
      </span>
      {note && <span className="eyebrow pb-1 text-ink-500">{note}</span>}
    </p>
  )
}
