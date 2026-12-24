import Button from '../ui/Button'
import Container from '../ui/Container'
import Photo from '../ui/Photo'
import SectionHeading from '../ui/SectionHeading'
import TextLink from '../ui/TextLink'
import MenuList from '../coffee/MenuList'
import OpenStatus from '../coffee/OpenStatus'
import { featuredMenu, menuItemCount } from '../../data/menu'
import { ROOFTOP_PHOTOS } from '../../data/rooftop'
import { BRAND, COFFEE, CONTACTS, GREETINGS } from '../../data/site'
import { whatsappUrl } from '../../lib/whatsapp'

export default function RooftopFeature() {
  return (
    <section className="bg-laut-900 py-20 text-white lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="aspect-[4/5]">
          <Photo {...ROOFTOP_PHOTOS.counter} sizes="(min-width: 1024px) 40vw, 100vw" className="object-[50%_70%]" />
        </div>
        <div>
          <SectionHeading
            title="Sore di rooftop, kopi dari bar sendiri"
            lead={`${BRAND.coffee} ada di ${COFFEE.floor}, terbuka buat tamu yang menginap dan siapa saja yang mau mampir.`}
          />
          <OpenStatus className="mt-6" />
          <MenuList items={featuredMenu} tone="dark" className="mt-8" />
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button to="/coffee">Lihat {menuItemCount} menu</Button>
            <TextLink href={whatsappUrl(CONTACTS.coffee.wa, GREETINGS.rooftop)}>Tanya sewa rooftop</TextLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
