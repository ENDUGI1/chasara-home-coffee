import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import OpenStatus from '../components/coffee/OpenStatus'
import { CONTACTS, GREETINGS, HOURS, LOCATION, MAPS_EMBED, MAPS_LINK, SOCIAL } from '../data/site'
import { whatsappUrl } from '../lib/whatsapp'

const CHANNELS = [
  { label: CONTACTS.reservation.role, value: CONTACTS.reservation.label, href: whatsappUrl(CONTACTS.reservation.wa, GREETINGS.home) },
  { label: CONTACTS.coffee.role, value: CONTACTS.coffee.label, href: whatsappUrl(CONTACTS.coffee.wa, GREETINGS.coffee) },
  { label: CONTACTS.alternate.role, value: CONTACTS.alternate.label, href: whatsappUrl(CONTACTS.alternate.wa, GREETINGS.home) },
  { label: 'Instagram', value: `@${SOCIAL.instagram.handle}`, href: SOCIAL.instagram.url },
]

function ChannelList() {
  return (
    <ul className="divide-y divide-batu-200">
      {CHANNELS.map((channel) => (
        <li key={channel.label}>
          <a
            href={channel.href}
            target="_blank"
            rel="noreferrer"
            className="flex flex-wrap items-baseline justify-between gap-x-6 py-4 hover:text-laut-500"
          >
            <span>{channel.label}</span>
            <span className="font-semibold underline decoration-kayu-500 decoration-2 underline-offset-4">{channel.value}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function Kontak() {
  return (
    <>
      <PageHeader
        title={`${LOCATION.street}, ${LOCATION.area}`}
        lead={`${LOCATION.district}, ${LOCATION.province}. Cepat dibalas lewat WhatsApp.`}
      >
        <Button href={MAPS_LINK}>Buka di Google Maps</Button>
      </PageHeader>

      <section className="py-16 lg:py-24">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-2xl">Hubungi kami</h2>
            <div className="mt-4">
              <ChannelList />
            </div>
            <h2 className="mt-12 text-2xl">Jam</h2>
            <p className="mt-4">
              Check-in mulai {HOURS.checkIn}, check-out sampai {HOURS.checkOut} {HOURS.timezone}.
            </p>
            <OpenStatus className="mt-2" />
          </div>

          <iframe
            title="Lokasi Chasara Home di Google Maps"
            src={MAPS_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[380px] w-full rounded-control bg-kaca-100 lg:h-full lg:min-h-[520px]"
          />
        </Container>
      </section>
    </>
  )
}
