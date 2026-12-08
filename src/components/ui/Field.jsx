import { cloneElement } from 'react'
import { cx } from '../../lib/cx'

const inputClass = (hasError) =>
  cx(
    'mt-2 w-full border-0 border-b bg-transparent px-0 py-3 text-[1.0625rem] text-slate-900 outline-none transition-colors duration-300 placeholder:text-mist-400 focus:border-slate-900',
    hasError ? 'border-red-700/70' : 'border-slate-900/20',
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
      <label htmlFor={id} className="label flex items-baseline justify-between text-slate-600">
        <span>{label}</span>
        {optional && <span className="tracking-[0.15em] text-mist-500 normal-case">opsional</span>}
      </label>
      {cloneElement(children, {
        id,
        'aria-invalid': Boolean(error),
        'aria-describedby': cx(hintId, errorId) || undefined,
        className: inputClass(Boolean(error)),
      })}
      {hint && !error && (
        <p id={hintId} className="mt-2 text-sm text-mist-600">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-red-800">
          {error}
        </p>
      )}
    </div>
  )
}
