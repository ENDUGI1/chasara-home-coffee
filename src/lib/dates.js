// Utilitas tanggal berbasis string ISO "YYYY-MM-DD" di zona waktu lokal.
// Sengaja tidak memakai Date.parse agar tidak bergeser karena UTC.

const MS_PER_DAY = 86_400_000

const pad = (n) => String(n).padStart(2, '0')

const toISO = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

const fromISO = (iso) => {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export const todayISO = () => toISO(new Date())

export const addDaysISO = (iso, days) => {
  const date = fromISO(iso)
  date.setDate(date.getDate() + days)
  return toISO(date)
}

export const nightsBetween = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0
  const nights = Math.round((fromISO(checkOut) - fromISO(checkIn)) / MS_PER_DAY)
  return Math.max(nights, 0)
}

export const formatLongDate = (iso) =>
  iso
    ? fromISO(iso).toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '-'

export const formatShortDate = (iso) =>
  iso ? fromISO(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) : '—'
