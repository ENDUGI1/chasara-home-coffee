import Button from '../ui/Button'
import Photo from '../ui/Photo'
import { BOOKING_PATH } from '../../data/navigation'
import { DEFAULT_ROOM } from '../../data/rooms'
import { HOURS } from '../../data/site'
import { formatRupiah } from '../../lib/format'

/** Pembuka beranda: foto asli kamar setinggi layar, berdampingan dengan ajakan memesan. */
export default function HomeHero() {
  return (
    <section className="grid bg-laut-900 text-white lg:h-[calc(100svh-4.5rem)] lg:min-h-[36rem] lg:grid-cols-[1.05fr_1fr]">
      <div className="order-2 flex flex-col justify-center px-6 py-10 lg:order-1 lg:py-16 lg:pl-[max(3rem,calc((100vw-75rem)/2))] lg:pr-16">
        <h1 className="text-[clamp(1.75rem,4.3vw,4rem)] leading-[1.12] lg:max-w-[12ch]">
          <span className="block">Tidur nyenyak,</span> <span className="block">ngopi di rooftop.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg">
          Guesthouse dan coffee shop di Klandasan, Balikpapan. Kamar {formatRupiah(DEFAULT_ROOM.price)} semalam, kopi
          di rooftop mulai jam {HOURS.coffeeOpen}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to={BOOKING_PATH}>Pesan kamar</Button>
          <Button to="/kamar" variant="outlineLight">
            Lihat kamar
          </Button>
        </div>
      </div>
      <div className="order-1 h-[44svh] min-h-0 lg:order-2 lg:h-auto">
        <Photo
          src={DEFAULT_ROOM.image}
          alt="Deluxe Room Chasara: double bed, headboard beludru, dan lampu hangat"
          sizes="(min-width: 1024px) 50vw, 100vw"
          loading="eager"
          fetchpriority="high"
          className="object-[50%_62%]"
        />
      </div>
    </section>
  )
}
