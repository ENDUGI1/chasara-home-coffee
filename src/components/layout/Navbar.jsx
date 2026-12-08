import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Container from '../ui/Container'
import { Wordmark } from '../ui/Logo'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useScrolled } from '../../hooks/useScrolled'
import { BOOKING_PATH, NAV_LINKS, OVERLAY_NAV_ROUTES } from '../../data/navigation'
import { CONTACTS, LOCATION } from '../../data/site'
import { cx } from '../../lib/cx'

const linkClass = ({ isActive }) =>
  cx('label transition-opacity duration-300 hover:opacity-100', isActive ? 'opacity-100' : 'opacity-70')

function MobileMenu({ open }) {
  return (
    <div
      id="mobile-menu"
      hidden={!open}
      className="fixed inset-0 z-40 flex flex-col bg-slate-900 pt-24 text-bone-50 lg:hidden"
    >
      <nav aria-label="Navigasi utama" className="flex flex-1 flex-col items-center justify-center gap-7">
        {[{ to: '/', label: 'Beranda' }, ...NAV_LINKS, { to: BOOKING_PATH, label: 'Reservasi' }].map((link) => (
          <Link key={link.to} to={link.to} className="font-serif text-4xl transition-colors hover:text-teal-300">
            {link.label}
          </Link>
        ))}
      </nav>
      <p className="label pb-10 text-center text-bone-200/50">
        {LOCATION.area}, {LOCATION.city} · {CONTACTS.reservation.label}
      </p>
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const scrolled = useScrolled()

  useLockBodyScroll(open)
  useEffect(() => setOpen(false), [pathname])

  const overlay = OVERLAY_NAV_ROUTES.includes(pathname) && !scrolled && !open
  const light = overlay || open

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-500',
        overlay || open ? 'border-b border-transparent' : 'border-b border-slate-900/10 bg-bone-100/95 backdrop-blur-sm',
        light ? 'text-bone-50' : 'text-slate-900',
      )}
    >
      <Container className="grid h-20 grid-cols-[1fr_auto_1fr] items-center">
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="label lg:hidden"
          >
            {open ? 'Tutup' : 'Menu'}
          </button>
          <ul className="hidden items-center gap-10 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={linkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <Link to="/" aria-label="Chasara Home & Coffee — beranda">
          <Wordmark roofClassName={light ? 'text-teal-300' : 'text-teal-500'} />
        </Link>

        <div className="flex justify-end">
          <Link
            to={BOOKING_PATH}
            className={cx(
              'label py-3 transition-colors duration-500 sm:border sm:px-5',
              light
                ? 'border-bone-50/40 hover:bg-bone-50 hover:text-slate-900'
                : 'border-slate-900/25 hover:bg-slate-900 hover:text-bone-50',
            )}
          >
            Reservasi
          </Link>
        </div>
      </Container>

      <MobileMenu open={open} />
    </header>
  )
}
