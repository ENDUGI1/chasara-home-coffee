import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Container from '../ui/Container'
import Button from '../ui/Button'
import { Wordmark } from '../ui/Logo'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { BOOKING_PATH, NAV_LINKS } from '../../data/navigation'
import { HOURS, LOCATION } from '../../data/site'
import { cx } from '../../lib/cx'

function InfoStrip() {
  return (
    <div className="bg-harbor-800 text-paper-200">
      <Container className="eyebrow flex h-8 items-center justify-between gap-6 overflow-hidden whitespace-nowrap text-[10px]">
        <span>
          {LOCATION.street} · {LOCATION.area}, {LOCATION.city}
        </span>
        <span className="hidden lg:inline">
          Check-in {HOURS.checkIn} · Coffee {HOURS.coffeeOpen}–{HOURS.coffeeClose} {HOURS.timezone}
        </span>
      </Container>
    </div>
  )
}

function DesktopLinks() {
  return (
    <ul className="hidden items-center gap-7 lg:flex">
      {NAV_LINKS.map((link) => (
        <li key={link.to}>
          <NavLink
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              cx(
                'relative py-2 text-[15px] transition-colors',
                isActive && !link.to.includes('#')
                  ? 'text-ink-900 after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-chili-500'
                  : 'text-ink-500 hover:text-ink-900',
              )
            }
          >
            {link.label}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

function MobileMenu({ open }) {
  return (
    <div
      id="mobile-menu"
      hidden={!open}
      className="fixed inset-x-0 top-[calc(2rem+4rem)] bottom-0 z-40 overflow-y-auto bg-paper-100 lg:hidden"
    >
      <Container as="nav" className="py-8" aria-label="Navigasi utama">
        <ol>
          {[...NAV_LINKS, { to: BOOKING_PATH, label: 'Reservasi' }].map((link, i) => (
            <li key={link.to} className="border-b border-ink-900/10">
              <Link to={link.to} className="flex items-baseline gap-5 py-5">
                <span className="eyebrow text-chili-500">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-display text-4xl text-ink-900">{link.label}</span>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useLockBodyScroll(open)
  useEffect(() => setOpen(false), [location])

  return (
    <header className="sticky top-0 z-50">
      <InfoStrip />
      <div className="border-b border-ink-900/10 bg-paper-100">
        <Container className="flex h-16 items-center justify-between gap-6">
          <Link to="/" aria-label="Chasara Home & Coffee — beranda" className="text-ink-900">
            <Wordmark markClassName="text-harbor-700" />
          </Link>

          <DesktopLinks />

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Button to={BOOKING_PATH} className="h-10">
                Pesan kamar
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="eyebrow h-10 border border-ink-900/20 px-3 text-ink-900 lg:hidden"
            >
              {open ? 'Tutup' : 'Menu'}
            </button>
          </div>
        </Container>
      </div>
      <MobileMenu open={open} />
    </header>
  )
}
