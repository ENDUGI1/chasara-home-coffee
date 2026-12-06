import { cx } from '../../lib/cx'

export default function Container({ as: Tag = 'div', className, children }) {
  return <Tag className={cx('mx-auto w-full max-w-[1240px] px-5 sm:px-8', className)}>{children}</Tag>
}
