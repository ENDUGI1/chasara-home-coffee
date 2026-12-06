import { formatShortDate } from '../../lib/dates'
import { formatRupiah } from '../../lib/format'

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-4 py-2">
      <dt className="text-ink-500">{label}</dt>
      <dd className="text-right">{value}</dd>
    </div>
  )
}

/** Ringkasan reservasi bergaya struk/tiket. */
export default function BookingSummary({ room, form, nights, total }) {
  return (
    <div className="bg-paper-50 font-mono text-[13px] text-ink-900 shadow-[8px_8px_0_0_var(--color-harbor-800)]">
      <div className="bg-harbor-800 px-6 py-4 text-paper-50">
        <p className="eyebrow text-amber-400">Ringkasan</p>
        <p className="mt-1 font-display text-2xl">{room?.name ?? 'Pilih kamar'}</p>
      </div>

      <dl className="px-6 py-4">
        <Row label="Check-in" value={formatShortDate(form.checkIn)} />
        <Row label="Check-out" value={formatShortDate(form.checkOut)} />
        <Row label="Malam" value={nights || '—'} />
        <Row label="Tamu" value={form.guests || '—'} />
        <Row label="Per malam" value={room ? formatRupiah(room.price) : '—'} />
      </dl>

      <div className="mx-6 border-t-2 border-dashed border-ink-900/25" />

      <dl className="flex items-baseline justify-between px-6 py-5">
        <dt className="eyebrow text-ink-500">Estimasi</dt>
        <dd className="font-display text-3xl">{total > 0 ? formatRupiah(total) : '—'}</dd>
      </dl>

      <p className="border-t border-ink-900/10 px-6 py-4 font-sans text-xs leading-relaxed text-ink-500">
        Harga final dikonfirmasi lewat WhatsApp. Early check-in sedang gratis (promo).
      </p>
    </div>
  )
}
