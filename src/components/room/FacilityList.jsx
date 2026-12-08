import { Archive, BedDouble, GlassWater, Refrigerator, ShowerHead, Sparkles, Tv, Wind } from 'lucide-react'
import { cx } from '../../lib/cx'

// Ikon garis tipis per fasilitas; fallback ke Sparkles bila belum dipetakan.
const ICONS = {
  'Double bed': BedDouble,
  AC: Wind,
  'Water heater': ShowerHead,
  'Kulkas mini': Refrigerator,
  TV: Tv,
  Lemari: Archive,
  'Dispenser umum': GlassWater,
  Amenities: Sparkles,
}

/** Grid fasilitas dengan ikon garis tipis dan garis pemisah halus. */
export default function FacilityList({ items, className }) {
  return (
    <ul className={cx('grid grid-cols-2 border-l border-t border-slate-900/10 md:grid-cols-4', className)}>
      {items.map((item) => {
        const Icon = ICONS[item] ?? Sparkles
        return (
          <li
            key={item}
            className="flex flex-col items-center gap-4 border-b border-r border-slate-900/10 px-4 py-9 text-center"
          >
            <Icon aria-hidden className="h-6 w-6 text-teal-700" strokeWidth={1} />
            <span className="label text-slate-700">{item}</span>
          </li>
        )
      })}
    </ul>
  )
}
