import Button from '../ui/Button'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import TextLink from '../ui/TextLink'
import Pinisi from '../scene/Pinisi'
import { BOOKING_PATH } from '../../data/navigation'
import { LOCATION, MAPS_LINK } from '../../data/site'

/** Penutup halaman: letak Chasara dan ajakan memesan. */
export default function LocationCta() {
  return (
    <section className="relative overflow-hidden bg-kaca-200">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-14 bg-laut-500" />
      <Container className="relative grid items-end gap-10 pt-20 lg:grid-cols-[1.2fr_1fr] lg:pt-24">
        <div className="lg:pb-36">
          <SectionHeading
            title="Cari kami di Kampung Pinisi"
            lead={`${LOCATION.street}, ${LOCATION.area}, ${LOCATION.district}. Dekat laut.`}
          />
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button to={BOOKING_PATH}>Pesan kamar</Button>
            <TextLink href={MAPS_LINK}>Buka di Google Maps</TextLink>
          </div>
        </div>
        <Pinisi sail="#ffffff" hull="#a34f12" className="mb-6 w-full max-w-md justify-self-center lg:justify-self-end" />
      </Container>
    </section>
  )
}
