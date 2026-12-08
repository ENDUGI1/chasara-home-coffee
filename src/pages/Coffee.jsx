import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import Ornament from '../components/ui/Ornament'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import MenuBoard from '../components/coffee/MenuBoard'
import { menu } from '../data/menu'
import { BRAND, COFFEE, CONTACTS, GREETINGS, HOURS } from '../data/site'
import { whatsappUrl } from '../lib/whatsapp'

const INFO = [
  ['Lokasi', `${COFFEE.floor}, ${BRAND.home}`],
  ['Jam buka', `${COFFEE.days}, ${HOURS.coffeeOpen}–${HOURS.coffeeClose} ${HOURS.timezone}`],
  ['Untuk', 'Tamu menginap & umum'],
]

function CoffeeInfo() {
  return (
    <dl className="mx-auto grid max-w-3xl gap-8 border-t border-bone-50/15 pt-10 sm:grid-cols-3">
      {INFO.map(([label, value]) => (
        <div key={label}>
          <dt className="label text-bone-200/50">{label}</dt>
          <dd className="mt-3 font-serif text-lg">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function Coffee() {
  return (
    <>
      <PageHeader
        tone="dark"
        label={`${BRAND.coffee} · ${COFFEE.floor}`}
        title={
          <>
            Secangkir kopi, <em className="text-teal-200">sejuta inspirasi</em>
          </>
        }
        lead="Kedai kopi di lantai tiga Chasara Home. Kopi, teh, dan camilan hangat — setiap sore hingga malam."
      >
        <CoffeeInfo />
      </PageHeader>

      <section className="py-28 lg:py-36">
        <Container>
          <div className="text-center">
            <p className="label text-teal-700">Menu</p>
            <h2 className="mt-5 text-[clamp(2.5rem,5vw,3.75rem)]">
              Dari bar <em>kami</em>
            </h2>
            <p className="mt-5 text-sm italic text-mist-600">Harga dalam ribuan rupiah</p>
            <Ornament className="mt-10" />
          </div>
          <div className="mt-20">
            <MenuBoard groups={menu} />
          </div>
        </Container>
      </section>

      <section className="bg-slate-900 py-28 text-bone-50 lg:py-36">
        <Container className="flex flex-col items-center text-center">
          <SectionHeading
            align="center"
            tone="dark"
            label="Ruang untuk acara"
            title={
              <>
                Kolaborasi, event, <em className="text-teal-200">&amp; private party</em>
              </>
            }
            lead="Lantai tiga dapat digunakan untuk acara komunitas, kolaborasi, hingga perayaan kecil. Hubungi kami untuk tanggal dan kebutuhan Anda."
          />
          <Reveal className="mt-12">
            <Button href={whatsappUrl(CONTACTS.coffee.wa, GREETINGS.coffee)} variant="light">
              WhatsApp {CONTACTS.coffee.label}
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
