const rupiahFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

/** 300000 → "Rp 300.000" */
export const formatRupiah = (value) => rupiahFormatter.format(value)

/** 300000 → "300" (untuk papan menu/label harga "dalam ribu") */
export const formatThousands = (value) => String(Math.round(value / 1000))
