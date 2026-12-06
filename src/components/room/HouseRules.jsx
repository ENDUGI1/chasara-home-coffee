import { HOUSE_RULES } from '../../data/site'

/** Peraturan menginap bernomor besar (latar gelap). */
export default function HouseRules() {
  return (
    <ol className="grid gap-x-12 sm:grid-cols-2">
      {HOUSE_RULES.map((rule, i) => (
        <li key={rule} className="flex gap-5 border-t border-paper-50/15 py-5">
          <span className="font-display text-3xl leading-none text-amber-400">{i + 1}</span>
          <span className="pt-1 text-paper-200/90">{rule}</span>
        </li>
      ))}
    </ol>
  )
}
