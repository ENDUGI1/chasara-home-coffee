import Button from '../ui/Button'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import TextLink from '../ui/TextLink'
import StonePaving from '../room/StonePaving'
import { BOOKING_PATH } from '../../data/navigation'
import { DEFAULT_ROOM, roomGallery } from '../../data/rooms'
import { formatRupiah } from '../../lib/format'

export default function RoomFeature() {
  const room = DEFAULT_ROOM

  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <SectionHeading title={`${room.name}, ${formatRupiah(room.price)} semalam`} lead={room.description} />
          <div className="flex flex-wrap items-center gap-6">
            <Button to={`${BOOKING_PATH}?kamar=${room.id}`}>Pesan kamar</Button>
            <TextLink to="/kamar">Lihat fasilitas dan aturan</TextLink>
          </div>
        </div>
        <StonePaving images={roomGallery} className="mt-12" />
      </Container>
    </section>
  )
}
