// Data kamar Chasara Home (data resmi client).
// Saat ini tersedia 1 tipe kamar: Deluxe Room.

export const rooms = [
  {
    id: 1,
    slug: 'deluxe',
    name: 'Deluxe Room',
    price: 300000,
    priceNote: 'nett / malam',
    capacity: 2,
    bed: 'Double bed',
    bathroom: 'Kamar mandi dalam',
    available: true,
    facilities: [
      'Double bed',
      'AC',
      'Water heater',
      'Kulkas mini',
      'TV',
      'Lemari',
      'Dispenser umum',
      'Amenities',
    ],
    bathroomDetail: 'Shower air panas',
    description:
      'Double bed dengan headboard beludru, lampu hangat di belakangnya, meja, TV, dan kamar mandi dalam dengan air panas.',
    image: '/images/room-01.webp',
  },
]

export const roomGallery = [
  { src: '/images/hero-headboard.webp', alt: 'Headboard beludru dengan lampu hangat di belakangnya' },
  { src: '/images/room-06.webp', alt: 'TV, meja, dan kulkas mini di seberang tempat tidur' },
  { src: '/images/room-01.webp', alt: 'Double bed Deluxe Room dengan lukisan di dinding' },
  { src: '/images/bath-02.webp', alt: 'Wastafel dan cermin kamar mandi' },
  { src: '/images/room-04.webp', alt: 'Meja panjang dan AC di Deluxe Room' },
  { src: '/images/desk.webp', alt: 'Lemari, cermin, dan meja kerja' },
  { src: '/images/bath-01.webp', alt: 'Kamar mandi dalam dengan shower air panas' },
]

export const DEFAULT_ROOM = rooms[0]

export const getRoomById = (id) => rooms.find((room) => room.id === Number(id)) ?? null
