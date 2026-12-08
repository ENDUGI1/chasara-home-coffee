import Container from '../ui/Container'
import Button from '../ui/Button'
import { BOOKING_PATH } from '../../data/navigation'
import { HOURS, LOCATION } from '../../data/site'

const delay = (ms) => ({ animationDelay: `${ms}ms` })

export default function HomeHero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-slate-950 text-bone-50">
      <img
        src="/images/hero-headboard.jpeg"
        alt="Headboard beludru dan cahaya hangat di kamar Chasara Home"
        fetchpriority="high"
        className="slow-zoom absolute inset-0 h-full w-full object-cover object-[50%_55%]"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/35 to-slate-950/80" />

      <Container className="relative flex flex-1 flex-col items-center justify-center pt-28 pb-16 text-center">
        <p className="label fade-up text-teal-200">
          Guesthouse &amp; Coffee · {LOCATION.city}
        </p>
        <h1 className="fade-up mt-8 text-[clamp(3rem,8vw,6.75rem)] leading-[0.98]" style={delay(200)}>
          Nyaman menginap,
          <br />
          <em className="text-teal-200">nikmat ngopi.</em>
        </h1>
        <p className="fade-up mt-8 max-w-md text-[1.0625rem] leading-[1.85] text-bone-200/85" style={delay(400)}>
          Guesthouse yang tenang di {LOCATION.area}, dengan kedai kopi di lantai tiga.
        </p>
        <div className="fade-up mt-12 flex flex-col gap-4 sm:flex-row" style={delay(600)}>
          <Button to={BOOKING_PATH} variant="light">
            Reservasi kamar
          </Button>
          <Button to="/kamar" variant="outlineLight">
            Lihat kamar
          </Button>
        </div>
      </Container>

      <Container className="label relative flex justify-between gap-6 border-t border-bone-50/15 py-6 text-[0.625rem] text-bone-200/70">
        <span>
          {LOCATION.street}, {LOCATION.area}
        </span>
        <span className="hidden sm:inline">
          Check-in {HOURS.checkIn} · Check-out {HOURS.checkOut} {HOURS.timezone}
        </span>
      </Container>
    </section>
  )
}
