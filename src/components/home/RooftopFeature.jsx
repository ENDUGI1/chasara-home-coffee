import Button from '../ui/Button'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import TextLink from '../ui/TextLink'
import MenuList from '../coffee/MenuList'
import OpenStatus from '../coffee/OpenStatus'
import { featuredMenu, menuItemCount } from '../../data/menu'
import { BRAND, COFFEE, CONTACTS, GREETINGS } from '../../data/site'
import { whatsappUrl } from '../../lib/whatsapp'

export default function RooftopFeature() {
  return (
    <section className="bg-laut-900 py-20 text-white lg:py-28">
      <Container className="grid gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <SectionHeading
            title="Sore di rooftop, kopi dari bar sendiri"
            lead={`${BRAND.coffee} ada di ${COFFEE.floor}, terbuka buat tamu yang menginap dan siapa saja yang mau mampir.`}
          />
          <OpenStatus className="mt-8" />
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Button to="/coffee">Lihat {menuItemCount} menu</Button>
            <TextLink href={whatsappUrl(CONTACTS.coffee.wa, GREETINGS.rooftop)}>Tanya sewa rooftop</TextLink>
          </div>
        </div>
        <MenuList items={featuredMenu} tone="dark" />
      </Container>
    </section>
  )
}
