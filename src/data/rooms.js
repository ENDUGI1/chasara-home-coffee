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
      'Kamar yang tenang dengan double bed, headboard beludru, dan cahaya hangat di dinding — dilengkapi kamar mandi dalam dengan air panas.',
    image: '/images/room-01.jpeg',
  },
]

export const roomGallery = [
  { src: '/images/hero-headboard.jpeg', alt: 'Headboard beludru dengan cahaya hangat di Deluxe Room' },
  { src: '/images/room-01.jpeg', alt: 'Tempat tidur Deluxe Room dengan lukisan di dinding' },
  { src: '/images/room-04.jpeg', alt: 'Area TV dan meja di Deluxe Room' },
  { src: '/images/room-07.jpeg', alt: 'Meja, kulkas mini, dan lemari Deluxe Room' },
  { src: '/images/bath-01.jpeg', alt: 'Kamar mandi dalam dengan shower dan water heater' },
  { src: '/images/bath-02.jpeg', alt: 'Wastafel dan cermin kamar mandi' },
  { src: '/images/desk.jpeg', alt: 'Meja kerja, TV, dan kulkas mini Deluxe Room' },
]

export const DEFAULT_ROOM = rooms[0]

export const getRoomById = (id) => rooms.find((room) => room.id === Number(id)) ?? null
