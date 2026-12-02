import { describe, expect, it } from 'vitest'
import { fetchAPI, SERVICE_SLOTS } from '../../api/bookingApi'
import {
  formatPhone,
  formatTime,
  initializeTimes,
  makeReference,
  missingFields,
  updateTimes,
  validate,
  type BookingValues,
} from './booking'

const FUTURE = new Date(2030, 0, 15)

const valid: BookingValues = {
  date: '2030-01-15',
  time: '19:00',
  guests: 2,
  occasion: 'none',
  seating: 'indoor',
  name: 'Anna Papadakis',
  email: 'anna.p@example.com',
  phone: '(312) 555-0199',
  requests: '',
}

describe('available times', () => {
  it('initializeTimes returns a non-empty list of service slots', () => {
    const times = initializeTimes(FUTURE)
    expect(times.length).toBeGreaterThan(0)
    times.forEach((t) => expect(SERVICE_SLOTS).toContain(t))
  })

  it('updateTimes fetches times for the chosen date', () => {
    const state = updateTimes([], { type: 'date_changed', date: '2030-01-16' })
    expect(state).toEqual(fetchAPI(new Date(2030, 0, 16)))
  })

  it('is deterministic per date', () => {
    expect(fetchAPI(FUTURE)).toEqual(fetchAPI(new Date(2030, 0, 15)))
  })

  it('hides same-day times that are too soon', () => {
    const now = new Date(2030, 0, 15, 21, 45)
    expect(fetchAPI(new Date(2030, 0, 15), now).every((t) => t >= '22:15')).toBe(true)
  })
})

describe('validate', () => {
  it('accepts a complete booking', () => {
    expect(validate(valid)).toEqual({})
  })

  it('lists what is missing on an empty form, in order', () => {
    const errors = validate({ ...valid, time: '', name: '', email: '', phone: '' })
    expect(missingFields(errors)).toEqual(['time', 'name', 'email', 'phone'])
  })

  it('rejects malformed email and short phone numbers', () => {
    const errors = validate({ ...valid, email: 'anna.p@mail', phone: '555-0199' })
    expect(errors.email).toMatch(/valid email/i)
    expect(errors.phone).toMatch(/10-digit/i)
  })

  it('enforces the party size range', () => {
    expect(validate({ ...valid, guests: 0 }).guests).toBeDefined()
    expect(validate({ ...valid, guests: 11 }).guests).toBeDefined()
    expect(validate({ ...valid, guests: 10 }).guests).toBeUndefined()
  })
})

describe('formatting', () => {
  it('formats 24h slots as 12h times', () => {
    expect(formatTime('17:00')).toBe('5:00 PM')
    expect(formatTime('22:30')).toBe('10:30 PM')
    expect(formatTime('12:00')).toBe('12:00 PM')
  })

  it('formats 10-digit phone numbers', () => {
    expect(formatPhone('3125550199')).toBe('(312) 555-0199')
  })

  it('builds a reference from the booking date', () => {
    expect(makeReference(valid, () => 0.1007)).toBe('LL-0115-1007')
  })
})
