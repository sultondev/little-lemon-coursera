export type Testimonial = {
  id: string
  name: string
  context: string
  rating: number
  quote: string
}

export const testimonials: Testimonial[] = [
  {
    id: 'sofia',
    name: 'Sofia R.',
    context: 'Birthday dinner',
    rating: 5,
    quote: "The lemon dessert alone is worth the trip. They remembered it was my daughter's birthday.",
  },
  {
    id: 'marcus',
    name: 'Marcus T.',
    context: 'Lincoln Square',
    rating: 5,
    quote: 'Best Greek salad in Chicago. The feta is the real thing.',
  },
  {
    id: 'priya-dan',
    name: 'Priya & Dan',
    context: 'Date night',
    rating: 5,
    quote: 'Booked online in a minute and our table was ready the moment we walked in.',
  },
  {
    id: 'elena',
    name: 'Elena K.',
    context: 'Family lunch',
    rating: 4,
    quote: "Like eating at a friend's family table. Generous portions, fair prices.",
  },
]

export const reviewSummary = { average: 4.8, count: '1,200+' }
