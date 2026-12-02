import { Link } from 'react-router'
import './Logo.css'

type LogoProps = {
  /** Use on olive backgrounds (footer, mobile sheet). */
  inverted?: boolean
}

function Logo({ inverted = false }: LogoProps) {
  return (
    <Link to="/" className={`logo${inverted ? ' logo--inverted' : ''}`} aria-label="Little Lemon — home">
      <svg className="logo__mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <ellipse cx="16" cy="16" rx="10" ry="14" fill="#F4CE14" transform="rotate(35 16 16)" />
      </svg>
      <span className="logo__word">Little Lemon</span>
    </Link>
  )
}

export default Logo
