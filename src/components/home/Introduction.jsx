import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import Ornament from '../ui/Ornament'
import { BRAND, LOCATION } from '../../data/site'

export default function Introduction() {
  return (
    <section className="py-28 lg:py-40">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <Ornament />
          <p className="mt-12 font-serif text-[clamp(1.6rem,3vw,2.35rem)] leading-[1.45] text-slate-900">
            Sebuah guesthouse kecil di {LOCATION.area}, Balikpapan. Kamar yang bersih dan tenang untuk
            beristirahat — dan <em className="text-teal-700">{BRAND.coffee}</em> di lantai tiga untuk
            menutup hari.
          </p>
          <p className="label mt-12 text-mist-500">{BRAND.name}</p>
        </Reveal>
      </Container>
    </section>
  )
}
