import { cx } from '../../lib/cx'

/** Daftar fasilitas bernomor dengan garis tipis — tanpa ikon generik. */
export default function FacilityList({ items, columns = 2, className }) {
  return (
    <ol className={cx('grid border-t border-ink-900/15', columns === 2 && 'sm:grid-cols-2 sm:gap-x-10', className)}>
      {items.map((item, i) => (
        <li key={item} className="flex items-baseline gap-4 border-b border-ink-900/15 py-3.5">
          <span className="eyebrow w-6 text-chili-500">{String(i + 1).padStart(2, '0')}</span>
          <span className="text-[17px]">{item}</span>
        </li>
      ))}
    </ol>
  )
}
