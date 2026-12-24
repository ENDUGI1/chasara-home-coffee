const WITA_OFFSET = 8

/** Jam di Balikpapan (0–24, pecahan) tanpa bergantung zona waktu perangkat. */
export const witaHour = (date = new Date()) =>
  ((date.getUTCHours() + WITA_OFFSET) % 24) + date.getUTCMinutes() / 60

/** "16.00" → 16 */
export const parseHour = (label) => {
  const [hours, minutes] = label.split('.').map(Number)
  return hours + minutes / 60
}
