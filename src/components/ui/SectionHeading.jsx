import { cx } from '../../lib/cx'

export default function SectionHeading({ title, lead, className }) {
  return (
    <header className={cx('max-w-2xl', className)}>
      <h2 className="text-[clamp(1.625rem,3.2vw,2.625rem)]">{title}</h2>
      {lead && <p className="mt-5 max-w-xl text-lg">{lead}</p>}
    </header>
  )
}
