// ============================================================
// Informasi resmi Chasara Home & Coffee (sumber: client).
// Hanya data — tanpa logika & tanpa markup.
// ============================================================

export const BRAND = {
  name: 'Chasara Home & Coffee',
  home: 'Chasara Home',
  coffee: 'Chasara Coffee',
}

export const LOCATION = {
  street: 'Jl. Kampung Pinisi',
  area: 'Klandasan',
  district: 'Balikpapan Selatan',
  city: 'Balikpapan',
  province: 'Kalimantan Timur',
  get full() {
    return `${this.street}, ${this.area}, ${this.district}, ${this.province}`
  },
  get mapsQuery() {
    return `${this.street}, ${this.area}, ${this.district}`
  },
}

const mapsQuery = encodeURIComponent(LOCATION.mapsQuery)

export const MAPS_EMBED = `https://www.google.com/maps?q=${mapsQuery}&output=embed`
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`

/** Nomor WhatsApp dalam format internasional tanpa "+". */
export const CONTACTS = {
  reservation: { label: '0878-9820-3915', wa: '6287898203915', role: 'Pesan kamar' },
  alternate: { label: '0813-5041-4621', wa: '6281350414621', role: 'Chasara Home (cadangan)' },
  coffee: { label: '0882-1000-4155', wa: '6288210004155', role: 'Coffee dan sewa rooftop' },
}

export const SOCIAL = {
  instagram: { handle: 'guesthouse_chasara', url: 'https://instagram.com/guesthouse_chasara' },
}

export const HOURS = {
  timezone: 'WITA',
  checkIn: '14.00',
  checkOut: '12.00',
  coffeeOpen: '16.00',
  coffeeClose: '22.00',
}

export const COFFEE = {
  floor: 'lantai\u00a03',
  days: 'Setiap hari',
}

/** Pesan pembuka default untuk tombol WhatsApp. */
export const GREETINGS = {
  home: 'Halo Chasara Home, saya mau tanya soal kamar.',
  coffee: 'Halo Chasara Coffee, saya mau tanya.',
  rooftop: 'Halo Chasara Coffee, saya mau tanya soal sewa rooftop.',
  monthly: 'Halo Chasara Home, saya mau tanya harga sewa kamar bulanan.',
}

/** Peraturan menginap (poster resmi Chasara Home). */
export const HOUSE_RULES = [
  `Check-in ${HOURS.checkIn}, check-out ${HOURS.checkOut} ${HOURS.timezone}.`,
  'Wajib menunjukkan KTP/paspor saat check-in.',
  'Dilarang merokok di kamar. Denda Rp500.000.',
  'Dilarang membawa hewan peliharaan.',
  'Mohon menjaga kebersihan dan selalu mengunci kamar.',
  'Kerusakan fasilitas menjadi tanggung jawab tamu.',
  'Dilarang membawa alkohol dan senjata tajam.',
  'Dilarang melakukan tindakan asusila maupun melanggar hukum.',
]

/** Layanan tambahan jam masuk/keluar. price dalam Rupiah (nett). */
export const STAY_POLICIES = [
  {
    id: 'check-in',
    title: 'Check-in',
    value: `${HOURS.checkIn} ${HOURS.timezone}`,
    note: 'Tunjukkan KTP atau paspor waktu datang.',
  },
  {
    id: 'check-out',
    title: 'Check-out',
    value: `${HOURS.checkOut} ${HOURS.timezone}`,
    note: 'Mau lebih lama? Ambil late check-out.',
  },
  {
    id: 'early-check-in',
    title: 'Early check-in',
    price: 90000,
    promo: true,
    note: 'Biasanya 30% dari harga kamar. Sekarang lagi gratis.',
  },
  {
    id: 'late-check-out',
    title: 'Late check-out',
    price: 90000,
    note: '30% dari harga kamar, untuk jam 13.00–17.00.',
  },
]
