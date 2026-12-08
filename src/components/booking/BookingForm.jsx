import { Loader2 } from 'lucide-react'
import Field from '../ui/Field'
import Button from '../ui/Button'
import { rooms } from '../../data/rooms'
import { formatRupiah } from '../../lib/format'

/**
 * Form reservasi murni presentasional.
 * Semua state & aturan datang dari props (lihat useBookingForm).
 */
export default function BookingForm({ form, errors, limits, room, onChange, onSubmit, submitting, submitError }) {
  const bind = (field, parse = (value) => value) => ({
    value: form[field],
    onChange: (event) => onChange(field, parse(event.target.value)),
  })

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
      <Field id="name" label="Nama lengkap" error={errors.name} className="sm:col-span-2">
        <input type="text" autoComplete="name" placeholder="Sesuai KTP/paspor" {...bind('name')} />
      </Field>

      <Field id="phone" label="Nomor WhatsApp" error={errors.phone} className="sm:col-span-2">
        <input type="tel" inputMode="tel" autoComplete="tel" placeholder="08xxxxxxxxxx" {...bind('phone')} />
      </Field>

      <Field id="roomId" label="Kamar" error={errors.roomId} className="sm:col-span-2">
        <select {...bind('roomId')}>
          {rooms.length > 1 && <option value="">Pilih tipe kamar</option>}
          {rooms.map((option) => (
            <option key={option.id} value={option.id} disabled={!option.available}>
              {option.name} · {formatRupiah(option.price)} / malam
              {option.available ? '' : ' (penuh)'}
            </option>
          ))}
        </select>
      </Field>

      <Field id="checkIn" label="Check-in" error={errors.checkIn}>
        <input type="date" min={limits.minCheckIn} {...bind('checkIn')} />
      </Field>

      <Field id="checkOut" label="Check-out" error={errors.checkOut}>
        <input type="date" min={limits.minCheckOut} {...bind('checkOut')} />
      </Field>

      <Field
        id="guests"
        label="Jumlah tamu"
        error={errors.guests}
        hint={room ? `Maksimal ${room.capacity} tamu untuk ${room.name}.` : undefined}
        className="sm:col-span-2"
      >
        <input type="number" min={1} max={limits.maxGuests} {...bind('guests', Number)} />
      </Field>

      <Field id="notes" label="Catatan" optional className="sm:col-span-2">
        <textarea rows={2} placeholder="Perkiraan jam kedatangan, permintaan early check-in, dll." {...bind('notes')} />
      </Field>

      <div className="sm:col-span-2">
        {submitError && (
          <p role="alert" className="mb-6 border-l-2 border-red-800/60 bg-bone-50 px-5 py-4 text-sm text-red-900">
            {submitError}
          </p>
        )}
        <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
          {submitting && <Loader2 aria-hidden className="h-4 w-4 animate-spin" strokeWidth={1.5} />}
          {submitting ? 'Menyimpan…' : 'Kirim & konfirmasi via WhatsApp'}
        </Button>
        <p className="mt-5 text-sm text-mist-600">
          WhatsApp akan terbuka dengan pesan reservasi yang sudah tersusun.
        </p>
      </div>
    </form>
  )
}
