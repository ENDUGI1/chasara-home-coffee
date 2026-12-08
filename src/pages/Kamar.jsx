import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import PriceTag from '../components/room/PriceTag'
import RoomDetails from '../components/room/RoomDetails'
import FacilityList from '../components/room/FacilityList'
import RoomGallery from '../components/room/RoomGallery'
import StayPolicies from '../components/room/StayPolicies'
import HouseRules from '../components/room/HouseRules'
import ClosingCta from '../components/shared/ClosingCta'
import { BOOKING_PATH } from '../data/navigation'
import { DEFAULT_ROOM, roomGallery } from '../data/rooms'

export default function Kamar() {
  const room = DEFAULT_ROOM

  return (
    <>
      <PageHeader
        image="/images/room-02.jpeg"
        label="Kamar · Chasara Home"
        title={
          <>
            Deluxe <em>Room</em>
          </>
        }
        lead={room.description}
      />

      <section className="py-28 lg:py-36">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              label="Tentang kamar"
              title={
                <>
                  Tenang, bersih, <em>hangat</em>
                </>
              }
            />
          </Reveal>
          <Reveal delay={150} className="lg:col-span-6 lg:col-start-7">
            <RoomDetails room={room} />
            <PriceTag price={room.price} note={room.priceNote} className="mt-10" />
            <Button to={`${BOOKING_PATH}?kamar=${room.id}`} className="mt-10">
              Reservasi {room.name}
            </Button>
          </Reveal>
        </Container>
      </section>

      <section className="pb-28 lg:pb-36">
        <Container>
          <RoomGallery images={roomGallery} />
        </Container>
      </section>

      <section id="fasilitas" className="scroll-mt-20 bg-bone-50 py-28 lg:py-36">
        <Container>
          <SectionHeading
            align="center"
            label="Fasilitas"
            title={
              <>
                Di dalam <em>kamar</em>
              </>
            }
          />
          <Reveal className="mt-16">
            <FacilityList items={room.facilities} />
          </Reveal>
        </Container>
      </section>

      <section className="py-28 lg:py-36">
        <Container>
          <SectionHeading
            align="center"
            label="Jam & layanan tambahan"
            title={
              <>
                Datang lebih awal, <em>pulang lebih santai</em>
              </>
            }
          />
          <Reveal className="mt-16">
            <StayPolicies />
          </Reveal>
        </Container>
      </section>

      <section id="aturan" className="scroll-mt-20 bg-slate-900 py-28 text-bone-50 lg:py-36">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <SectionHeading
            className="lg:col-span-4"
            tone="dark"
            label="Aturan menginap"
            title={
              <>
                Demi kenyamanan <em className="text-teal-200">bersama</em>
              </>
            }
          />
          <Reveal className="lg:col-span-8">
            <HouseRules />
          </Reveal>
        </Container>
      </section>

      <ClosingCta image="/images/pillows.jpeg" />
    </>
  )
}
