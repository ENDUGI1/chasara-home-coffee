import { DAY_MARKS, dayStatus } from '../../features/sky/dayAtChasara'
import { formatHour } from '../../features/sky/clock'
import { useSky } from '../../features/sky/useSky'
import { cx } from '../../lib/cx'

const DAY_HOURS = 24
const STEP = 0.25

const positionOf = (hour) => `${(hour / DAY_HOURS) * 100}%`

/** Railing rooftop yang sekaligus jadi penggeser jam. */
export default function HourSlider() {
  const { hour, isLive, setHour, followClock } = useSky()
  const time = formatHour(hour)
  const status = dayStatus(hour)

  return (
    <div>
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-6 pb-1 text-white">
        <p className="rounded-control bg-laut-900/85 px-4 py-2 text-[0.9375rem]">
          <strong className="font-semibold tabular-nums">
            {isLive ? 'Sekarang' : 'Jam'} {time}
          </strong>
          <span className="ml-2 text-kaca-200">{status}</span>
        </p>
        {!isLive && (
          <button
            type="button"
            onClick={followClock}
            className="rounded-control bg-laut-900/85 px-4 py-2 text-[0.9375rem] font-semibold underline underline-offset-4 hover:bg-laut-900"
          >
            Kembali ke jam sekarang
          </button>
        )}
      </div>

      <input
        type="range"
        min={0}
        max={DAY_HOURS}
        step={STEP}
        value={hour}
        onChange={(event) => setHour(Number(event.target.value))}
        aria-label="Geser jam untuk melihat pemandangan rooftop"
        aria-valuetext={`Jam ${time}. ${status}`}
        className="hour-slider"
      />

      <ul className="relative mx-[15px] h-11 text-sm leading-tight">
        {DAY_MARKS.map((mark) => (
          <li
            key={mark.label}
            className={cx('absolute -translate-x-1/2 whitespace-nowrap text-center', mark.wideOnly && 'max-sm:hidden')}
            style={{ left: positionOf(mark.hour) }}
          >
            <span className="font-semibold tabular-nums max-sm:text-xs">{mark.time}</span>
            <span className="block max-sm:text-xs">{mark.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
