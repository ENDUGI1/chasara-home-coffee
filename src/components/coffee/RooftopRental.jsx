import Button from '../ui/Button'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import SkyScene from '../scene/SkyScene'
import { skyAt } from '../../features/sky/skyAt'
import { CONTACTS, GREETINGS } from '../../data/site'
import { whatsappUrl } from '../../lib/whatsapp'

const DUSK = skyAt(18.75)

/** Ajakan sewa rooftop, dengan suasana saat lampu mulai menyala. */
export default function RooftopRental() {
  return (
    <section className="relative overflow-hidden text-white" style={{ backgroundColor: DUSK.top }}>
      <SkyScene sky={DUSK} />
      <Container className="relative pb-80 pt-20 lg:pb-96 lg:pt-24">
        <SectionHeading
          title="Sewa rooftop buat acaramu"
          lead="Bisa buat acara komunitas, kolaborasi, atau private party. Kasih tahu tanggal dan jumlah orangnya."
        />
        <Button href={whatsappUrl(CONTACTS.coffee.wa, GREETINGS.rooftop)} className="mt-8">
          Tanya sewa rooftop
        </Button>
      </Container>
    </section>
  )
}
