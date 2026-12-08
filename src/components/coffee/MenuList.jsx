import { formatThousands } from '../../lib/format'
import { cx } from '../../lib/cx'

const TONES = {
  light: { name: 'text-slate-900', desc: 'text-mist-600', price: 'text-slate-700', rule: 'border-slate-900/10', mark: 'text-teal-700' },
  dark: { name: 'text-bone-50', desc: 'text-bone-200/55', price: 'text-bone-200/90', rule: 'border-bone-50/10', mark: 'text-teal-300' },
}

/** Daftar menu bergaya restoran: nama & deskripsi miring, harga di kanan. */
export default function MenuList({ items, tone = 'light', className }) {
  const t = TONES[tone]

  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.name} className={cx('flex items-baseline justify-between gap-6 border-b py-4', t.rule)}>
          <div>
            <p className={cx('font-serif text-xl', t.name)}>
              {item.name}
              {item.signature && <span className={cx('label ml-3 align-middle text-[0.5625rem]', t.mark)}>Signature</span>}
            </p>
            {item.desc && <p className={cx('mt-1 text-sm italic', t.desc)}>{item.desc}</p>}
          </div>
          <span className={cx('shrink-0 tabular-nums', t.price)}>{formatThousands(item.price)}</span>
        </li>
      ))}
    </ul>
  )
}
