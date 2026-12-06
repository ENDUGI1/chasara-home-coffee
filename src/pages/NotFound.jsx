import Container from '../components/ui/Container'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <section className="py-28 lg:py-40">
      <Container>
        <p className="eyebrow text-chili-500">404</p>
        <h1 className="mt-6 max-w-3xl text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95]">
          Pintunya salah. Kamarnya di sebelah sini.
        </h1>
        <Button to="/" size="lg" className="mt-10">
          Kembali ke beranda
        </Button>
      </Container>
    </section>
  )
}
