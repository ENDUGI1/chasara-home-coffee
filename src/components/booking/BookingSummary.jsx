import { formatShortDate } from '../../lib/dates'
import { formatRupiah } from '../../lib/format'

function Row({ label, value }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-batu-600">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  )
}

/** Ringkasan pesanan yang ikut berubah saat form diisi. */
export default function BookingSummary({ room, form, nights, total }) {
  return (
    <div className="rounded-control bg-kaca-100 p-6 sm:p-8">
      <h2 className="text-2xl">{room?.name ?? 'Pilih kamar'}</h2>

      <dl className="mt-6 space-y-2.5">
        <Row label="Check-in" value={formatShortDate(form.checkIn)} />
        <Row label="Check-out" value={formatShortDate(form.checkOut)} />
        <Row label="Lama menginap" value={nights ? `${nights} malam` : '—'} />
        <Row label="Tamu" value={form.guests ? `${form.guests} orang` : '—'} />
        <Row label="Harga per malam" value={room ? formatRupiah(room.price) : '—'} />
      </dl>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 border-t-2 border-laut-900 pt-5">
        <span className="font-semibold">Perkiraan total</span>
        <span className="font-display text-2xl tracking-tight">{total > 0 ? formatRupiah(total) : '—'}</span>
      </div>

      <p className="mt-5 text-[0.9375rem] text-batu-600">
        Harga pastinya kami konfirmasi lewat WhatsApp. Early check-in sekarang lagi gratis.
      </p>
    </div>
  )
}
