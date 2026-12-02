import { Link } from 'react-router'
import Logo from './Logo'
import { contact, loginItem, navItems, socials } from '../data/site'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer on-green">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo inverted />
            <p className="small">Family Mediterranean cooking on Chicago's North Side since 1995.</p>
          </div>

          <nav className="footer__col" aria-labelledby="footer-nav">
            <h2 id="footer-nav" className="eyebrow footer__title">
              Navigate
            </h2>
            <ul role="list" className="footer__list">
              {[...navItems, loginItem].map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h2 className="eyebrow footer__title">Visit</h2>
            <address className="footer__list">
              <span>
                {contact.street}
                <br />
                {contact.cityLine}
              </span>
              <a href={contact.phoneHref}>{contact.phone}</a>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <span>{contact.hoursWeek}</span>
            </address>
          </div>

          <div className="footer__col">
            <h2 className="eyebrow footer__title">Follow</h2>
            <ul role="list" className="footer__list">
              {socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noreferrer">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom small">
          <p>© {new Date().getFullYear()} Little Lemon</p>
          <p>
            Photos from{' '}
            <a href="https://unsplash.com" target="_blank" rel="noreferrer">
              Unsplash
            </a>{' '}
            · <a href="#">Privacy</a> · <a href="#">Accessibility</a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
