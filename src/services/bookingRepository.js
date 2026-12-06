import { supabase, isSupabaseConfigured } from '../lib/supabase'

const TABLE = 'chasara_bookings'

/** Memetakan objek domain booking → baris tabel Supabase. */
const toRow = (booking) => ({
  nama: booking.name,
  nomor_hp: booking.phone,
  tipe_kamar: booking.roomName,
  check_in: booking.checkIn,
  check_out: booking.checkOut,
  jumlah_tamu: booking.guests,
  catatan: booking.notes || null,
  estimasi_harga: booking.estimatedTotal,
})

/**
 * Repository booking berbasis Supabase.
 * Komponen/hook bergantung pada bentuk { isEnabled, create } — bukan pada Supabase —
 * sehingga penyimpanan bisa diganti (mis. API lain atau mock saat testing).
 */
export const supabaseBookingRepository = {
  isEnabled: isSupabaseConfigured,

  async create(booking) {
    const { error } = await supabase.from(TABLE).insert([toRow(booking)])
    if (error) throw error
  },
}
