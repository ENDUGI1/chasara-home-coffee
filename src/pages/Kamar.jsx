import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import FacilityList from '../components/room/FacilityList'
import HouseRules from '../components/room/HouseRules'
import MonthlyStay from '../components/room/MonthlyStay'
import RoomDetails from '../components/room/RoomDetails'
import StayPolicies from '../components/room/StayPolicies'
import StonePaving from '../components/room/StonePaving'
import LocationCta from '../components/shared/LocationCta'
import { BOOKING_PATH } from '../data/navigation'
import { DEFAULT_ROOM, roomGallery } from '../data/rooms'
import { formatRupiah } from '../lib/format'

export default function Kamar() {
  const room = DEFAULT_ROOM

  return (
    <>
      <PageHeader title={room.name} lead={room.description} />

      <section className="py-16 lg:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
            <div>
              <p className="font-display text-4xl tracking-tight">{formatRupiah(room.price)}</p>
              <p className="mt-1 text-batu-600">per malam, harga nett</p>
              <Button to={`${BOOKING_PATH}?kamar=${room.id}`} className="mt-6">
                Pesan kamar
              </Button>
            </div>
            <RoomDetails room={room} />
          </div>
          <StonePaving images={roomGallery} className="mt-12" />
        </Container>
      </section>

      <section id="fasilitas" className="scroll-mt-20 pb-16 lg:pb-24">
        <Container>
          <SectionHeading title="Yang ada di kamar" />
          <FacilityList items={room.facilities} className="mt-10" />
        </Container>
      </section>

      <section className="pb-16 lg:pb-24">
        <Container>
          <SectionHeading title="Jam datang dan pulang" />
          <StayPolicies className="mt-10" />
          <MonthlyStay className="mt-14" />
        </Container>
      </section>

      <section id="aturan" className="scroll-mt-20 bg-laut-900 py-16 text-white lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <SectionHeading title="Aturan menginap" />
          <HouseRules />
        </Container>
      </section>

      <LocationCta />
    </>
  )
}
