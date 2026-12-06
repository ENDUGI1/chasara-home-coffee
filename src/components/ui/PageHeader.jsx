import Container from './Container'
import { cx } from '../../lib/cx'

const TONES = {
  paper: { section: 'bg-paper-100 text-ink-900', label: 'text-chili-500', lead: 'text-ink-500', rule: 'border-ink-900/15' },
  night: { section: 'bg-ink-900 text-paper-50', label: 'text-amber-400', lead: 'text-paper-200/75', rule: 'border-paper-50/15' },
  harbor: { section: 'bg-harbor-800 text-paper-50', label: 'text-amber-400', lead: 'text-paper-200/75', rule: 'border-paper-50/15' },
}

/** Kepala halaman: label mono, judul besar, paragraf pembuka, + slot `aside` opsional. */
export default function PageHeader({ label, title, lead, aside, tone = 'paper' }) {
  const t = TONES[tone]

  return (
    <section className={t.section}>
      <Container className="pt-14 pb-12 lg:pt-20 lg:pb-16">
        <p className={cx('eyebrow hero-rise', t.label)}>{label}</p>
        <div className={cx('mt-6 grid gap-8 border-t pt-8 lg:grid-cols-12', t.rule)}>
          <h1
            className="hero-rise text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.95] lg:col-span-8"
            style={{ animationDelay: '80ms' }}
          >
            {title}
          </h1>
          <div className="hero-rise flex flex-col justify-end gap-6 lg:col-span-4" style={{ animationDelay: '160ms' }}>
            {lead && <p className={cx('text-lg leading-relaxed', t.lead)}>{lead}</p>}
            {aside}
          </div>
        </div>
      </Container>
    </section>
  )
}
