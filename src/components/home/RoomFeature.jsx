import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import TextLink from '../ui/TextLink'
import PriceTag from '../room/PriceTag'
import RoomDetails from '../room/RoomDetails'
import { BOOKING_PATH } from '../../data/navigation'
import { DEFAULT_ROOM } from '../../data/rooms'

export default function RoomFeature() {
  const room = DEFAULT_ROOM

  return (
    <section className="pb-28 lg:pb-40">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-7">
          <div className="aspect-[4/5] overflow-hidden lg:aspect-[5/6]">
            <img src={room.image} alt={`${room.name} Chasara Home`} loading="lazy" className="h-full w-full object-cover" />
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-5">
          <p className="label text-teal-700">Kamar</p>
          <h2 className="mt-5 text-[clamp(2.5rem,4.6vw,3.75rem)]">
            Deluxe <em>Room</em>
          </h2>
          <p className="mt-6 text-[1.0625rem] leading-[1.85] text-slate-600">{room.description}</p>
          <RoomDetails room={room} className="mt-10" />
          <PriceTag price={room.price} note={room.priceNote} className="mt-10" />
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <Button to={`${BOOKING_PATH}?kamar=${room.id}`}>Reservasi</Button>
            <TextLink to="/kamar">Detail kamar</TextLink>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
