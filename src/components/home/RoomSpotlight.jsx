import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import TextLink from '../ui/TextLink'
import SectionHeading from '../ui/SectionHeading'
import PriceTag from '../room/PriceTag'
import FacilityList from '../room/FacilityList'
import { BOOKING_PATH } from '../../data/navigation'
import { DEFAULT_ROOM } from '../../data/rooms'

export default function RoomSpotlight() {
  const room = DEFAULT_ROOM

  return (
    <section className="border-t border-ink-900/10 py-20 lg:py-28">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="relative lg:col-span-6">
          <img
            src="/images/room-04.jpeg"
            alt="Area TV dan meja di Deluxe Room"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover sm:w-4/5"
          />
          <img
            src="/images/bath-01.jpeg"
            alt="Kamar mandi dalam dengan water heater"
            loading="lazy"
            className="absolute right-0 bottom-[-2rem] hidden aspect-[3/4] w-[38%] border-8 border-paper-100 object-cover sm:block"
          />
        </Reveal>

        <div className="lg:col-span-6 lg:pl-6">
          <SectionHeading index="01" label="Kamar" title={room.name} lead={room.description} />

          <Reveal className="mt-10">
            <PriceTag price={room.price} note={room.priceNote} />
            <FacilityList items={room.facilities} className="mt-10" />
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Button to={`${BOOKING_PATH}?kamar=${room.id}`}>Pesan kamar ini</Button>
              <TextLink to="/kamar">Galeri & aturan</TextLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
