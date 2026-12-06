import { cx } from '../../lib/cx'

/**
 * Judul bagian bergaya cetak: nomor + label mono, garis tipis, judul display.
 * tone="dark" untuk dipakai di atas latar gelap.
 */
export default function SectionHeading({ index, label, title, lead, tone = 'light', className }) {
  const dark = tone === 'dark'

  return (
    <header className={cx('max-w-3xl', className)}>
      <p className={cx('eyebrow flex items-center gap-3', dark ? 'text-amber-400' : 'text-chili-500')}>
        {index && <span>{index}</span>}
        <span aria-hidden className={cx('h-px w-8', dark ? 'bg-amber-400/60' : 'bg-chili-500/60')} />
        <span className={dark ? 'text-paper-200' : 'text-ink-500'}>{label}</span>
      </p>
      <h2
        className={cx(
          'mt-5 text-[clamp(2.25rem,5vw,3.75rem)]',
          dark ? 'text-paper-50' : 'text-ink-900',
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className={cx('mt-5 max-w-xl text-lg leading-relaxed', dark ? 'text-paper-200/80' : 'text-ink-500')}>
          {lead}
        </p>
      )}
    </header>
  )
}
