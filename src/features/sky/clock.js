const WITA_OFFSET = 8

/** Jam di Balikpapan (0–24, pecahan) tanpa bergantung zona waktu perangkat. */
export const witaHour = (date = new Date()) =>
  ((date.getUTCHours() + WITA_OFFSET) % 24) + date.getUTCMinutes() / 60

/** 17.5 → "17.30" */
export const formatHour = (hour) => {
  const minutes = Math.floor(hour * 60 + 1e-6) % 1440
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}.${String(minutes % 60).padStart(2, '0')}`
}

/** "16.00" → 16 */
export const parseHour = (label) => {
  const [hours, minutes] = label.split('.').map(Number)
  return hours + minutes / 60
}
