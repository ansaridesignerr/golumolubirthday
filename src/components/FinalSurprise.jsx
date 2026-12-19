import { useEffect, useRef, useState } from 'react'
import Polaroid from './Polaroid.jsx'
import scenes from './MemoryArt.jsx'
import { sprite } from '../assets/wish/index.js'
const caps = ['Cake, candles, and happy memories', 'Wishing you the best year yet', 'A birthday to remember', 'Let the celebrations begin!', 'Birthday smiles all around', 'A little moment of joy', 'Cake, candles, and happy memories', 'Wishing you the best year yet']
// Which illustration goes with each caption (see MemoryArt.jsx): cake, star, gifts, popper, smiles, flowers, candle, balloons
const ART = [1, 3, 7, 2, 5, 6, 4, 0]
const colors = ['#e9708f', '#f2c14e', '#7fc4c0', '#f3a6bf', '#fff4ea']
export default function FinalSurprise() {
  const [done, setDone] = useState(false)
  const [burst, setBurst] = useState(0)
  const [playing, setPlaying] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  // Each wish remounts the cake (new key), so the blow-out always replays from the first frame, exactly once.
  const wish = () => {
    if (playing) return
    setDone(true); setBurst(b => b + 1); setPlaying(true)
    clearTimeout(timer.current); timer.current = setTimeout(() => setPlaying(false), 1900)
  }
  return (
    <section className="surprise">
      <p className="label light">04 / MAKE A WISH</p>
      <h2 className="title light reveal">One more birthday surprise</h2>
      <div className="strip-wrap">
      <div className="strip"><div className="line" />
        {caps.map((c, i) => <Polaroid key={i} tape art={scenes[ART[i]]()} caption={c} idx={i + 1} rotate={0} className="mini" />)}
      </div></div>
      <div className="cake-wrap">
        <div key={`cake-${burst}`} className={`final-cake blow ${burst > 0 ? 'play' : ''}`} style={{ backgroundImage: `url(${sprite})` }} role="img" aria-label={done ? 'She blows out the birthday candles' : 'A girl with a birthday cake and lit candles'} />
        {done && <div className="confetti" key={`confetti-${burst}`} aria-hidden>{Array.from({ length: 46 }).map((_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, background: colors[i % 5], animationDelay: `${0.8 + (i % 9) * 0.07}s`, '--dx': `${((i * 53) % 120) - 60}px`, '--r': `${(i * 47) % 360}deg` }} />)}</div>}
      </div>
      <button className="wish-btn" onClick={wish} disabled={playing}>{done ? 'Make another wish' : 'Make a wish'}</button>
      <p className="hint">{done ? 'Your wish is on its way ✦' : 'Select the button to preview the interaction.'}</p>
      {done && <p className="script wish-msg">Happy Birthday, Samm! May every wish you made tonight come true. ♡</p>}
      <p className="script end">Hope your birthday is full of everything you love!</p>
      <p className="made">MADE WITH LOVE • YOUR NAME HERE</p>
    </section>
  )
}
