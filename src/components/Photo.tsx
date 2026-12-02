import './Photo.css'

type PhotoProps = {
  /** Describes the intended shot; also used as alt text for the placeholder. */
  label: string
  /** CSS aspect-ratio, e.g. "4 / 5". Omit to control it from CSS (default 16 / 10). */
  ratio?: string
  tone?: 'gray' | 'peach'
  className?: string
}

/**
 * Labelled photo placeholder from the design spec.
 * Swap for a real <img> once the course image pack is added.
 */
function Photo({ label, ratio, tone = 'gray', className = '' }: PhotoProps) {
  return (
    <div
      className={`photo photo--${tone} ${className}`.trim()}
      style={ratio ? { aspectRatio: ratio } : undefined}
      role="img"
      aria-label={label}
    >
      <span className="photo__label" aria-hidden="true">
        photo · {label}
      </span>
    </div>
  )
}

export default Photo
