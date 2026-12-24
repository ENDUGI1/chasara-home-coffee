import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Button from '../ui/Button'
import Container from '../ui/Container'
import { Wordmark } from '../ui/Logo'
import { useSky } from '../../features/sky/useSky'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useScrolled } from '../../hooks/useScrolled'
import { BOOKING_PATH, NAV_LINKS } from '../../data/navigation'
import { cx } from '../../lib/cx'

const linkClass = ({ isActive }) =>
  cx('font-medium underline-offset-8 decoration-2 hover:underline', isActive && 'underline')

function MobileMenu({ open }) {
  return (
    <div id="mobile-menu" hidden={!open} className="fixed inset-x-0 bottom-0 top-18 bg-white text-laut-900 lg:hidden">
      <nav aria-label="Menu utama" className="flex h-full flex-col gap-1 px-6 py-8 font-display text-2xl tracking-tight">
        {[{ to: '/', label: 'Beranda' }, ...NAV_LINKS].map((link) => (
          <Link key={link.to} to={link.to} className="py-3">
            {link.label}
          </Link>
        ))}
        <Button to={BOOKING_PATH} className="mt-6 font-sans text-base tracking-normal">
          Pesan kamar
        </Button>
      </nav>
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { sky } = useSky()
  const scrolled = useScrolled()

  useLockBodyScroll(open)
  useEffect(() => setOpen(false), [pathname])

  const onSky = !scrolled && !open

  return (
    <header
      className={cx('fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200', onSky ? 'border-transparent' : 'border-batu-200 bg-white text-laut-900')}
      style={onSky ? { color: sky.ink } : undefined}
    >
      <Container className="flex h-18 items-center justify-between gap-6">
        <Link to="/" aria-label="Chasara Home & Coffee, ke beranda">
          <Wordmark />
        </Link>

        <nav aria-label="Menu utama" className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          <Button to={BOOKING_PATH}>Pesan kamar</Button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-2 flex items-center gap-2 p-2 font-semibold lg:hidden"
        >
          {open ? 'Tutup' : 'Menu'}
          {open ? <X aria-hidden className="h-6 w-6" /> : <Menu aria-hidden className="h-6 w-6" />}
        </button>
      </Container>

      <MobileMenu open={open} />
    </header>
  )
}
