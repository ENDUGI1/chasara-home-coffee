import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import TextLink from '../ui/TextLink'
import SectionHeading from '../ui/SectionHeading'
import StayPolicies from '../room/StayPolicies'

export default function BeforeYouCome() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading index="03" label="Sebelum datang" title="Jam masuk, jam keluar." />
          <TextLink to="/kamar#aturan" className="shrink-0">
            Baca aturan menginap
          </TextLink>
        </div>
        <Reveal className="mt-12">
          <StayPolicies />
        </Reveal>
      </Container>
    </section>
  )
}
