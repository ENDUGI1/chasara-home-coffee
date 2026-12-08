import Container from '../ui/Container'
import Button from '../ui/Button'
import { BOOKING_PATH } from '../../data/navigation'
import { CONTACTS, GREETINGS } from '../../data/site'
import { whatsappUrl } from '../../lib/whatsapp'

/** Ajakan reservasi penutup dengan foto penuh. */
export default function ClosingCta({ image = '/images/room-02.jpeg' }) {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-bone-50">
      <img src={image} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_40%]" />
      <div aria-hidden className="absolute inset-0 bg-slate-950/65" />
      <Container className="relative flex flex-col items-center py-32 text-center lg:py-44">
        <p className="label text-teal-200">Reservasi</p>
        <h2 className="mt-6 max-w-3xl text-[clamp(2.5rem,5.5vw,4.5rem)]">
          Rencanakan <em className="text-teal-200">masa inap</em> Anda
        </h2>
        <p className="mt-6 max-w-md text-[1.0625rem] leading-[1.85] text-bone-200/80">
          Isi tanggal kedatangan, kami konfirmasi langsung melalui WhatsApp.
        </p>
        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Button to={BOOKING_PATH} variant="light">
            Reservasi sekarang
          </Button>
          <Button href={whatsappUrl(CONTACTS.reservation.wa, GREETINGS.home)} variant="outlineLight">
            WhatsApp {CONTACTS.reservation.label}
          </Button>
        </div>
      </Container>
    </section>
  )
}
