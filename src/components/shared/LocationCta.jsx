import Button from '../ui/Button'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import TextLink from '../ui/TextLink'
import { BOOKING_PATH } from '../../data/navigation'
import { LOCATION, MAPS_LINK } from '../../data/site'

/** Penutup halaman: letak Chasara dan ajakan memesan. */
export default function LocationCta() {
  return (
    <section className="bg-kaca-200 py-16 lg:py-24">
      <Container className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
        <SectionHeading
          title="Cari kami di Kampung Pinisi"
          lead={`${LOCATION.street}, ${LOCATION.area}, ${LOCATION.district}. Dekat laut.`}
        />
        <div className="flex flex-wrap items-center gap-6">
          <Button to={BOOKING_PATH}>Pesan kamar</Button>
          <TextLink href={MAPS_LINK}>Buka di Google Maps</TextLink>
        </div>
      </Container>
    </section>
  )
}
