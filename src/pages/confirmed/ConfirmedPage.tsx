import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import Placeholder from '../Placeholder'
import { contact } from '../../data/site'
import {
  formatDateLong,
  formatGuests,
  formatPhone,
  formatTime,
  occasionLabel,
  seatingLabel,
  type Booking,
} from '../booking/booking'
import './Confirmed.css'

function isBooking(state: unknown): state is Booking {
  return typeof state === 'object' && state !== null && 'reference' in state && 'time' in state
}

function ConfirmedPage() {
  const { state } = useLocation()
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  if (!isBooking(state)) {
    return (
      <Placeholder
        eyebrow="Reservations"
        title="No booking to show"
        body="Confirmation details appear here right after you reserve a table."
      />
    )
  }

  const firstName = state.name.trim().split(/\s+/)[0]

  return (
    <div className="confirmed">
      <div className="container">
        <section className="confirmed__panel" role="status" aria-labelledby="confirmed-title">
          <div className="confirmed__head">
            <span className="confirmed__badge" aria-hidden="true">
              ✓
            </span>
            <p className="eyebrow">Booking confirmed</p>
            <h1 id="confirmed-title" ref={headingRef} tabIndex={-1} className="confirmed__title">
              Your table is reserved!
            </h1>
            <p className="confirmed__lead">
              We've emailed the details to <strong>{state.email}</strong>. See you soon, {firstName}.
            </p>
            <p className="confirmed__ref">
              <span>Reference</span> <code>{state.reference}</code>
            </p>
          </div>

          <dl className="confirmed__facts">
            <div>
              <dt>Date</dt>
              <dd>{formatDateLong(state.date)}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{formatTime(state.time)}</dd>
            </div>
            <div>
              <dt>Guests</dt>
              <dd>{formatGuests(state.guests)}</dd>
            </div>
          </dl>

          <dl className="confirmed__details">
            <div>
              <dt>Name</dt>
              <dd>{state.name}</dd>
            </div>
            <div>
              <dt>Seating · Occasion</dt>
              <dd>
                {seatingLabel(state.seating)} · {occasionLabel(state.occasion)}
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{state.email}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{formatPhone(state.phone)}</dd>
            </div>
            <div className="confirmed__wide">
              <dt>Special requests</dt>
              <dd>{state.requests.trim() || 'None'}</dd>
            </div>
          </dl>

          <div className="confirmed__actions">
            <p className="small">
              {contact.street}, Chicago · Need a change? <a href={contact.phoneHref}>{contact.phone}</a>
            </p>
            <div className="confirmed__buttons">
              <Link to="/booking" className="btn btn--secondary">
                Make another reservation
              </Link>
              <Link to="/" className="btn btn--primary">
                Back to home
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ConfirmedPage
