import { formatShortDate } from '../../lib/dates'
import { formatRupiah } from '../../lib/format'

function Row({ label, value }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-slate-900/10 py-4">
      <dt className="label text-mist-600">{label}</dt>
      <dd className="text-slate-800">{value}</dd>
    </div>
  )
}

/** Ringkasan reservasi yang ikut berubah saat form diisi. */
export default function BookingSummary({ room, form, nights, total }) {
  return (
    <div className="bg-bone-50 p-8 lg:p-10">
      <p className="label text-teal-700">Ringkasan</p>
      <h2 className="mt-4 text-3xl">{room?.name ?? 'Pilih kamar'}</h2>

      <dl className="mt-8 border-t border-slate-900/10">
        <Row label="Check-in" value={formatShortDate(form.checkIn)} />
        <Row label="Check-out" value={formatShortDate(form.checkOut)} />
        <Row label="Durasi" value={nights ? `${nights} malam` : '—'} />
        <Row label="Tamu" value={form.guests ? `${form.guests} orang` : '—'} />
        <Row label="Per malam" value={room ? formatRupiah(room.price) : '—'} />
      </dl>

      <div className="mt-8 flex items-baseline justify-between">
        <span className="label text-slate-700">Estimasi total</span>
        <span className="font-serif text-3xl">{total > 0 ? formatRupiah(total) : '—'}</span>
      </div>

      <p className="mt-8 text-sm italic leading-relaxed text-mist-600">
        Harga final dikonfirmasi melalui WhatsApp. Early check-in saat ini tanpa biaya.
      </p>
    </div>
  )
}
