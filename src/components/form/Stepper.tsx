import './form.css'

type StepperProps = {
  id: string
  label: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
  format: (value: number) => string
  hint?: string
}

/** − value + control. Buttons disable at the limits; the value is announced politely. */
function Stepper({ id, label, value, min, max, onChange, format, hint }: StepperProps) {
  const hintId = hint ? `${id}-hint` : undefined
  return (
    <div className="field">
      <div className="field__label-row">
        <span id={`${id}-label`} className="field__label">
          {label}
          <span className="field__req" aria-hidden="true">
            {' '}*
          </span>
        </span>
      </div>
      <div className="stepper" role="group" aria-labelledby={`${id}-label`} aria-describedby={hintId}>
        <button
          type="button"
          className="stepper__btn"
          aria-label="Fewer guests"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          −
        </button>
        <output id={id} className="stepper__value" aria-live="polite">
          {format(value)}
        </output>
        <button
          type="button"
          className="stepper__btn"
          aria-label="More guests"
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          +
        </button>
      </div>
      {hint && (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      )}
    </div>
  )
}

export default Stepper
