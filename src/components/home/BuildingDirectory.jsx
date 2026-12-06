import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { DEFAULT_ROOM } from '../../data/rooms'
import { BRAND, COFFEE, HOURS } from '../../data/site'

const ENTRIES = [
  {
    level: 'Lt. 3',
    name: BRAND.coffee,
    detail: `Kopi, teh & camilan · ${COFFEE.days.toLowerCase()} ${HOURS.coffeeOpen}–${HOURS.coffeeClose}`,
    to: '/coffee',
    action: 'Lihat menu',
  },
  {
    level: 'Kamar',
    name: BRAND.home,
    detail: `${DEFAULT_ROOM.name} · ${DEFAULT_ROOM.bed.toLowerCase()} · maks. ${DEFAULT_ROOM.capacity} tamu`,
    to: '/kamar',
    action: 'Lihat kamar',
  },
]

/** Papan direktori gedung — menjelaskan konsep satu gedung, dua usaha. */
export default function BuildingDirectory() {
  return (
    <section className="py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12">
        <SectionHeading
          className="lg:col-span-5"
          label="Satu gedung"
          title="Dua cerita di bawah satu atap."
          lead="Istirahat di kamar, lalu naik ke lantai tiga saat sore. Tidak perlu ke mana-mana."
        />

        <Reveal className="lg:col-span-7">
          <div className="bg-harbor-800 p-3 text-paper-50 sm:p-4">
            <p className="eyebrow flex justify-between border-b border-paper-50/15 px-3 pb-3 pt-1 text-paper-200/60">
              <span>Direktori gedung</span>
              <span>Chasara</span>
            </p>
            <ul>
              {ENTRIES.map((entry) => (
                <li key={entry.name} className="border-b border-paper-50/10 last:border-b-0">
                  <Link
                    to={entry.to}
                    className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 px-3 py-6 transition-colors hover:bg-harbor-700"
                  >
                    <span className="eyebrow text-amber-400">{entry.level}</span>
                    <span>
                      <span className="block font-display text-2xl sm:text-3xl">{entry.name}</span>
                      <span className="mt-1 block text-sm text-paper-200/70">{entry.detail}</span>
                    </span>
                    <span className="eyebrow hidden items-center gap-2 text-paper-200/70 transition-colors group-hover:text-amber-400 sm:flex">
                      {entry.action}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
