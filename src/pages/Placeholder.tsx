import { Link } from 'react-router'
import './Placeholder.css'

type PlaceholderProps = {
  eyebrow: string
  title: string
  body: string
}

/** Stub page for routes that are not built yet. */
function Placeholder({ eyebrow, title, body }: PlaceholderProps) {
  return (
    <section className="section placeholder">
      <div className="container placeholder__inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h1">{title}</h1>
        <p className="lead">{body}</p>
        <Link to="/" className="btn btn--secondary">
          Back to home
        </Link>
      </div>
    </section>
  )
}

export default Placeholder
