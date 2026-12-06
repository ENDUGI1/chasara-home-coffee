import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import MenuList from '../coffee/MenuList'
import { featuredMenu } from '../../data/menu'
import { BRAND, COFFEE, HOURS } from '../../data/site'

/** Cuplikan Chasara Coffee bertema malam (buka sore hingga malam). */
export default function CoffeeNight() {
  return (
    <section className="relative overflow-hidden bg-ink-900 py-20 text-paper-50 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-amber-500/15 blur-[120px]"
      />
      <Container className="relative grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            tone="dark"
            index="02"
            label={`${BRAND.coffee} · ${COFFEE.floor}`}
            title="Buka saat matahari turun."
            lead={`${BRAND.coffeeTagline}. Terbuka untuk tamu menginap maupun umum.`}
          />

          <Reveal className="mt-12 border-t border-paper-50/15 pt-6">
            <p className="eyebrow text-paper-200/60">{COFFEE.days}</p>
            <p className="mt-2 whitespace-nowrap font-display text-[clamp(2.5rem,4.4vw,4rem)] leading-none text-amber-400">
              {HOURS.coffeeOpen}
              <span className="text-paper-200/40"> — </span>
              {HOURS.coffeeClose}
            </p>
            <Button to="/coffee" variant="amber" className="mt-10">
              Menu lengkap
            </Button>
          </Reveal>
        </div>

        <Reveal delay={100} className="lg:col-span-6 lg:col-start-7">
          <div className="flex items-baseline justify-between border-b-2 border-amber-400 pb-3">
            <h3 className="text-3xl">Pilihan malam ini</h3>
            <span className="eyebrow text-paper-200/60">harga dalam ribu</span>
          </div>
          <MenuList items={featuredMenu} className="mt-2" />
        </Reveal>
      </Container>
    </section>
  )
}
