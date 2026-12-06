import { formatLongDate } from '../../lib/dates'
import { formatRupiah } from '../../lib/format'

/** Menyusun teks WhatsApp konfirmasi reservasi dari objek booking. */
export function buildBookingMessage(booking) {
  return [
    'Halo Chasara Home,',
    '',
    'Saya ingin reservasi kamar:',
    '',
    `• Nama      : ${booking.name}`,
    `• Kamar     : ${booking.roomName}`,
    `• Check-in  : ${formatLongDate(booking.checkIn)}`,
    `• Check-out : ${formatLongDate(booking.checkOut)}`,
    `• Durasi    : ${booking.nights} malam`,
    `• Tamu      : ${booking.guests} orang`,
    `• Estimasi  : ${formatRupiah(booking.estimatedTotal)}`,
    '',
    `Catatan: ${booking.notes || '-'}`,
    '',
    'Mohon konfirmasinya. Terima kasih.',
  ].join('\n')
}
