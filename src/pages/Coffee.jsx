import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import MenuList from '../components/coffee/MenuList'
import OpenStatus from '../components/coffee/OpenStatus'
import RooftopRental from '../components/coffee/RooftopRental'
import { menu } from '../data/menu'
import { ROOFTOP_PHOTOS } from '../data/rooftop'
import { BRAND, COFFEE } from '../data/site'

export default function Coffee() {
  return (
    <>
      <PageHeader
        title={BRAND.coffee}
        lead={`Kopi, minuman dingin, dan gorengan di rooftop ${COFFEE.floor}, sambil lihat laut.`}
        photo={ROOFTOP_PHOTOS.counter}
      >
        <OpenStatus />
      </PageHeader>

      <section className="py-16 lg:py-24">
        <Container className="gap-x-20 lg:columns-2">
          {menu.map((group) => (
            <section key={group.category} className="mb-14 break-inside-avoid">
              <h2 className="text-2xl">{group.category}</h2>
              <MenuList items={group.items} className="mt-4" />
            </section>
          ))}
        </Container>
      </section>

      <RooftopRental />
    </>
  )
}
