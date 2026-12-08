import { Link } from 'react-router-dom'
import Container from '../ui/Container'
import { Wordmark } from '../ui/Logo'
import { BOOKING_PATH, NAV_LINKS } from '../../data/navigation'
import { BRAND, CONTACTS, GREETINGS, HOURS, LOCATION, SOCIAL } from '../../data/site'
import { whatsappUrl } from '../../lib/whatsapp'

const linkClass = 'transition-colors duration-300 hover:text-teal-300'

function FooterColumn({ title, children }) {
  return (
    <div>
      <h3 className="label text-teal-300">{title}</h3>
      <div className="mt-5 space-y-2 text-[0.9375rem] leading-relaxed text-bone-200/70">{children}</div>
    </div>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-slate-950 text-bone-50">
      <Container className="pt-24 pb-10">
        <div className="flex flex-col items-center text-center">
          <Wordmark size="lg" />
          <p className="mt-8 font-serif text-xl italic text-bone-200/80">{BRAND.tagline}.</p>
        </div>

        <div className="mt-20 grid gap-12 border-t border-bone-50/10 pt-14 text-center sm:grid-cols-3 sm:text-left">
          <FooterColumn title="Alamat">
            <p>
              {LOCATION.street}, {LOCATION.area}
              <br />
              {LOCATION.district}
              <br />
              {LOCATION.province}
            </p>
          </FooterColumn>

          <FooterColumn title="Kontak">
            <a href={whatsappUrl(CONTACTS.reservation.wa, GREETINGS.home)} target="_blank" rel="noreferrer" className={`block ${linkClass}`}>
              Reservasi · {CONTACTS.reservation.label}
            </a>
            <a href={whatsappUrl(CONTACTS.coffee.wa, GREETINGS.coffee)} target="_blank" rel="noreferrer" className={`block ${linkClass}`}>
              Coffee · {CONTACTS.coffee.label}
            </a>
            <a href={SOCIAL.instagram.url} target="_blank" rel="noreferrer" className={`block ${linkClass}`}>
              @{SOCIAL.instagram.handle}
            </a>
          </FooterColumn>

          <FooterColumn title="Jam">
            <p>
              Check-in {HOURS.checkIn} · Check-out {HOURS.checkOut}
              <br />
              Coffee {HOURS.coffeeOpen}–{HOURS.coffeeClose} {HOURS.timezone}
            </p>
            <nav aria-label="Navigasi footer" className="flex justify-center gap-6 pt-4 sm:justify-start">
              {[...NAV_LINKS, { to: BOOKING_PATH, label: 'Reservasi' }].map((link) => (
                <Link key={link.to} to={link.to} className={`label ${linkClass}`}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </FooterColumn>
        </div>

        <p className="label mt-16 text-center text-[0.625rem] text-bone-200/40">
          © {year} {BRAND.name} · {LOCATION.city}
        </p>
      </Container>
    </footer>
  )
}
