import { formatThousands } from '../../lib/format'
import { cx } from '../../lib/cx'

/** Satu baris menu gaya cetak: nama ····· harga (dalam ribu). */
function MenuRow({ item }) {
  return (
    <li className="py-2.5">
      <div className="flex items-baseline gap-3">
        <span className="text-[17px] text-paper-50">
          {item.name}
          {item.signature && (
            <span className="eyebrow ml-2 align-middle text-[9px] text-amber-400">★ Andalan</span>
          )}
        </span>
        <span aria-hidden className="min-w-6 flex-1 translate-y-[-4px] border-b border-dotted border-paper-50/25" />
        <span className="font-mono text-sm text-amber-400 tabular-nums">{formatThousands(item.price)}</span>
      </div>
      {item.desc && <p className="mt-0.5 text-sm text-paper-200/55">{item.desc}</p>}
    </li>
  )
}

export default function MenuList({ items, className }) {
  return (
    <ul className={cx('divide-y divide-paper-50/10', className)}>
      {items.map((item) => (
        <MenuRow key={item.name} item={item} />
      ))}
    </ul>
  )
}
