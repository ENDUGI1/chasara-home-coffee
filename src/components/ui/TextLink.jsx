import { Link } from 'react-router-dom'
import { cx } from '../../lib/cx'

const CLASSES =
  'label inline-flex items-center gap-3 after:h-px after:w-8 after:bg-current after:transition-all after:duration-500 hover:after:w-14'

/** Tautan teks dengan garis penanda — `to` untuk internal, `href` untuk eksternal. */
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
