import type { ReactNode } from 'react'
import './form.css'

type FieldProps = {
  id: string
  label: string
  required?: boolean
  optional?: boolean
  error?: string
  valid?: boolean
  hint?: ReactNode
  /** Render-prop so the control receives a11y wiring (aria-describedby etc.). */
  children: (control: {
    id: string
    'aria-invalid': boolean
    'aria-required': boolean | undefined
    'aria-describedby': string | undefined
  }) => ReactNode
}

/** Label + control + error message, per spec §06 "Input field — states". */
function Field({ id, label, required, optional, error, valid, hint, children }: FieldProps) {
  const errorId = `${id}-error`
  return (
    <div className={`field${error ? ' field--invalid' : ''}${valid ? ' field--valid' : ''}`}>
      <div className="field__label-row">
        <label htmlFor={id} className="field__label">
          {label}
          {required && (
            <span className="field__req" aria-hidden="true">
              {' '}*
            </span>
          )}
          {optional && <span className="field__optional"> (optional)</span>}
        </label>
        {hint}
      </div>
      <div className="field__control">
        {children({
          id,
          'aria-invalid': Boolean(error),
          'aria-required': required || undefined,
          'aria-describedby': error ? errorId : undefined,
        })}
        {valid && (
          <span className="field__check" aria-hidden="true">
            ✓
          </span>
        )}
      </div>
      {error && (
        <p id={errorId} className="field__error">
          {error}
        </p>
      )}
    </div>
  )
}

export default Field
