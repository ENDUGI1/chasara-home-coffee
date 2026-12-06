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

const SCHEDULE = [
  ['Check-in', `${HOURS.checkIn} ${HOURS.timezone}`],
  ['Check-out', `${HOURS.checkOut} ${HOURS.timezone}`],
  ['Chasara Coffee', `${HOURS.coffeeOpen}–${HOURS.coffeeClose} ${HOURS.timezone}`],
]

function LedgerRow({ label, children }) {
  return (
    <div className="grid grid-cols-[minmax(0,9rem)_1fr] items-baseline gap-4 border-b border-ink-900/15 py-4">
      <dt className="eyebrow text-ink-400">{label}</dt>
      <dd className="text-[17px]">{children}</dd>
    </div>
  )
}

export default function Kontak() {
  return (
    <>
      <PageHeader
        label="Kontak"
        title={`Mampir ke ${LOCATION.area}.`}
        lead={LOCATION.full}
        aside={
          <Button href={MAPS_LINK} variant="outline">
            Buka di Google Maps
          </Button>
        }
      />

      <section className="pb-20 lg:pb-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="eyebrow text-chili-500">Hubungi</h2>
            <dl className="mt-4 border-t border-ink-900/15">
              {CHANNELS.map((channel) => (
                <LedgerRow key={channel.label} label={channel.label}>
                  <a href={channel.href} target="_blank" rel="noreferrer" className="border-b border-current pb-0.5 hover:text-chili-500">
                    {channel.value}
                  </a>
                </LedgerRow>
              ))}
            </dl>

            <h2 className="eyebrow mt-12 text-chili-500">Jam</h2>
            <dl className="mt-4 border-t border-ink-900/15">
              {SCHEDULE.map(([label, value]) => (
                <LedgerRow key={label} label={label}>
                  {value}
                </LedgerRow>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <div className="h-[360px] overflow-hidden border border-ink-900/15 bg-paper-200 lg:h-full lg:min-h-[520px]">
              <iframe
                title="Lokasi Chasara Home di Google Maps"
                src={MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale-[0.85] contrast-[1.05]"
              />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
