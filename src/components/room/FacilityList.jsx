import { Archive, BedDouble, GlassWater, Refrigerator, ShowerHead, Sparkles, Tv, Wind } from 'lucide-react'
import { cx } from '../../lib/cx'

// Ikon per fasilitas; fallback ke Sparkles bila belum dipetakan.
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

export default function FacilityList({ items, className }) {
  return (
    <ul className={cx('grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4', className)}>
      {items.map((item) => {
        const Icon = ICONS[item] ?? Sparkles
        return (
          <li key={item} className="flex items-center gap-3 font-medium">
            <Icon aria-hidden className="h-6 w-6 shrink-0 text-laut-500" strokeWidth={1.75} />
            {item}
          </li>
        )
      })}
    </ul>
  )
}
