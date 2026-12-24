import Button from '../ui/Button'
import Container from '../ui/Container'
import GlassBand from '../scene/GlassBand'
import HourSlider from '../scene/HourSlider'
import SkyScene from '../scene/SkyScene'
import { useSky } from '../../features/sky/useSky'
import { useSunIntro } from '../../hooks/useSunIntro'
import { BOOKING_PATH } from '../../data/navigation'
import { DEFAULT_ROOM } from '../../data/rooms'
import { COFFEE, HOURS } from '../../data/site'
import { formatRupiah } from '../../lib/format'

/** Pemandangan dari rooftop Chasara, langitnya mengikuti jam Balikpapan. */
export default function SkyHero() {
  const { sky } = useSky()
  useSunIntro()

  return (
    <section
      className="relative flex min-h-[max(100svh,44rem)] max-sm:min-h-[max(100svh,49rem)] flex-col overflow-hidden"
      style={{ color: sky.ink, backgroundColor: sky.top }}
    >
      <SkyScene sky={sky} />

      <Container className="relative flex-1 pt-24 lg:pt-28">
        <h1 className="max-w-[15ch] text-[clamp(1.875rem,5vw,4.25rem)] leading-[1.1]">
          Naik ke {COFFEE.floor}, lautnya kelihatan.
        </h1>
        <p className="mt-5 max-w-md text-lg font-medium leading-normal">
          Guesthouse dan coffee shop di Klandasan, Balikpapan. Kamar {formatRupiah(DEFAULT_ROOM.price)} semalam, kopi
          di rooftop mulai jam {HOURS.coffeeOpen}.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button to={BOOKING_PATH}>Pesan kamar</Button>
          <Button to="/coffee" variant={sky.isDark ? 'outlineLight' : 'outline'}>
            Lihat menu
          </Button>
        </div>
      </Container>

      <div className="relative" style={{ color: sky.glassInk }}>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[8.9rem] opacity-90"
          style={{ backgroundColor: sky.glass }}
        />
        <Container className="relative">
          <HourSlider />
        </Container>
        <GlassBand className="relative pb-6 pt-1 opacity-35" />
      </div>
    </section>
  )
}
