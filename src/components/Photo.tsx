import type { PhotoSource } from '../data/photos'
import './Photo.css'

type PhotoProps = {
  /** Describes the intended shot; alt text for the placeholder when no image is given. */
  label: string
  /** Real photo. Without it a labelled placeholder is shown. */
  image?: PhotoSource
  /** CSS aspect-ratio, e.g. "4 / 5". Omit to control it from CSS (default 16 / 10). */
  ratio?: string
  tone?: 'gray' | 'peach'
  /** `sizes` attribute so the browser picks a sensible width. */
  sizes?: string
  /** Load immediately (above-the-fold images). */
  priority?: boolean
  className?: string
}

const WIDTHS = [400, 640, 960, 1280, 1600]

const cdn = (src: string, width: number) => `${src}?auto=format&fit=crop&w=${width}&q=75`

function Photo({
  label,
  image,
  ratio,
  tone = 'gray',
  sizes = '100vw',
  priority = false,
  className = '',
}: PhotoProps) {
  const style = ratio ? { aspectRatio: ratio } : undefined

  if (image) {
    return (
      <div className={`photo photo--${tone} ${className}`.trim()} style={style}>
        <img
          className="photo__img"
          src={cdn(image.src, 960)}
          srcSet={WIDTHS.map((w) => `${cdn(image.src, w)} ${w}w`).join(', ')}
          sizes={sizes}
          alt={image.alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
        />
      </div>
    )
  }

  return (
    <div className={`photo photo--${tone} ${className}`.trim()} style={style} role="img" aria-label={label}>
      <span className="photo__label" aria-hidden="true">
        photo · {label}
      </span>
    </div>
  )
}

export default Photo
