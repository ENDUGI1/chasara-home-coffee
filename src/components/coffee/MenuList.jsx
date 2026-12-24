import { formatShortPrice } from '../../lib/format'
import { cx } from '../../lib/cx'

const TONES = {
  light: { desc: 'text-batu-600', rule: 'divide-batu-200' },
  dark: { desc: 'text-kaca-200', rule: 'divide-laut-700' },
}

/** Daftar menu: nama & keterangan di kiri, harga di kanan. */
export default function MenuList({ items, tone = 'light', className }) {
  const t = TONES[tone]

  return (
    <ul className={cx('divide-y', t.rule, className)}>
      {items.map((item) => (
        <li key={item.name} className="flex items-baseline justify-between gap-6 py-3">
          <p>
            <span className="font-semibold">{item.name}</span>
            {item.signature && (
              <span className="ml-2 rounded bg-lampu px-1.5 py-0.5 text-[0.8125rem] font-semibold text-laut-900">Andalan</span>
            )}
            {item.desc && <span className={cx('ml-2 text-[0.9375rem]', t.desc)}>{item.desc}</span>}
          </p>
          <span className="shrink-0 font-semibold tabular-nums">{formatShortPrice(item.price)}</span>
        </li>
      ))}
    </ul>
  )
}
