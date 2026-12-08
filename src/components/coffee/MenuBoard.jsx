import MenuList from './MenuList'
import Reveal from '../ui/Reveal'

/** Seluruh menu per kategori dalam dua kolom. */
export default function MenuBoard({ groups }) {
  return (
    <div className="grid gap-x-24 gap-y-20 lg:grid-cols-2">
      {groups.map((group, i) => (
        <Reveal key={group.category} as="section" delay={(i % 2) * 120} aria-labelledby={`menu-${i}`}>
          <header className="text-center">
            <h2 id={`menu-${i}`} className="text-[2.25rem] italic text-slate-900">
              {group.category}
            </h2>
            <p className="label mt-3 text-mist-500">{group.items.length} pilihan</p>
          </header>
          <MenuList items={group.items} className="mt-8 border-t border-slate-900/10" />
        </Reveal>
      ))}
    </div>
  )
}
