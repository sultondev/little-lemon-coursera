import { useReducer } from 'react'
import { useNavigate } from 'react-router'
import { submitAPI } from '../../api/bookingApi'
import BookingForm from './BookingForm'
import { initializeTimes, makeReference, updateTimes, type Booking, type BookingValues } from './booking'
import './Booking.css'

function BookingPage() {
  const navigate = useNavigate()
  const [availableTimes, dispatch] = useReducer(updateTimes, undefined, () => initializeTimes())

  async function submitForm(values: BookingValues) {
    const booking: Booking = { ...values, reference: makeReference(values) }
    const ok = await submitAPI(booking)
    if (ok) navigate('/confirmed', { state: booking })
    return ok
  }

  return (
    <>
      <section className="booking-hero on-green" aria-labelledby="booking-title">
        <div className="container booking-hero__inner">
          <div>
            <p className="eyebrow booking-hero__eyebrow">Reservations</p>
            <h1 id="booking-title" className="h1 booking-hero__title">
              Reserve a table
            </h1>
          </div>
          <p className="booking-hero__intro">
            Takes about a minute.
            <span className="booking-hero__intro-extra">
              {' '}
              We'll hold your table for 15 minutes past your booking time.
            </span>
          </p>
        </div>
      </section>

      <div className="booking">
        <div className="container">
          <BookingForm
            availableTimes={availableTimes}
            onDateChange={(date) => dispatch({ type: 'date_changed', date })}
            onSubmit={submitForm}
          />
        </div>
      </div>
    </>
  )
}

export default BookingPage
