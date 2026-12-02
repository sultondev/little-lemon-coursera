import Photo from '../../components/Photo'
import { photos } from '../../data/photos'
import { contact } from '../../data/site'
import { formatDateShort, formatGuests, formatTime, occasionLabel, seatingLabel, type BookingValues } from './booking'

function BookingSummary({ values }: { values: BookingValues }) {
  const rows: [string, string, boolean?][] = [
    ['Date', formatDateShort(values.date)],
    ['Time', values.time ? formatTime(values.time) : 'Choose a time', !values.time],
    ['Guests', formatGuests(values.guests)],
    ['Seating', seatingLabel(values.seating)],
    ['Occasion', occasionLabel(values.occasion)],
  ]

  return (
    <aside className="booking-summary" aria-labelledby="summary-title">
      <div className="booking-summary__card">
        <h2 id="summary-title" className="booking-summary__title">
          Your reservation
        </h2>
        <dl className="booking-summary__list">
          {rows.map(([term, detail, pending]) => (
            <div key={term} className="booking-summary__row">
              <dt>{term}</dt>
              <dd className={pending ? 'is-pending' : undefined}>{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="booking-summary__card booking-summary__card--info">
        <Photo
          label="patio seating"
          image={photos.patio}
          ratio="16 / 9"
          sizes="340px"
          className="booking-summary__photo"
        />
        <div className="booking-summary__info">
          <p className="booking-summary__address">{contact.street}, Chicago</p>
          <p className="small">
            Free cancellation up to 2 hours before. Parties over 10, call{' '}
            <a href={contact.phoneHref}>{contact.phone}</a>.
          </p>
        </div>
      </div>
    </aside>
  )
}

export default BookingSummary
