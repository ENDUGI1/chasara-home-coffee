import { useState } from 'react'
import { supabaseBookingRepository } from '../services/bookingRepository'

const SAVE_FAILED_MESSAGE =
  'Data belum tersimpan ke sistem kami, tapi kamu tetap bisa lanjut konfirmasi via WhatsApp.'

/**
 * Menyimpan booking lewat repository yang di-inject (default: Supabase).
 * Kegagalan penyimpanan tidak pernah memblokir tamu — alur WhatsApp tetap jalan.
 *
 * @param {{ isEnabled: boolean, create: (booking) => Promise<void> }} repository
 */
export function useBookingSubmit(repository = supabaseBookingRepository) {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  async function submit(booking) {
    if (!repository.isEnabled) return { saved: false }

    setSubmitting(true)
    setError(null)
    try {
      await repository.create(booking)
      return { saved: true }
    } catch (err) {
      console.error('[useBookingSubmit] Gagal menyimpan booking:', err)
      setError(SAVE_FAILED_MESSAGE)
      return { saved: false }
    } finally {
      setSubmitting(false)
    }
  }

  return { submit, submitting, error }
}
