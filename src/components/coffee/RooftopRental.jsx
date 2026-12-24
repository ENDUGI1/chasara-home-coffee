import Button from '../ui/Button'
import PhotoSplit from '../ui/PhotoSplit'
import SectionHeading from '../ui/SectionHeading'
import { ROOFTOP_PHOTOS } from '../../data/rooftop'
import { CONTACTS, GREETINGS } from '../../data/site'
import { whatsappUrl } from '../../lib/whatsapp'

/** Ajakan sewa rooftop untuk acara. */
export default function RooftopRental() {
  return (
    <PhotoSplit photo={ROOFTOP_PHOTOS.terrace} className="lg:h-[36rem]" photoClassName="object-[50%_85%]">
      <SectionHeading
        title="Sewa rooftop buat acaramu"
        lead="Bisa buat acara komunitas, kolaborasi, atau private party. Kasih tahu tanggal dan jumlah orangnya."
      />
      <Button href={whatsappUrl(CONTACTS.coffee.wa, GREETINGS.rooftop)} className="mt-8 self-start">
        Tanya sewa rooftop
      </Button>
    </PhotoSplit>
  )
}
