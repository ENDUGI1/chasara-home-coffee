import Container from '../ui/Container'
import Button from '../ui/Button'
import { BOOKING_PATH } from '../../data/navigation'
import { CONTACTS, GREETINGS } from '../../data/site'
import { whatsappUrl } from '../../lib/whatsapp'

/** Ajakan penutup halaman: pesan via form atau langsung chat. */
export default function ClosingCta() {
  return (
    <section className="bg-amber-400 text-ink-900">
      <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
        <h2 className="text-[clamp(2.75rem,7vw,6rem)] leading-[0.9] lg:col-span-8">
          Sudah ada tanggal yang cocok?
        </h2>
        <div className="flex flex-col gap-3 lg:col-span-4">
          <Button to={BOOKING_PATH} variant="dark" size="lg">
            Isi form reservasi
          </Button>
          <Button href={whatsappUrl(CONTACTS.reservation.wa, GREETINGS.home)} variant="outline" size="lg">
            Chat WA {CONTACTS.reservation.label}
          </Button>
        </div>
      </Container>
    </section>
  )
}
