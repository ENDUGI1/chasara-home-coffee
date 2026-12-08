// ============================================================
// Informasi resmi Chasara Home & Coffee (sumber: client).
// Hanya data — tanpa logika & tanpa markup.
// ============================================================

export const BRAND = {
  name: 'Chasara Home & Coffee',
  home: 'Chasara Home',
  coffee: 'Chasara Coffee',
  tagline: 'Nyaman menginap, nikmat ngopi',
  coffeeTagline: 'Secangkir kopi, sejuta inspirasi',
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

/** Nomor WhatsApp dalam format internasional tanpa "+". */
export const CONTACTS = {
  reservation: { label: '0878-9820-3915', wa: '6287898203915', role: 'Reservasi kamar' },
  alternate: { label: '0813-5041-4621', wa: '6281350414621', role: 'Chasara Home' },
  coffee: { label: '0882-1000-4155', wa: '6288210004155', role: 'Chasara Coffee & event' },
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
  floor: 'Lantai 3',
  days: 'Setiap hari',
  services: ['Kolaborasi', 'Event komunitas', 'Private party'],
}

/** Pesan pembuka default untuk tombol WhatsApp. */
export const GREETINGS = {
  home: 'Halo Chasara Home, saya ingin bertanya.',
  coffee: 'Halo Chasara Coffee, saya ingin bertanya soal event/reservasi tempat.',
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
    note: 'Mohon tunjukkan KTP/paspor saat kedatangan.',
  },
  {
    id: 'check-out',
    title: 'Check-out',
    value: `${HOURS.checkOut} ${HOURS.timezone}`,
    note: 'Perlu waktu lebih? Tersedia late check-out.',
  },
  {
    id: 'early-check-in',
    title: 'Early check-in',
    price: 90000,
    promo: true,
    note: 'Normalnya 30% dari harga kamar. Saat ini tanpa biaya.',
  },
  {
    id: 'late-check-out',
    title: 'Late check-out',
    price: 90000,
    note: '30% dari harga kamar, pukul 13.00–17.00 WITA.',
  },
]
