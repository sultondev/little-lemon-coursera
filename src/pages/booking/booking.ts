import { fetchAPI } from '../../api/bookingApi'

/* ---------- Types ---------- */

export const OCCASIONS = ['none', 'birthday', 'anniversary', 'other'] as const
export type Occasion = (typeof OCCASIONS)[number]
export type Seating = 'indoor' | 'outdoor'

export type BookingValues = {
  date: string // YYYY-MM-DD, local
  time: string // HH:MM, '' until chosen
  guests: number
  occasion: Occasion
  seating: Seating
  name: string
  email: string
  phone: string
  requests: string
}

export type Booking = BookingValues & { reference: string }

export const MIN_GUESTS = 1
export const MAX_GUESTS = 10
export const MAX_REQUESTS = 200
export const BOOKING_WINDOW_DAYS = 30

/* ---------- Dates & formatting ---------- */

export function toISODate(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/** Parses YYYY-MM-DD as a local date (not UTC). */
export function fromISODate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function bookableDates(from: Date = new Date(), days = BOOKING_WINDOW_DAYS) {
  return Array.from({ length: days }, (_, i) => new Date(from.getFullYear(), from.getMonth(), from.getDate() + i))
}

export const formatTime = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}

export const formatDateShort = (iso: string) =>
  fromISODate(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

export const formatDateLong = (iso: string) =>
  fromISODate(iso).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })

export const formatGuests = (n: number) => `${n} ${n === 1 ? 'guest' : 'guests'}`

export const formatPhone = (raw: string) => {
  const d = raw.replace(/\D/g, '')
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : raw
}

export const occasionLabel = (o: Occasion) => (o === 'none' ? 'No occasion' : o[0].toUpperCase() + o.slice(1))

export const seatingLabel = (s: Seating) => (s === 'indoor' ? 'Indoor' : 'Outdoor')

export function makeReference(values: BookingValues, random: () => number = Math.random) {
  const mmdd = values.date.slice(5).replace('-', '')
  const suffix = String(Math.floor(random() * 10000)).padStart(4, '0')
  return `LL-${mmdd}-${suffix}`
}

/* ---------- Available times reducer (capstone: initializeTimes / updateTimes) ---------- */

export type TimesAction = { type: 'date_changed'; date: string }

export function initializeTimes(today: Date = new Date()): string[] {
  return fetchAPI(today)
}

export function updateTimes(state: string[], action: TimesAction): string[] {
  switch (action.type) {
    case 'date_changed':
      return fetchAPI(fromISODate(action.date))
    default:
      return state
  }
}

/* ---------- Validation ---------- */

export type FieldName = 'date' | 'time' | 'guests' | 'name' | 'email' | 'phone' | 'requests'
export type Errors = Partial<Record<FieldName, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validate(values: BookingValues): Errors {
  const errors: Errors = {}
  if (!values.date) errors.date = 'Choose a date.'
  if (!values.time) errors.time = 'Choose a time.'
  if (values.guests < MIN_GUESTS || values.guests > MAX_GUESTS)
    errors.guests = `Between ${MIN_GUESTS} and ${MAX_GUESTS} guests. For larger parties, please call.`
  if (values.name.trim().length < 2) errors.name = values.name.trim() ? 'Enter your full name.' : 'Enter your name.'
  if (!values.email.trim()) errors.email = 'Enter your email address.'
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Enter a valid email, e.g. name@example.com.'
  const digits = values.phone.replace(/\D/g, '')
  if (!digits) errors.phone = 'Enter your phone number.'
  else if (digits.length !== 10) errors.phone = 'Enter a 10-digit phone number.'
  if (values.requests.length > MAX_REQUESTS) errors.requests = `Keep it under ${MAX_REQUESTS} characters.`
  return errors
}

/** Short labels for the "Still needed:" helper beside the submit button. */
export function missingFields(errors: Errors): string[] {
  const order: FieldName[] = ['date', 'time', 'guests', 'name', 'email', 'phone', 'requests']
  const label: Record<FieldName, string> = {
    date: 'date',
    time: 'time',
    guests: 'party size',
    name: 'name',
    email: 'email',
    phone: 'phone',
    requests: 'shorter request',
  }
  return order.filter((f) => errors[f]).map((f) => label[f])
}
