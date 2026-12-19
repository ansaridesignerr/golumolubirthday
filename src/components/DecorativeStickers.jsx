const base = { pink: ['#f6c3cf', '#8a3b55'], green: ['#bcd6c1', '#4a6b52'], yellow: ['#f4e0a0', '#8a6d2b'] }
export default function Sticker({ text, sub, color = 'pink', shape = 'badge', rot = 0, style, float = true }) {
  const [bg, fg] = base[color]
  return <div className={`sticker ${shape} ${float ? 'float' : ''}`} style={{ '--rot': `${rot}deg`, background: bg, color: fg, ...style }}><b>{text}</b>{sub && <small>{sub}</small>}</div>
}
