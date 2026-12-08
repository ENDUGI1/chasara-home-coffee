import { cx } from '../../lib/cx'

export default function Container({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag className={cx('mx-auto w-full max-w-[1280px] px-6 sm:px-10', className)} {...rest}>
      {children}
    </Tag>
  )
}
