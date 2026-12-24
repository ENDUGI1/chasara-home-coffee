import { HOUSE_RULES } from '../../data/site'

export default function HouseRules() {
  return (
    <ul className="grid list-disc gap-x-16 gap-y-4 pl-5 sm:grid-cols-2">
      {HOUSE_RULES.map((rule) => (
        <li key={rule} className="marker:text-kayu-500">
          {rule}
        </li>
      ))}
    </ul>
  )
}
