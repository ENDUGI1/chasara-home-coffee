import { Link } from 'react-router-dom'
import { cx } from '../../lib/cx'

const BASE =
  'label inline-flex items-center justify-center gap-3 px-8 py-4 transition-colors duration-500 disabled:cursor-not-allowed disabled:opacity-60'

const VARIANTS = {
  solid: 'bg-slate-900 text-bone-50 hover:bg-teal-700',
  outline: 'border border-slate-900/30 text-slate-900 hover:border-slate-900 hover:bg-slate-900 hover:text-bone-50',
  light: 'bg-bone-50 text-slate-900 hover:bg-teal-200',
  outlineLight: 'border border-bone-50/50 text-bone-50 hover:border-bone-50 hover:bg-bone-50 hover:text-slate-900',
}

/**
 * Tombol bergaya hotel butik.
 * - `to`   → link internal (React Router)
 * - `href` → link eksternal (tab baru)
 * - lainnya → <button>
 */
export default function Button({ to, href, variant = 'solid', className, children, ...rest }) {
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
