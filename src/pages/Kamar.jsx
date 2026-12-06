import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import PriceTag from '../components/room/PriceTag'
import FacilityList from '../components/room/FacilityList'
import RoomGallery from '../components/room/RoomGallery'
import StayPolicies from '../components/room/StayPolicies'
import HouseRules from '../components/room/HouseRules'
import ClosingCta from '../components/shared/ClosingCta'
import { BOOKING_PATH } from '../data/navigation'
import { DEFAULT_ROOM, roomGallery } from '../data/rooms'

function RoomSpecs({ room }) {
  const specs = [
    ['Tempat tidur', room.bed],
    ['Kapasitas', `Maks. ${room.capacity} tamu`],
    ['Kamar mandi', room.bathroom],
    ['Status', room.available ? 'Tersedia' : 'Penuh'],
  ]

  return (
    <dl className="border-t border-ink-900/15">
      {specs.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-6 border-b border-ink-900/15 py-3.5">
          <dt className="eyebrow pt-1 text-ink-400">{label}</dt>
          <dd className="text-right text-[17px]">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function Kamar() {
  const room = DEFAULT_ROOM

  return (
    <>
      <PageHeader
        label="Kamar · Chasara Home"
        title={room.name}
        lead={room.description}
        aside={<PriceTag price={room.price} note={room.priceNote} />}
      />

      <section className="pb-20 lg:pb-28">
        <Container>
          <RoomGallery images={roomGallery} />
        </Container>
      </section>

      <section id="fasilitas" className="scroll-mt-28 border-t border-ink-900/10 py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <SectionHeading
            className="lg:col-span-5"
            index="01"
            label="Fasilitas"
            title="Semua yang ada di kamar."
          />
          <Reveal className="space-y-12 lg:col-span-7">
            <FacilityList items={room.facilities} />
            <RoomSpecs room={room} />
            <Button to={`${BOOKING_PATH}?kamar=${room.id}`} size="lg">
              Pesan {room.name}
            </Button>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-ink-900/10 py-20 lg:py-28">
        <Container>
          <SectionHeading index="02" label="Jam & biaya tambahan" title="Datang lebih awal, pulang lebih santai." />
          <Reveal className="mt-12">
            <StayPolicies />
          </Reveal>
        </Container>
      </section>

      <section id="aturan" className="scroll-mt-28 bg-harbor-800 py-20 text-paper-50 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <SectionHeading
            className="lg:col-span-4"
            tone="dark"
            index="03"
            label="Aturan menginap"
            title="Biar semua nyaman."
          />
          <Reveal className="lg:col-span-8">
            <HouseRules />
          </Reveal>
        </Container>
      </section>

      <ClosingCta />
    </>
  )
}
