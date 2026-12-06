const PHONE_PATTERN = /^[0-9+\-\s]{8,}$/

/**
 * Validasi murni form reservasi.
 * @returns {Record<string, string>} pesan error per field (kosong = valid)
 */
export function validateBooking(form, { room, nights }) {
  const errors = {}

  if (!form.name.trim()) errors.name = 'Nama wajib diisi.'

  if (!form.phone.trim()) errors.phone = 'Nomor WhatsApp wajib diisi.'
  else if (!PHONE_PATTERN.test(form.phone)) errors.phone = 'Format nomor tidak valid.'

  if (!room) errors.roomId = 'Pilih kamar terlebih dahulu.'

  if (!form.checkIn) errors.checkIn = 'Tanggal check-in wajib diisi.'

  if (!form.checkOut) errors.checkOut = 'Tanggal check-out wajib diisi.'
  else if (nights < 1) errors.checkOut = 'Check-out harus setelah check-in.'

  if (form.guests < 1) errors.guests = 'Minimal 1 tamu.'
  else if (room && form.guests > room.capacity)
    errors.guests = `Maksimal ${room.capacity} tamu untuk kamar ini.`

  return errors
}
