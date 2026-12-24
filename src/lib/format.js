const rupiahFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

/** 300000 → "Rp300.000" */
export const formatRupiah = (value) => rupiahFormatter.format(value).replace(/\s/g, '')

/** 18000 → "18rb" (harga di daftar menu) */
export const formatShortPrice = (value) => `${Math.round(value / 1000)}rb`
