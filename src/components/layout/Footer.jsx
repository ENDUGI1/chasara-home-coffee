import { Link } from 'react-router-dom'
import Container from '../ui/Container'
import { RoofMark } from '../ui/Logo'
import { BOOKING_PATH, NAV_LINKS } from '../../data/navigation'
import { BRAND, CONTACTS, GREETINGS, HOURS, LOCATION, SOCIAL } from '../../data/site'
import { whatsappUrl } from '../../lib/whatsapp'

function FooterColumn({ title, children }) {
  return (
    <div>
      <h3 className="eyebrow text-amber-400">{title}</h3>
      <div className="mt-4 space-y-2 text-[15px] leading-relaxed text-paper-200/80">{children}</div>
    </div>
  )
}

const linkClass = 'block transition-colors hover:text-amber-400'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="overflow-hidden bg-harbor-900 text-paper-50">
      <Container className="pt-16 pb-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <RoofMark className="h-9 w-9 text-amber-400" />
            <p className="mt-5 max-w-[16rem] font-display text-2xl leading-tight">{BRAND.tagline}.</p>
          </div>

          <FooterColumn title="Halaman">
            {[...NAV_LINKS.filter((link) => !link.to.includes('#')), { to: BOOKING_PATH, label: 'Reservasi' }].map(
              (link) => (
                <Link key={link.to} to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              ),
            )}
          </FooterColumn>

          <FooterColumn title="Alamat">
            <p>
              {LOCATION.street}
              <br />
              {LOCATION.area}, {LOCATION.district}
              <br />
              {LOCATION.province}
            </p>
            <p className="pt-2">
              Check-in {HOURS.checkIn} · Check-out {HOURS.checkOut}
              <br />
              Coffee {HOURS.coffeeOpen}–{HOURS.coffeeClose} {HOURS.timezone}
            </p>
          </FooterColumn>

          <FooterColumn title="Hubungi">
            <a href={whatsappUrl(CONTACTS.reservation.wa, GREETINGS.home)} target="_blank" rel="noreferrer" className={linkClass}>
              WA {CONTACTS.reservation.label}
            </a>
            <a href={whatsappUrl(CONTACTS.coffee.wa, GREETINGS.coffee)} target="_blank" rel="noreferrer" className={linkClass}>
              Coffee {CONTACTS.coffee.label}
            </a>
            <a href={SOCIAL.instagram.url} target="_blank" rel="noreferrer" className={linkClass}>
              @{SOCIAL.instagram.handle}
            </a>
          </FooterColumn>
        </div>

        <p
          aria-hidden
          className="mt-16 select-none font-display text-[clamp(4.5rem,21vw,18rem)] leading-[0.8] tracking-tight text-harbor-700"
        >
          Chasara
        </p>

        <div className="eyebrow mt-6 flex flex-col justify-between gap-2 border-t border-paper-50/10 pt-6 text-[10px] text-paper-200/50 sm:flex-row">
          <span>
            © {year} {BRAND.name}
          </span>
          <span>
            {LOCATION.city}, {LOCATION.province}
          </span>
        </div>
      </Container>
    </footer>
  )
}
