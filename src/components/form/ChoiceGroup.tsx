import type { ReactNode } from 'react'
import './form.css'

export type Choice = {
  value: string
  disabled?: boolean
  /** Accessible name when the visual content isn't enough. */
  ariaLabel?: string
  content: ReactNode
}

type ChoiceGroupProps = {
  name: string
  legend: string
  required?: boolean
  value: string
  onChange: (value: string) => void
  choices: Choice[]
  variant: 'date' | 'time' | 'segmented'
  hint?: ReactNode
  error?: string
  className?: string
}

/**
 * A row of chips built from native radio inputs, so radiogroup semantics and
 * arrow-key navigation come for free (spec: "Chips use role=radiogroup + arrow-key nav").
 */
function ChoiceGroup({
  name,
  legend,
  required,
  value,
  onChange,
  choices,
  variant,
  hint,
  error,
  className = '',
}: ChoiceGroupProps) {
  const errorId = `${name}-error`
  return (
    <fieldset
      className={`choice-group choice-group--${variant} ${className}`.trim()}
      aria-describedby={error ? errorId : undefined}
    >
      <legend className="choice-group__legend">
        <span className="field__label">
          {legend}
          {required && (
            <span className="field__req" aria-hidden="true">
              {' '}*
            </span>
          )}
        </span>
        {hint}
      </legend>
      <div className="choice-group__options">
        {choices.map((choice) => {
          const id = `${name}-${choice.value}`
          return (
            <div key={choice.value} className="choice">
              <input
                type="radio"
                id={id}
                name={name}
                value={choice.value}
                checked={value === choice.value}
                disabled={choice.disabled}
                required={required}
                aria-label={choice.ariaLabel}
                onChange={() => onChange(choice.value)}
                className="choice__input"
              />
              <label htmlFor={id} className="choice__label">
                {choice.content}
              </label>
            </div>
          )
        })}
      </div>
      {error && (
        <p id={errorId} className="field__error">
          {error}
        </p>
      )}
    </fieldset>
  )
}

export default ChoiceGroup
