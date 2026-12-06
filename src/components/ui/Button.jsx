import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { cx } from '../../lib/cx'

const BASE =
  'group inline-flex items-center justify-between gap-8 font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60'

const VARIANTS = {
  primary: 'bg-chili-500 text-paper-50 hover:bg-chili-600',
  dark: 'bg-ink-900 text-paper-50 hover:bg-harbor-800',
  light: 'bg-paper-50 text-ink-900 hover:bg-amber-200',
  amber: 'bg-amber-400 text-ink-900 hover:bg-amber-200',
  outline: 'border border-ink-900/80 text-ink-900 hover:bg-ink-900 hover:text-paper-50',
  outlineLight: 'border border-paper-50/40 text-paper-50 hover:border-paper-50 hover:bg-paper-50 hover:text-ink-900',
}

const SIZES = {
  md: 'h-12 px-5 text-[15px]',
  lg: 'h-14 px-6 text-base',
}

function DefaultIcon({ external }) {
  const Icon = external ? ArrowUpRight : ArrowRight
  return (
    <Icon
      aria-hidden
      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
      strokeWidth={2}
    />
  )
}

/**
 * Tombol serbaguna:
 * - `to`   → link internal (React Router)
 * - `href` → link eksternal (tab baru)
 * - lainnya → <button>
 * `icon={null}` untuk menyembunyikan ikon, atau kirim node sendiri.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon,
  className,
  children,
  ...rest
}) {
  const classes = cx(BASE, VARIANTS[variant], SIZES[size], className)
  const trailing = icon === undefined ? <DefaultIcon external={Boolean(href)} /> : icon
  const content = (
    <>
      <span>{children}</span>
      {trailing}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}
