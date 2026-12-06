import { useReveal } from '../../hooks/useReveal'
import { cx } from '../../lib/cx'

/** Membungkus children dengan animasi muncul saat di-scroll. `delay` dalam ms. */
export default function Reveal({ as: Tag = 'div', delay = 0, className, children, ...rest }) {
  const ref = useReveal()
  return (
    <Tag
      {...rest}
      ref={ref}
      className={cx('reveal', className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
