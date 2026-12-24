import { cloneElement } from 'react'
import { cx } from '../../lib/cx'

const inputClass = (hasError) =>
  cx(
    'mt-2 min-h-12 w-full rounded-control border-2 bg-white px-4 py-2.5 text-laut-900 placeholder:text-batu-600/80',
    hasError ? 'border-red-700' : 'border-batu-400 hover:border-laut-700',
  )

/**
 * Pembungkus field form: label, hint, pesan error, dan atribut aksesibilitas.
 * Children berupa satu elemen input/select/textarea; id & aria-* disuntikkan otomatis.
 */
export default function Field({ id, label, hint, error, optional, className, children }) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined

  return (
    <div className={className}>
      <label htmlFor={id} className="font-semibold">
        {label}
        {optional && <span className="font-normal text-batu-600"> (boleh kosong)</span>}
      </label>
      {cloneElement(children, {
        id,
        'aria-invalid': Boolean(error),
        'aria-describedby': cx(hintId, errorId) || undefined,
        className: inputClass(Boolean(error)),
      })}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-[0.9375rem] text-batu-600">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-[0.9375rem] font-medium text-red-800">
          {error}
        </p>
      )}
    </div>
  )
}
