import Container from '../ui/Container'
import Reveal from '../ui/Reveal'

const PHOTOS = [
  { src: '/images/desk.jpeg', alt: 'Meja, TV, dan kulkas mini', caption: 'Meja kerja & TV' },
  { src: '/images/pillows.jpeg', alt: 'Bantal dan guling berlapis sprei putih', caption: 'Sprei putih bergaris' },
  { src: '/images/bath-01.jpeg', alt: 'Kamar mandi dengan shower air panas', caption: 'Shower air panas' },
]

/** Tiga foto detail kamar berderet dengan keterangan miring. */
export default function PhotoTriptych() {
  return (
    <section className="pb-28 lg:pb-40">
      <Container className="grid gap-6 sm:grid-cols-3 lg:gap-8">
        {PHOTOS.map((photo, i) => (
          <Reveal key={photo.src} as="figure" delay={i * 150} className={i === 1 ? 'sm:mt-16' : ''}>
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out hover:scale-[1.04]"
              />
            </div>
            <figcaption className="mt-4 font-serif text-lg italic text-slate-600">{photo.caption}</figcaption>
          </Reveal>
        ))}
      </Container>
    </section>
  )
}
