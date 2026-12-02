import { Link } from 'react-router'
import Photo from '../../components/Photo'
import { formatPrice, specials, type Dish } from '../../data/menu'
import './Specials.css'

function DishCard({ dish }: { dish: Dish }) {
  return (
    <li>
      <article className="dish-card">
        <Photo
          label={dish.photoLabel}
          image={dish.photo}
          ratio="16 / 10"
          sizes="(min-width: 1200px) 370px, (min-width: 768px) 33vw, 100vw"
          className="dish-card__photo"
        />
        <div className="dish-card__body">
          <div className="dish-card__head">
            <h3 className="h3">{dish.name}</h3>
            <span className="dish-card__price">{formatPrice(dish.price)}</span>
          </div>
          <p className="dish-card__desc">{dish.description}</p>
          <Link to="/order" className="text-link dish-card__cta">
            Order for delivery <span aria-hidden="true">→</span>
            <span className="visually-hidden"> — {dish.name}</span>
          </Link>
        </div>
      </article>
    </li>
  )
}

function Specials() {
  return (
    <section id="menu" className="section specials" aria-labelledby="specials-title">
      <div className="container">
        <p className="eyebrow">Fresh this week</p>
        <h2 id="specials-title" className="h2 specials__title">
          This week's specials
        </h2>
        <ul role="list" className="specials__grid">
          {specials.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </ul>
        <div className="specials__more">
          <Link to="/order" className="btn btn--secondary">
            View full menu
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Specials
