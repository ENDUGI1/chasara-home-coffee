import { Link } from 'react-router-dom'
import { cx } from '../../lib/cx'

const CLASSES = 'font-semibold underline decoration-2 underline-offset-4 decoration-kayu-500 hover:decoration-current'

/** Tautan teks: `to` untuk internal, `href` untuk eksternal. */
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
