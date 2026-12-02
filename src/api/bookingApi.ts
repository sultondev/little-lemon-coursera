/**
 * Local stand-in for the Meta capstone booking API (fetchAPI / submitAPI).
 * Availability is pseudo-random but deterministic per calendar date, so the
 * same day always shows the same booked slots.
 */

/** Every seating the kitchen offers, 24h "HH:MM". */
export const SERVICE_SLOTS = [
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
  '22:00',
  '22:30',
] as const

/** Minutes of notice needed before a same-day booking. */
const SAME_DAY_NOTICE_MIN = 30

function seededRandom(seed: number) {
  const m = 2 ** 35 - 31
  const a = 185852
  let s = seed % m
  return () => (s = (s * a) % m) / m
}

/** Returns the times still available on `date`, e.g. ["17:00", "18:30"]. */
export function fetchAPI(date: Date, now: Date = new Date()): string[] {
  const seed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate()
  const random = seededRandom(seed)
  const isToday = date.toDateString() === now.toDateString()
  const cutoff = now.getHours() * 60 + now.getMinutes() + SAME_DAY_NOTICE_MIN

  return SERVICE_SLOTS.filter((slot) => {
    const free = random() < 0.7
    if (!free) return false
    if (!isToday) return true
    const [h, m] = slot.split(':').map(Number)
    return h * 60 + m >= cutoff
  })
}

/** Pretends to send the booking to the server. Resolves true on success. */
export function submitAPI<T>(formData: T): Promise<boolean> {
  void formData
  return new Promise((resolve) => setTimeout(() => resolve(true), 400))
}
