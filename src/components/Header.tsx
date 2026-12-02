import { useEffect, useId, useState } from 'react'
import { Link, useLocation, type Location } from 'react-router'
import Logo from './Logo'
import { contact, loginItem, navItems, type NavItem } from '../data/site'
import './Header.css'

function isActive(item: NavItem, location: Location) {
  // The confirmation page belongs to the Reservations flow.
  if (item.to === '/booking' && location.pathname === '/confirmed') return true
  const [path, hash = ''] = item.to.split('#')
  const current = location.hash.replace('#', '')
  return location.pathname === path && current === hash
}

function Header() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />

        <nav className="header__nav" aria-label="Main">
          <ul role="list" className="header__links">
            {navItems.map((item) => {
              const active = isActive(item, location)
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`header__link${active ? ' is-active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
          <Link to={loginItem.to} className="btn btn--secondary btn--sm">
            {loginItem.label}
          </Link>
        </nav>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
        </button>
      </div>

      <div id={menuId} className="menu-sheet" hidden={!menuOpen}>
        <nav aria-label="Mobile">
          <ul role="list" className="menu-sheet__links">
            {[...navItems, loginItem].map((item) => {
              const active = isActive(item, location)
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`menu-sheet__link${active ? ' is-active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="menu-sheet__footer">
          <Link to="/booking" className="btn btn--primary btn--lg menu-sheet__cta" onClick={closeMenu}>
            Reserve a Table
          </Link>
          <p className="small menu-sheet__info">
            Open today {contact.hoursShort} · <a href={contact.phoneHref}>{contact.phone}</a>
          </p>
        </div>
      </div>
    </header>
  )
}

export default Header
