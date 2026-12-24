import { HOURS } from '../../data/site'
import { parseHour } from './clock'

const AT = {
  checkOut: parseHour(HOURS.checkOut),
  checkIn: parseHour(HOURS.checkIn),
  coffeeOpen: parseHour(HOURS.coffeeOpen),
  coffeeClose: parseHour(HOURS.coffeeClose),
}

/** Titik penting dalam sehari, ditandai di bawah penggeser jam. wideOnly: disembunyikan di HP. */
export const DAY_MARKS = [
  { hour: AT.checkOut, time: HOURS.checkOut, label: 'Check-out', wideOnly: true },
  { hour: AT.checkIn, time: HOURS.checkIn, label: 'Check-in', wideOnly: true },
  { hour: AT.coffeeOpen, time: HOURS.coffeeOpen, label: 'Kopi buka' },
  { hour: AT.coffeeClose, time: HOURS.coffeeClose, label: 'Kopi tutup' },
]

export const isCoffeeOpen = (hour) => hour >= AT.coffeeOpen && hour < AT.coffeeClose

/** Apa yang berlaku di Chasara pada jam tertentu. */
export function dayStatus(hour) {
  if (isCoffeeOpen(hour)) return `Rooftop buka, kopi sampai jam ${HOURS.coffeeClose}.`
  if (hour >= AT.coffeeClose) return `Kopi sudah tutup, buka lagi besok jam ${HOURS.coffeeOpen}.`
  if (hour >= AT.checkIn) return `Sudah bisa check-in. Kopi buka jam ${HOURS.coffeeOpen}.`
  if (hour >= AT.checkOut) return `Kamar lagi disiapkan, check-in jam ${HOURS.checkIn}.`
  return `Check-out sampai jam ${HOURS.checkOut}.`
}
