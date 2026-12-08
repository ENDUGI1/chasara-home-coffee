import { STAY_POLICIES } from '../../data/site'
import { formatRupiah } from '../../lib/format'

function PolicyValue({ policy }) {
  if (policy.value) return policy.value
  if (policy.promo) {
    return (
      <>
        <em>Gratis</em>
        <s className="ml-3 font-sans text-sm text-mist-500">{formatRupiah(policy.price)}</s>
      </>
    )
  }
  return formatRupiah(policy.price)
}

/** Jam masuk/keluar & biaya tambahan dalam empat kolom terpusat. */
export default function StayPolicies() {
  return (
    <dl className="grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {STAY_POLICIES.map((policy) => (
        <div key={policy.id} className="px-6 text-center lg:border-l lg:border-slate-900/10 lg:first:border-l-0">
          <dt className="label text-teal-700">{policy.title}</dt>
          <dd className="mt-4 font-serif text-[1.75rem] leading-none text-slate-900">
            <PolicyValue policy={policy} />
          </dd>
          <dd className="mx-auto mt-4 max-w-[15rem] text-[0.9375rem] leading-relaxed text-slate-600">{policy.note}</dd>
        </div>
      ))}
    </dl>
  )
}
