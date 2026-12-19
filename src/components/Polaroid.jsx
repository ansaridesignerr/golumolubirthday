const tones = [['#f4b183','#3d5a62'],['#e9a3a0','#4a6a6e'],['#f2c9a0','#6b8a9a'],['#d9a07a','#2f4a52'],['#c9d6e8','#e8c9c9']]
export const fallback = (n = 0) => {
  const [a, b] = tones[n % tones.length]
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 240'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${b}'/><stop offset='.62' stop-color='${a}'/><stop offset='1' stop-color='#fbe3d0'/></linearGradient></defs><rect width='300' height='240' fill='url(#g)'/><circle cx='170' cy='150' r='26' fill='#fff3d6' opacity='.85'/><path d='M0 170 Q80 140 150 175 T300 160 V240 H0Z' fill='#4b5a3a' opacity='.85'/></svg>`
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg)
}
export default function Polaroid({ src, caption, rotate = 0, tape = false, idx = 0, portrait = false, ratio, art, className = '', style, onClick, children, deco, ...rest }) {
  return (
    <figure className={`polaroid ${portrait ? 'portrait' : ''} ${className}`} style={{ '--rot': `${rotate}deg`, ...style }} onClick={onClick} {...rest}>
      {tape && <span className={`tape ${tape === 'left' ? 'tl' : tape === 'right' ? 'tr' : ''}`} />}
      <div className="ph" style={ratio ? { aspectRatio: ratio } : undefined}>{art ? <div className="art-ph" role="img" aria-label={caption || ''}>{art}</div> : <img src={src} alt={caption || ''} draggable="false" loading="lazy" onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = fallback(idx) }} />}{children}</div>
      {caption && <figcaption>{caption}</figcaption>}
      {deco}
    </figure>
  )
}
