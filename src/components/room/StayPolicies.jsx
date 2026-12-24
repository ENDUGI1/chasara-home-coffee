import { STAY_POLICIES } from '../../data/site'
import { cx } from '../../lib/cx'
import { formatRupiah } from '../../lib/format'

function PolicyValue({ policy }) {
  if (policy.value) return policy.value
  if (!policy.promo) return formatRupiah(policy.price)
  return (
    <>
      Gratis <s className="ml-1 font-sans text-base tracking-normal text-batu-600">{formatRupiah(policy.price)}</s>
    </>
  )
}

/** Jam masuk/keluar & biaya tambahannya. */
export default function StayPolicies({ className }) {
  return (
    <dl className={cx('grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4', className)}>
      {STAY_POLICIES.map((policy) => (
        <div key={policy.id}>
          <dt className="font-semibold">{policy.title}</dt>
          <dd className="mt-1 font-display text-2xl tracking-tight">
            <PolicyValue policy={policy} />
          </dd>
          <dd className="mt-2 max-w-xs text-batu-600">{policy.note}</dd>
        </div>
      ))}
    </dl>
  )
}
