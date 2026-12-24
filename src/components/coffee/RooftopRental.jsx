import Button from '../ui/Button'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { CONTACTS, GREETINGS } from '../../data/site'
import { whatsappUrl } from '../../lib/whatsapp'

/** Ajakan sewa rooftop untuk acara. */
export default function RooftopRental() {
  return (
    <section className="bg-kaca-200 py-16 lg:py-24">
      <Container className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
        <SectionHeading
          title="Sewa rooftop buat acaramu"
          lead="Bisa buat acara komunitas, kolaborasi, atau private party. Kasih tahu tanggal dan jumlah orangnya."
        />
        <Button href={whatsappUrl(CONTACTS.coffee.wa, GREETINGS.rooftop)}>Tanya sewa rooftop</Button>
      </Container>
    </section>
  )
}
