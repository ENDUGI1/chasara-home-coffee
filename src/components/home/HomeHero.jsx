import Button from '../ui/Button'
import PhotoSplit from '../ui/PhotoSplit'
import { BOOKING_PATH } from '../../data/navigation'
import { ROOFTOP_PHOTOS } from '../../data/rooftop'
import { DEFAULT_ROOM } from '../../data/rooms'
import { HOURS } from '../../data/site'
import { formatRupiah } from '../../lib/format'

/** Pembuka beranda: foto asli rooftop setinggi layar, berdampingan dengan ajakan memesan. */
export default function HomeHero() {
  return (
    <PhotoSplit
      photo={ROOFTOP_PHOTOS.sea}
      priority
      className="lg:h-[calc(100svh-4.5rem)] lg:min-h-[36rem]"
      photoClassName="object-[50%_58%]"
    >
      <h1 className="text-[clamp(1.75rem,4.3vw,4rem)] leading-[1.12] lg:max-w-[12ch]">
        <span className="block">Tidur nyenyak,</span> <span className="block">ngopi di rooftop.</span>
      </h1>
      <p className="mt-6 max-w-md text-lg">
        Guesthouse dan coffee shop di Klandasan, Balikpapan. Kamar {formatRupiah(DEFAULT_ROOM.price)} semalam, kopi di
        rooftop mulai jam {HOURS.coffeeOpen}.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to={BOOKING_PATH}>Pesan kamar</Button>
        <Button to="/kamar" variant="outlineLight">
          Lihat kamar
        </Button>
      </div>
    </PhotoSplit>
  )
}
