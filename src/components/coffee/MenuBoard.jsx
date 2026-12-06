import MenuList from './MenuList'
import Reveal from '../ui/Reveal'

/** Seluruh menu per kategori dalam dua kolom (seperti menu cetak). */
export default function MenuBoard({ groups }) {
  return (
    <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
      {groups.map((group, i) => (
        <Reveal key={group.category} delay={(i % 2) * 80} as="section" aria-labelledby={`menu-${i}`}>
          <header className="flex items-baseline justify-between border-b-2 border-amber-400 pb-3">
            <h2 id={`menu-${i}`} className="text-4xl text-paper-50">
              {group.category}
            </h2>
            <span className="eyebrow text-paper-200/60">{group.items.length} menu</span>
          </header>
          <MenuList items={group.items} className="mt-2" />
        </Reveal>
      ))}
    </div>
  )
}
