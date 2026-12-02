import { useMemo, useRef, useState, type FormEvent } from 'react'
import { SERVICE_SLOTS } from '../../api/bookingApi'
import ChoiceGroup, { type Choice } from '../../components/form/ChoiceGroup'
import Field from '../../components/form/Field'
import Stepper from '../../components/form/Stepper'
import BookingSummary from './BookingSummary'
import {
  bookableDates,
  formatDateShort,
  formatGuests,
  formatTime,
  MAX_GUESTS,
  MAX_REQUESTS,
  MIN_GUESTS,
  missingFields,
  OCCASIONS,
  occasionLabel,
  toISODate,
  validate,
  type BookingValues,
  type FieldName,
  type Occasion,
  type Seating,
} from './booking'

type BookingFormProps = {
  availableTimes: string[]
  onDateChange: (date: string) => void
  onSubmit: (values: BookingValues) => Promise<boolean>
  /** Injectable for tests. */
  today?: Date
}

const FIELD_ORDER: FieldName[] = ['date', 'time', 'guests', 'name', 'email', 'phone', 'requests']

function BookingForm({ availableTimes, onDateChange, onSubmit, today }: BookingFormProps) {
  const [startDay] = useState(() => today ?? new Date())
  const dates = useMemo(() => bookableDates(startDay), [startDay])

  const [values, setValues] = useState<BookingValues>(() => ({
    date: toISODate(startDay),
    time: '',
    guests: 2,
    occasion: 'none',
    seating: 'indoor',
    name: '',
    email: '',
    phone: '',
    requests: '',
  }))
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  // A time picked on another day may not exist on the new one — drop it.
  const effective: BookingValues = availableTimes.includes(values.time) ? values : { ...values, time: '' }
  const errors = validate(effective)
  const missing = missingFields(errors)
  const isValid = missing.length === 0
  const shownError = (f: FieldName) => (touched[f] ? errors[f] : undefined)
  const isValidShown = (f: FieldName) => Boolean(touched[f] && !errors[f])

  const set = <K extends keyof BookingValues>(key: K, value: BookingValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }))
    setSubmitError('')
  }
  const touch = (f: FieldName) => setTouched((t) => (t[f] ? t : { ...t, [f]: true }))

  const handleDate = (iso: string) => {
    set('date', iso)
    onDateChange(iso)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isValid) {
      setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])))
      const first = FIELD_ORDER.find((f) => errors[f])
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setSubmitting(true)
    try {
      const ok = await onSubmit(effective)
      if (!ok) setSubmitError("We couldn't complete your booking. Please try again or call us.")
    } catch {
      setSubmitError("We couldn't reach the restaurant. Check your connection and try again.")
    } finally {
      setSubmitting(false)
    }
  }

  const dateChoices: Choice[] = dates.map((d, i) => {
    const iso = toISODate(d)
    return {
      value: iso,
      ariaLabel: `${i === 0 ? 'Today, ' : ''}${d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}`,
      content: (
        <>
          <span className="date-chip__dow">
            {i === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' })}
          </span>
          <span className="date-chip__day">{d.getDate()}</span>
          <span className="date-chip__month">{d.toLocaleDateString('en-US', { month: 'short' })}</span>
        </>
      ),
    }
  })

  const timeChoices: Choice[] = SERVICE_SLOTS.map((slot) => {
    const free = availableTimes.includes(slot)
    return {
      value: slot,
      disabled: !free,
      ariaLabel: free ? undefined : `${formatTime(slot)}, booked`,
      content: formatTime(slot),
    }
  })

  const dayLabel = formatDateShort(values.date)
  const timesHint =
    availableTimes.length === 0
      ? `Fully booked on ${dayLabel}`
      : `${availableTimes.length} ${availableTimes.length === 1 ? 'time' : 'times'} available on ${dayLabel}`

  return (
    <div className="booking__layout">
      <form ref={formRef} className="booking-form" noValidate onSubmit={handleSubmit} aria-label="Reserve a table">
        {/* ---------- Step 1 ---------- */}
        <section className="booking-form__group" aria-labelledby="step-visit">
          <p className="eyebrow booking-form__step">Step 1 of 2</p>
          <h2 id="step-visit" className="booking-form__title">
            Your visit
          </h2>

          <ChoiceGroup
            name="date"
            legend="Date"
            required
            variant="date"
            value={values.date}
            onChange={handleDate}
            choices={dateChoices}
            hint={<span className="field__meta">Booking up to {dates.length} days ahead</span>}
          />

          <ChoiceGroup
            name="time"
            legend="Time"
            required
            variant="time"
            value={effective.time}
            onChange={(t) => {
              set('time', t)
              touch('time')
            }}
            choices={timeChoices}
            hint={
              <span className="field__meta" aria-live="polite">
                {timesHint}
              </span>
            }
            error={availableTimes.length === 0 ? 'No tables left — please pick another day.' : shownError('time')}
          />

          <div className="booking-form__row booking-form__row--3">
            <Stepper
              id="guests"
              label="Guests"
              value={values.guests}
              min={MIN_GUESTS}
              max={MAX_GUESTS}
              onChange={(n) => set('guests', n)}
              format={formatGuests}
              hint={values.guests === MAX_GUESTS ? 'Parties over 10, please call us.' : undefined}
            />

            <Field id="occasion" label="Occasion">
              {(a11y) => (
                <select
                  {...a11y}
                  name="occasion"
                  className="select"
                  value={values.occasion}
                  onChange={(e) => set('occasion', e.target.value as Occasion)}
                >
                  {OCCASIONS.map((o) => (
                    <option key={o} value={o}>
                      {o === 'none' ? 'None' : occasionLabel(o)}
                    </option>
                  ))}
                </select>
              )}
            </Field>

            <ChoiceGroup
              name="seating"
              legend="Seating"
              variant="segmented"
              value={values.seating}
              onChange={(s) => set('seating', s as Seating)}
              choices={[
                { value: 'indoor', content: 'Indoor' },
                { value: 'outdoor', content: 'Outdoor' },
              ]}
            />
          </div>
        </section>

        {/* ---------- Step 2 ---------- */}
        <section className="booking-form__group" aria-labelledby="step-details">
          <p className="eyebrow booking-form__step">Step 2 of 2</p>
          <h2 id="step-details" className="booking-form__title">
            Your details
          </h2>

          <Field id="name" label="Full name" required error={shownError('name')} valid={isValidShown('name')}>
            {(a11y) => (
              <input
                {...a11y}
                name="name"
                className="input"
                autoComplete="name"
                placeholder="Anna Papadakis"
                value={values.name}
                onChange={(e) => set('name', e.target.value)}
                onBlur={() => touch('name')}
              />
            )}
          </Field>

          <div className="booking-form__row">
            <Field id="email" label="Email address" required error={shownError('email')} valid={isValidShown('email')}>
              {(a11y) => (
                <input
                  {...a11y}
                  name="email"
                  type="email"
                  inputMode="email"
                  className="input"
                  autoComplete="email"
                  placeholder="name@example.com"
                  value={values.email}
                  onChange={(e) => set('email', e.target.value)}
                  onBlur={() => touch('email')}
                />
              )}
            </Field>

            <Field id="phone" label="Phone number" required error={shownError('phone')} valid={isValidShown('phone')}>
              {(a11y) => (
                <input
                  {...a11y}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  className="input"
                  autoComplete="tel-national"
                  placeholder="(312) 555-0199"
                  value={values.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  onBlur={() => touch('phone')}
                />
              )}
            </Field>
          </div>

          <Field
            id="requests"
            label="Special requests"
            optional
            error={errors.requests}
            hint={
              <span className="field__meta" aria-live="polite">
                {values.requests.length}/{MAX_REQUESTS}
              </span>
            }
          >
            {(a11y) => (
              <textarea
                {...a11y}
                name="requests"
                className="textarea"
                maxLength={MAX_REQUESTS}
                placeholder="Allergies, high chair, a quiet corner…"
                value={values.requests}
                onChange={(e) => set('requests', e.target.value)}
              />
            )}
          </Field>
        </section>

        {/* ---------- Actions (sticky bar on mobile) ---------- */}
        <div className="booking-form__actions">
          <p className="booking-form__mobile-summary" aria-hidden="true">
            <span>
              {dayLabel} · {effective.time ? formatTime(effective.time) : 'Choose a time'}
            </span>
            <span className="booking-form__mobile-guests">{formatGuests(values.guests)}</span>
          </p>
          <button
            type="submit"
            className="btn btn--primary btn--lg booking-form__submit"
            disabled={!isValid || submitting}
            aria-describedby="booking-status"
          >
            {submitting ? 'Reserving…' : 'Reserve a Table'}
          </button>
          <p id="booking-status" className="small booking-form__status" aria-live="polite">
            {submitError ? (
              <span className="booking-form__submit-error">{submitError}</span>
            ) : isValid ? (
              'All set — your table is one click away.'
            ) : (
              `Still needed: ${missing.join(', ')}.`
            )}
          </p>
        </div>
      </form>

      <BookingSummary values={effective} />
    </div>
  )
}

export default BookingForm
