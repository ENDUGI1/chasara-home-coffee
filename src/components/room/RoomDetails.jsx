import { cx } from '../../lib/cx'

/** Daftar spesifikasi kamar (label : nilai) dengan garis tipis. */
export default function RoomDetails({ room, className }) {
  const details = [
    ['Tempat tidur', room.bed],
    ['Kapasitas', `${room.capacity} tamu`],
    ['Kamar mandi', `${room.bathroom}, ${room.bathroomDetail.toLowerCase()}`],
  ]

  return (
    <dl className={cx('border-t border-slate-900/10', className)}>
      {details.map(([label, value]) => (
        <div key={label} className="flex items-baseline justify-between gap-6 border-b border-slate-900/10 py-4">
          <dt className="label text-mist-600">{label}</dt>
          <dd className="text-right text-slate-800">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
