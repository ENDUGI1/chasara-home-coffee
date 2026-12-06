import { STAY_POLICIES } from '../../data/site'
import { formatRupiah } from '../../lib/format'

function PolicyValue({ policy }) {
  if (policy.value) return <span>{policy.value}</span>
  if (policy.promo) {
    return (
      <span className="flex flex-wrap items-baseline gap-x-3">
        <span className="text-chili-500">Gratis</span>
        <s className="text-[0.55em] text-ink-400">{formatRupiah(policy.price)}</s>
      </span>
    )
  }
  return <span>{formatRupiah(policy.price)}</span>
}

/** Tabel jam masuk/keluar & biaya tambahan, gaya buku besar. */
export default function StayPolicies() {
  return (
    <dl className="grid border-t border-ink-900/15 sm:grid-cols-2 lg:grid-cols-4">
      {STAY_POLICIES.map((policy) => (
        <div
          key={policy.id}
          className="flex flex-col gap-3 border-b border-ink-900/15 py-6 sm:pr-6 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0"
        >
          <dt className="eyebrow text-ink-500">{policy.title}</dt>
          <dd className="font-display text-3xl leading-none">
            <PolicyValue policy={policy} />
          </dd>
          <dd className="text-sm leading-relaxed text-ink-500">{policy.note}</dd>
        </div>
      ))}
    </dl>
  )
}
