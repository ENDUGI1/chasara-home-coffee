import Container from './Container'
import Ornament from './Ornament'
import { cx } from '../../lib/cx'

const delay = (ms) => ({ animationDelay: `${ms}ms` })

/**
 * Kepala halaman terpusat.
 * - `image` → foto penuh dengan lapisan gelap (teks terang)
 * - `tone="dark"` → latar slate tanpa foto
 * - default → latar terang
 */
export default function PageHeader({ label, title, lead, image, tone = 'light', children }) {
  const dark = Boolean(image) || tone === 'dark'

  return (
    <section
      className={cx(
        'relative overflow-hidden',
        dark ? 'bg-slate-900 text-bone-50' : 'bg-bone-100 text-slate-900',
        image ? 'flex min-h-[78svh] items-end' : '',
      )}
    >
      {image && (
        <>
          <img src={image} alt="" aria-hidden className="slow-zoom absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-slate-950/30" />
        </>
      )}

      <Container className={cx('relative text-center', image ? 'pb-20 pt-40' : dark ? 'pb-24 pt-44' : 'pb-16 pt-32 lg:pt-36')}>
        <p className={cx('label fade-up', dark ? 'text-teal-300' : 'text-teal-700')}>{label}</p>
        <h1 className="fade-up mx-auto mt-6 max-w-4xl text-[clamp(2.75rem,6.5vw,5.25rem)] leading-[1.02]" style={delay(150)}>
          {title}
        </h1>
        {lead && (
          <p
            className={cx('fade-up mx-auto mt-7 max-w-xl text-[1.0625rem] leading-[1.85]', dark ? 'text-bone-200/85' : 'text-slate-600')}
            style={delay(300)}
          >
            {lead}
          </p>
        )}
        {children && (
          <div className="fade-up mt-10" style={delay(450)}>
            {children}
          </div>
        )}
        {!image && !children && <Ornament className="fade-up mt-12" />}
      </Container>
    </section>
  )
}
