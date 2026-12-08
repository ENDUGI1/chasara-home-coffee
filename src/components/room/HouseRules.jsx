import { HOUSE_RULES } from '../../data/site'

const toRoman = (n) => ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][n - 1] ?? String(n)

/** Peraturan menginap bernomor Romawi (latar gelap). */
export default function HouseRules() {
  return (
    <ol className="grid gap-x-16 sm:grid-cols-2">
      {HOUSE_RULES.map((rule, i) => (
        <li key={rule} className="flex items-baseline gap-6 border-b border-bone-50/10 py-5">
          <span className="w-8 shrink-0 font-serif text-lg italic text-teal-300">{toRoman(i + 1)}</span>
          <span className="leading-relaxed text-bone-200/85">{rule}</span>
        </li>
      ))}
    </ol>
  )
}
