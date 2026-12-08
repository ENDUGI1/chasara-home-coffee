import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import FacilityList from '../room/FacilityList'
import { DEFAULT_ROOM } from '../../data/rooms'

export default function Amenities() {
  return (
    <section className="bg-bone-50 py-28 lg:py-36">
      <Container>
        <SectionHeading
          align="center"
          label="Fasilitas"
          title={
            <>
              Semua yang Anda <em>butuhkan</em>
            </>
          }
        />
        <Reveal className="mt-16">
          <FacilityList items={DEFAULT_ROOM.facilities} />
        </Reveal>
      </Container>
    </section>
  )
}
