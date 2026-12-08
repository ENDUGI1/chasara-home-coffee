import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import TextLink from '../ui/TextLink'
import SectionHeading from '../ui/SectionHeading'
import StayPolicies from '../room/StayPolicies'

export default function StayInfo() {
  return (
    <section className="py-28 lg:py-36">
      <Container>
        <SectionHeading
          align="center"
          label="Informasi menginap"
          title={
            <>
              Datang lebih awal, <em>pulang lebih santai</em>
            </>
          }
        />
        <Reveal className="mt-16">
          <StayPolicies />
        </Reveal>
        <div className="mt-16 text-center">
          <TextLink to="/kamar#aturan" className="text-teal-700">
            Aturan menginap
          </TextLink>
        </div>
      </Container>
    </section>
  )
}
