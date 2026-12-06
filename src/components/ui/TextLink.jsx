import { Link } from 'react-router-dom'
import { cx } from '../../lib/cx'

const CLASSES =
  'inline-flex items-center gap-2 border-b border-current pb-0.5 text-[15px] font-medium transition-opacity hover:opacity-70'

/** Tautan teks bergaris bawah — `to` untuk internal, `href` untuk eksternal. */
export default function TextLink({ to, href, className, children }) {
  if (to) {
    return (
      <Link to={to} className={cx(CLASSES, className)}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={cx(CLASSES, className)}>
      {children}
    </a>
  )
}
