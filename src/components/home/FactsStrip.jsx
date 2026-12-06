import Container from '../ui/Container'
import { HOURS, STAY_POLICIES } from '../../data/site'
import { cx } from '../../lib/cx'

const earlyCheckIn = STAY_POLICIES.find((policy) => policy.id === 'early-check-in')

const FACTS = [
  { label: 'Check-in', value: HOURS.checkIn, unit: HOURS.timezone },
  { label: 'Check-out', value: HOURS.checkOut, unit: HOURS.timezone },
  { label: 'Early check-in', value: earlyCheckIn?.promo ? 'Gratis' : '30%', unit: 'promo' },
  { label: 'Chasara Coffee', value: `${HOURS.coffeeOpen}–${HOURS.coffeeClose}`, unit: 'tiap hari' },
]

/** Pita fakta singkat di bawah hero, gaya tiket. */
export default function FactsStrip() {
  return (
    <section aria-label="Info singkat" className="border-b border-ink-900/10 bg-paper-50">
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {FACTS.map((fact, i) => (
            <div
              key={fact.label}
              className={cx(
                'py-6 pr-4',
                i % 2 === 1 && 'border-l border-ink-900/10 pl-5',
                i > 1 && 'border-t border-ink-900/10 lg:border-t-0',
                i === 2 && 'lg:border-l lg:pl-5',
              )}
            >
              <dt className="eyebrow text-ink-400">{fact.label}</dt>
              <dd className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="whitespace-nowrap font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-none">{fact.value}</span>
                <span className="eyebrow text-[10px] text-ink-400">{fact.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
