import { Link } from 'react-router-dom'
import Container from '../ui/Container'
import GlassBand from '../scene/GlassBand'
import { BOOKING_PATH, NAV_LINKS } from '../../data/navigation'
import { BRAND, CONTACTS, GREETINGS, HOURS, LOCATION, SOCIAL } from '../../data/site'
import { whatsappUrl } from '../../lib/whatsapp'

const linkClass = 'underline-offset-4 hover:underline'

const CONTACT_LINKS = [
  { label: `Kamar: ${CONTACTS.reservation.label}`, href: whatsappUrl(CONTACTS.reservation.wa, GREETINGS.home) },
  { label: `Kopi & rooftop: ${CONTACTS.coffee.label}`, href: whatsappUrl(CONTACTS.coffee.wa, GREETINGS.coffee) },
  { label: `Instagram: @${SOCIAL.instagram.handle}`, href: SOCIAL.instagram.url },
]

export default function Footer() {
  return (
    <footer>
      <GlassBand className="border-t-8 border-batu-400 bg-kaca-300 py-6 text-laut-700/45" />
      <div className="bg-laut-900 text-white">
        <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <p className="font-display text-lg leading-snug tracking-tight">{BRAND.name}</p>
          <address className="not-italic text-kaca-200">
            {LOCATION.street}, {LOCATION.area}
            <br />
            {LOCATION.district}, {LOCATION.province}
          </address>
          <ul className="space-y-1.5 text-kaca-200">
            {CONTACT_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <nav aria-label="Menu bawah">
            <ul className="space-y-1.5 text-kaca-200">
              {[...NAV_LINKS, { to: BOOKING_PATH, label: 'Pesan kamar' }].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-[0.9375rem] text-kaca-200 sm:col-span-2 lg:col-span-4">
            Kopi buka setiap hari jam {HOURS.coffeeOpen}–{HOURS.coffeeClose} {HOURS.timezone}. © {new Date().getFullYear()}{' '}
            {BRAND.name}.
          </p>
        </Container>
      </div>
    </footer>
  )
}
