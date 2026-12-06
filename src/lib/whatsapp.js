/**
 * Membuat URL wa.me dengan pesan yang sudah di-encode.
 * @param {string} number  nomor internasional tanpa "+" (mis. 6287898203915)
 * @param {string} message teks pesan
 */
export const whatsappUrl = (number, message = '') =>
  `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`
