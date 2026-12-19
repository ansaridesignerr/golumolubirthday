import { useState } from 'react'
import { box, bucket } from '../assets/gift/index.js'
// Edit the gift message here:
const GIFT = {
  title: 'Happy 20th Birthday, Samm!',
  text: 'Roses, chocolates and every good wish I have, all for you. May this year be as sweet as this little surprise. ♡',
}
const sparks = Array.from({ length: 18 }, (_, i) => ({ a: (i / 18) * 360, d: 120 + (i % 4) * 34, c: ['#e9708f', '#f2c14e', '#f3a6bf', '#9fbf9f', '#c0392b'][i % 5] }))
export default function BirthdayGift() {
  const [open, setOpen] = useState(false)
  return (
    <section className="gift">
      <p className="label">02 / OPEN YOUR GIFT</p>
      <h2 className="title reveal">A little gift, just for you</h2>
      <p className="script sub">{open ? 'Tap again to close it.' : 'Tap the gift to open it.'}</p>
      <button className={`gift-btn ${open ? 'open' : ''}`} onClick={() => setOpen(o => !o)} aria-pressed={open} aria-label={open ? 'Close the gift' : 'Open the gift'}>
        <div className="gift-stage">
          <img className="gift-bucket" src={bucket} alt="A bouquet of roses and chocolates" draggable="false" />
          <img className="gift-box" src={box} alt="A gift box that says open me" draggable="false" />
          {open && <div className="sparks" aria-hidden>{sparks.map((s, i) => <i key={i} style={{ '--a': `${s.a}deg`, '--d': `${s.d}px`, background: s.c }} />)}</div>}
        </div>
      </button>
      <div className={`gift-note ${open ? 'show' : ''}`}>
        <h3 className="script">{GIFT.title}</h3>
        <p>{GIFT.text}</p>
      </div>
    </section>
  )
}
