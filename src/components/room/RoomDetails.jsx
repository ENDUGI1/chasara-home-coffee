import { cx } from '../../lib/cx'

/** Spesifikasi kamar (label : nilai). */
export default function RoomDetails({ room, className }) {
  const details = [
    ['Tempat tidur', room.bed],
    ['Untuk', `${room.capacity} orang`],
    ['Kamar mandi', `Di dalam, ${room.bathroomDetail.toLowerCase()}`],
  ]

  return (
    <dl className={cx('grid grid-cols-[auto_1fr] gap-x-8 gap-y-2', className)}>
      {details.map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="text-batu-600">{label}</dt>
          <dd className="font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
