import { cx } from '../../lib/cx'

const TONES = {
  light: { label: 'text-teal-700', title: 'text-slate-900', lead: 'text-slate-600' },
  dark: { label: 'text-teal-300', title: 'text-bone-50', lead: 'text-bone-200/75' },
}

/**
 * Judul bagian: label kecil, judul serif, paragraf pembuka opsional.
 * `title` boleh berisi <em> untuk aksen miring.
 */
export default function SectionHeading({ label, title, lead, tone = 'light', align = 'left', className }) {
  const t = TONES[tone]
  const centered = align === 'center'

  return (
    <header className={cx(centered && 'mx-auto text-center', 'max-w-2xl', className)}>
      {label && <p className={cx('label', t.label)}>{label}</p>}
      <h2 className={cx('mt-5 text-[clamp(2.25rem,4.4vw,3.5rem)]', t.title)}>{title}</h2>
      {lead && (
        <p className={cx('mt-6 text-[1.0625rem] leading-[1.85]', centered && 'mx-auto', 'max-w-xl', t.lead)}>{lead}</p>
      )}
    </header>
  )
}
