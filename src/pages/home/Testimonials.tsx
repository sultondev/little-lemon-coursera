import { reviewSummary, testimonials, type Testimonial } from '../../data/testimonials'
import './Testimonials.css'

const initials = (name: string) =>
  name
    .split(/\s+|&/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

function Stars({ rating }: { rating: number }) {
  // Stars are decorative; the numeric score is the accessible value.
  return (
    <div className="stars">
      <span aria-hidden="true" className="stars__glyphs">
        {'★'.repeat(rating)}
        <span className="stars__empty">{'☆'.repeat(5 - rating)}</span>
      </span>
      <span className="stars__score">
        <span className="visually-hidden">Rated </span>
        {rating.toFixed(1)}
        <span className="visually-hidden"> out of 5</span>
      </span>
    </div>
  )
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <li>
      <figure className="testimonial">
        <Stars rating={item.rating} />
        <blockquote className="testimonial__quote">
          <p>“{item.quote}”</p>
        </blockquote>
        <figcaption className="testimonial__author">
          <span className="testimonial__avatar" aria-hidden="true">
            {initials(item.name)}
          </span>
          <span>
            <span className="testimonial__name">{item.name}</span>
            <span className="testimonial__context">{item.context}</span>
          </span>
        </figcaption>
      </figure>
    </li>
  )
}

function Testimonials() {
  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="testimonials__head">
          <div>
            <p className="eyebrow">Testimonials</p>
            <h2 id="testimonials-title" className="h2 testimonials__title">
              What our guests say
            </h2>
          </div>
          <p className="small testimonials__summary">
            <strong>{reviewSummary.average}</strong> average · {reviewSummary.count} reviews
          </p>
        </div>
        <ul role="list" className="testimonials__grid">
          {testimonials.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Testimonials
