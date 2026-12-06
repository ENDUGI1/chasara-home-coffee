import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import MenuBoard from '../components/coffee/MenuBoard'
import { menu, menuItemCount } from '../data/menu'
import { BRAND, COFFEE, CONTACTS, GREETINGS, HOURS } from '../data/site'
import { whatsappUrl } from '../lib/whatsapp'

const INFO = [
  ['Lokasi', `${COFFEE.floor}, ${BRAND.home}`],
  ['Jam buka', `${COFFEE.days}, ${HOURS.coffeeOpen}–${HOURS.coffeeClose} ${HOURS.timezone}`],
  ['Untuk', 'Tamu menginap & umum'],
]

function CoffeeInfo() {
  return (
    <dl className="space-y-3">
      {INFO.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-6 border-b border-paper-50/15 pb-3">
          <dt className="eyebrow pt-1 text-paper-200/55">{label}</dt>
          <dd className="text-right text-paper-50">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function Coffee() {
  return (
    <div className="bg-ink-900 text-paper-50">
      <PageHeader
        tone="night"
        label={`${BRAND.coffee} · ${COFFEE.floor}`}
        title="Buka saat matahari turun."
        lead={`${BRAND.coffeeTagline}.`}
        aside={<CoffeeInfo />}
      />

      <section className="border-t border-paper-50/10 py-20 lg:py-28">
        <Container>
          <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading tone="dark" index="01" label={`${menuItemCount} menu`} title="Menu" />
            <p className="eyebrow text-paper-200/55">Harga dalam ribu rupiah</p>
          </div>
          <MenuBoard groups={menu} />
        </Container>
      </section>

      <section className="border-t border-paper-50/10 py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            tone="dark"
            index="02"
            label="Sewa tempat"
            title="Kolaborasi, event, atau private party?"
            lead="Lantai tiga bisa dipakai untuk acara komunitas, kolaborasi brand, sampai pesta kecil. Ngobrol dulu soal tanggal dan kebutuhanmu."
          />
          <Reveal className="lg:col-span-5">
            <ul className="mb-8 flex flex-wrap gap-2">
              {COFFEE.services.map((service) => (
                <li key={service} className="eyebrow border border-paper-50/25 px-3 py-1.5 text-paper-200">
                  {service}
                </li>
              ))}
            </ul>
            <Button href={whatsappUrl(CONTACTS.coffee.wa, GREETINGS.coffee)} variant="amber" size="lg" className="w-full">
              WA Coffee {CONTACTS.coffee.label}
            </Button>
          </Reveal>
        </Container>
      </section>
    </div>
  )
}
