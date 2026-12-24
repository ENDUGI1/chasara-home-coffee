import { Link } from 'react-router-dom'
import { cx } from '../../lib/cx'

const BASE =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-6 py-3 text-center font-semibold leading-tight transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60'

const VARIANTS = {
  primary: 'bg-kayu-500 text-laut-950 hover:bg-kayu-400',
  outline: 'border-2 border-current hover:bg-laut-900 hover:border-laut-900 hover:text-white',
  outlineLight: 'border-2 border-white text-white hover:bg-white hover:text-laut-900',
}

/**
 * - `to`   → link internal (React Router)
 * - `href` → link eksternal (tab baru)
 * - lainnya → <button>
 */
export default function Button({ to, href, variant = 'primary', className, children, ...rest }) {
  const classes = cx(BASE, VARIANTS[variant], className)

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}
