import { cloneElement } from 'react'
import { cx } from '../../lib/cx'

export const inputClass = (hasError) =>
  cx(
    'w-full border-0 border-b-2 bg-transparent px-0 py-3 text-lg text-ink-900 outline-none transition-colors placeholder:text-ink-400/70 focus:border-harbor-600',
    hasError ? 'border-chili-500' : 'border-ink-900/20',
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
      <label htmlFor={id} className="eyebrow flex items-baseline justify-between text-ink-500">
        <span>{label}</span>
        {optional && <span className="normal-case text-ink-400">opsional</span>}
      </label>
      {cloneElement(children, {
        id,
        'aria-invalid': Boolean(error),
        'aria-describedby': cx(hintId, errorId) || undefined,
        className: inputClass(Boolean(error)),
      })}
      {hint && !error && (
        <p id={hintId} className="mt-2 text-sm text-ink-400">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-chili-500">
          {error}
        </p>
      )}
    </div>
  )
}
