import { Link } from 'react-router'
import Photo from '../../components/Photo'
import { photos } from '../../data/photos'
import { contact } from '../../data/site'
import './Hero.css'

function Hero() {
  return (
    <section className="hero on-green" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          <h1 id="hero-title" className="display hero__title">
            Little Lemon
          </h1>
          <p className="h1 hero__city">Chicago</p>
          <p className="lead hero__lead">
            A family-owned Mediterranean kitchen cooking traditional Greek and Italian recipes with a modern
            twist<span className="hero__lead-extra"> — and a table waiting for you</span>.
          </p>
          <div className="hero__actions">
            <Link to="/booking" className="btn btn--primary btn--lg">
              Reserve a Table
            </Link>
            <Link to="/#menu" className="text-link hero__menu-link">
              See the menu
            </Link>
          </div>
          <dl className="hero__facts">
            <div>
              <dt>Open today</dt>
              <dd>{contact.hoursShort}</dd>
            </div>
            <div>
              <dt>Find us</dt>
              <dd>{contact.street}</dd>
            </div>
          </dl>
        </div>
        <div className="hero__media">
          <Photo
            label="chef plating bruschetta, warm light"
            image={photos.heroChef}
            sizes="(min-width: 1024px) 460px, 100vw"
            priority
            className="hero__photo"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
