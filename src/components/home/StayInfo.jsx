import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import MonthlyStay from '../room/MonthlyStay'
import StayPolicies from '../room/StayPolicies'

export default function StayInfo() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <SectionHeading title="Jam datang dan pulang" />
        <StayPolicies className="mt-10" />
        <MonthlyStay className="mt-14" />
      </Container>
    </section>
  )
}
