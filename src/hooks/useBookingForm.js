import { useCallback, useMemo, useState } from 'react'
import { getRoomById } from '../data/rooms'
import { addDaysISO, nightsBetween, todayISO } from '../lib/dates'
import { validateBooking } from '../features/booking/validateBooking'

const createInitialForm = (roomId) => ({
  name: '',
  phone: '',
  roomId: roomId ? String(roomId) : '',
  checkIn: '',
  checkOut: '',
  guests: 1,
  notes: '',
})

/**
 * State + aturan form reservasi (tanpa UI & tanpa efek samping jaringan).
 * - Menjaga check-out selalu setelah check-in.
 * - Menyesuaikan jumlah tamu dengan kapasitas kamar.
 */
export function useBookingForm(initialRoomId) {
  const [form, setForm] = useState(() => createInitialForm(initialRoomId))
  const [errors, setErrors] = useState({})

  const room = getRoomById(form.roomId)
  const nights = nightsBetween(form.checkIn, form.checkOut)
  const total = room ? room.price * nights : 0

  const limits = useMemo(() => {
    const minCheckIn = todayISO()
    return {
      minCheckIn,
      minCheckOut: addDaysISO(form.checkIn || minCheckIn, 1),
      maxGuests: room?.capacity ?? 1,
    }
  }, [form.checkIn, room])

  const setField = useCallback((field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value }

      if (field === 'checkIn' && next.checkOut && next.checkOut <= value) {
        next.checkOut = addDaysISO(value, 1)
      }
      if (field === 'roomId') {
        const nextRoom = getRoomById(value)
        if (nextRoom) next.guests = Math.min(next.guests, nextRoom.capacity)
      }
      return next
    })
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }, [])

  /** Menjalankan validasi; mengembalikan nama field pertama yang tidak valid (atau null). */
  const validate = () => {
    const nextErrors = validateBooking(form, { room, nights })
    setErrors(nextErrors)
    return Object.keys(nextErrors)[0] ?? null
  }

  /** Objek domain booking yang siap disimpan / dikirim. */
  const toBooking = () => ({
    name: form.name.trim(),
    phone: form.phone.trim(),
    roomName: room?.name ?? '',
    checkIn: form.checkIn,
    checkOut: form.checkOut,
    nights,
    guests: Number(form.guests),
    notes: form.notes.trim(),
    estimatedTotal: total,
  })

  return { form, errors, room, nights, total, limits, setField, validate, toBooking }
}
