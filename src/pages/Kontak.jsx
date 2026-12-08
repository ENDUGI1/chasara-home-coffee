import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'
import { CONTACTS, GREETINGS, HOURS, LOCATION, SOCIAL } from '../data/site'
import { whatsappUrl } from '../lib/whatsapp'

const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(LOCATION.mapsQuery)}&output=embed`
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOCATION.mapsQuery)}`

const CHANNELS = [
  { label: CONTACTS.reservation.role, value: CONTACTS.reservation.label, href: whatsappUrl(CONTACTS.reservation.wa, GREETINGS.home) },
  { label: CONTACTS.alternate.role, value: CONTACTS.alternate.label, href: whatsappUrl(CONTACTS.alternate.wa, GREETINGS.home) },
  { label: CONTACTS.coffee.role, value: CONTACTS.coffee.label, href: whatsappUrl(CONTACTS.coffee.wa, GREETINGS.coffee) },
  { label: 'Instagram', value: `@${SOCIAL.instagram.handle}`, href: SOCIAL.instagram.url },
]

function InfoBlock({ label, children }) {
  return (
    <div className="border-t border-slate-900/10 py-8">
      <h2 className="label text-teal-700">{label}</h2>
      <div className="mt-4 text-[1.0625rem] leading-[1.85] text-slate-700">{children}</div>
    </div>
  )
}

export default function Kontak() {
  return (
    <>
      <PageHeader
        label="Kontak"
        title={
          <>
            Kunjungi <em>kami</em>
          </>
        }
        lead="Kami senang membantu pertanyaan seputar kamar, menginap, maupun Chasara Coffee."
      />

      <section className="pb-28 lg:pb-36">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <InfoBlock label="Alamat">
              <p className="font-serif text-2xl leading-snug text-slate-900">
                {LOCATION.street}, {LOCATION.area}
              </p>
              <p className="mt-2">
                {LOCATION.district}, {LOCATION.province}
              </p>
              <Button href={MAPS_LINK} variant="outline" className="mt-6">
                Petunjuk arah
              </Button>
            </InfoBlock>

            <InfoBlock label="Hubungi">
              <dl className="space-y-3">
                {CHANNELS.map((channel) => (
                  <div key={channel.label} className="flex flex-wrap justify-between gap-x-6">
                    <dt className="text-mist-600">{channel.label}</dt>
                    <dd>
                      <a href={channel.href} target="_blank" rel="noreferrer" className="text-slate-900 underline decoration-slate-900/25 underline-offset-4 transition-colors hover:text-teal-700">
                        {channel.value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </InfoBlock>

            <InfoBlock label="Jam">
              <p>
                Check-in {HOURS.checkIn} · Check-out {HOURS.checkOut} {HOURS.timezone}
                <br />
                Chasara Coffee {HOURS.coffeeOpen}–{HOURS.coffeeClose} {HOURS.timezone}
              </p>
            </InfoBlock>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-7">
            <div className="h-[380px] overflow-hidden bg-bone-200 lg:h-full lg:min-h-[560px]">
              <iframe
                title="Lokasi Chasara Home di Google Maps"
                src={MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale-[0.9] contrast-[0.95]"
              />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
