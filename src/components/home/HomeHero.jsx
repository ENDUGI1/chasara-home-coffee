import Container from '../ui/Container'
import Button from '../ui/Button'
import TextLink from '../ui/TextLink'
import { BOOKING_PATH } from '../../data/navigation'
import { DEFAULT_ROOM } from '../../data/rooms'
import { COFFEE, LOCATION } from '../../data/site'
import { formatThousands } from '../../lib/format'

const rise = (ms) => ({ animationDelay: `${ms}ms` })

export default function HomeHero() {
  return (
    <section className="border-b border-ink-900/10">
      <Container className="grid gap-12 pt-10 pb-14 lg:grid-cols-12 lg:gap-10 lg:pt-16 lg:pb-20">
        <div className="flex flex-col lg:col-span-7">
          <p className="eyebrow hero-rise text-chili-500">
            Guesthouse & kopi — {LOCATION.area}, {LOCATION.city}
          </p>

          <h1
            className="hero-rise mt-7 text-[clamp(2.75rem,11vw,5.5rem)] lg:text-[clamp(4rem,6.6vw,6.5rem)] leading-[0.88] tracking-[-0.025em]"
            style={rise(80)}
          >
            Tidur nyenyak.
            <br />
            <span className="text-harbor-700">Ngopi di</span>
            <br />
            <span className="text-harbor-700">lantai tiga.</span>
          </h1>

          <div className="hero-rise mt-auto pt-10" style={rise(180)}>
            <p className="max-w-md text-lg leading-relaxed text-ink-500">
              Chasara Home adalah guesthouse kecil di {LOCATION.street}. Satu gedung dengan Chasara
              Coffee di {COFFEE.floor.toLowerCase()} — tempat menutup hari dengan secangkir kopi.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Button to={BOOKING_PATH} size="lg">
                Pesan kamar
              </Button>
              <TextLink to="/kamar">Lihat kamarnya</TextLink>
            </div>
          </div>
        </div>

        <figure className="hero-rise relative lg:col-span-5" style={rise(240)}>
          <div className="relative">
            <img
              src={DEFAULT_ROOM.image}
              alt={`${DEFAULT_ROOM.name} Chasara Home dengan lampu hangat di balik headboard`}
              className="aspect-[4/5] w-full bg-ink-800 object-cover"
              fetchpriority="high"
            />
            <div className="absolute -bottom-5 -left-3 bg-amber-400 px-5 py-4 text-ink-900 shadow-[6px_6px_0_0_var(--color-ink-900)] sm:-left-6">
              <p className="eyebrow">{DEFAULT_ROOM.name}</p>
              <p className="mt-1 font-display text-3xl leading-none">
                Rp{formatThousands(DEFAULT_ROOM.price)}rb
                <span className="ml-1 font-sans text-sm">/ malam</span>
              </p>
            </div>
          </div>
          <figcaption className="eyebrow mt-10 text-right text-ink-400">
            Kamar Deluxe — lampu hangat, sprei putih bergaris.
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}
