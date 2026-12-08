import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import MenuList from '../coffee/MenuList'
import { featuredMenu } from '../../data/menu'
import { BRAND, COFFEE, HOURS } from '../../data/site'

/** Cuplikan Chasara Coffee di latar gelap. */
export default function CoffeeSection() {
  return (
    <section className="bg-slate-900 py-28 text-bone-50 lg:py-40">
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <p className="label text-teal-300">{COFFEE.floor}</p>
          <h2 className="mt-5 text-[clamp(2.75rem,5vw,4.25rem)]">
            Chasara <em className="text-teal-200">Coffee</em>
          </h2>
          <p className="mt-6 font-serif text-xl italic text-bone-200/80">{BRAND.coffeeTagline}.</p>
          <p className="mt-6 max-w-md text-[1.0625rem] leading-[1.85] text-bone-200/70">
            Kedai kopi di lantai tiga Chasara Home — terbuka untuk tamu menginap maupun umum, juga
            untuk kolaborasi, event, dan private party.
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-bone-50/10 pt-8">
            <div>
              <dt className="label text-bone-200/50">Buka</dt>
              <dd className="mt-2 font-serif text-2xl">{COFFEE.days}</dd>
            </div>
            <div>
              <dt className="label text-bone-200/50">Jam</dt>
              <dd className="mt-2 font-serif text-2xl">
                {HOURS.coffeeOpen}–{HOURS.coffeeClose}
              </dd>
            </div>
          </dl>

          <Button to="/coffee" variant="outlineLight" className="mt-12">
            Lihat menu lengkap
          </Button>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-6 lg:col-start-7">
          <div className="flex items-baseline justify-between border-b border-bone-50/20 pb-5">
            <h3 className="text-2xl italic">Pilihan favorit</h3>
            <span className="label text-[0.625rem] text-bone-200/50">Dalam ribu rupiah</span>
          </div>
          <MenuList items={featuredMenu} tone="dark" />
        </Reveal>
      </Container>
    </section>
  )
}
