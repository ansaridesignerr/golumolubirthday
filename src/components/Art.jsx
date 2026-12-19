// Decorative graphic placed in a section. Position via className (see global.css).
export default function Art({ src, className = '', rot = 0, float = false, style }) {
  return <img className={`art ${float ? 'float' : ''} ${className}`} src={src} alt="" aria-hidden="true" draggable="false" style={{ rotate: `${rot}deg`, ...style }} />
}
