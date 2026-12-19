import Polaroid from './Polaroid.jsx'
import scenes from './MemoryArt.jsx'
import Art from './Art.jsx'
import * as art from '../assets/art/index.js'
// To use your own photos later, add their paths here (index = card number); cards without a path show the illustration.
const PHOTOS = {} // e.g. { 0: '/assets/memory-01.jpg' }
const caps = ['Here’s to your special day!', 'Cake, candles, and happy memories', 'Let the celebrations begin!', 'Wishing you the best year yet', 'Make a wish!', 'Birthday smiles all around', 'A little moment of joy', 'A birthday to remember', 'Here’s to your special day!']
const pos = [ // left %, top %, rotation
  [3, 2, -5], [37, 5, 3], [69, 1, -3], [5, 36, 4], [35, 39, -3], [68, 35, 5], [3, 70, -4], [36, 72, 3], [68, 69, -2]]
// Every photo has a cat peeking from behind its top edge, mixed so no neighbours match.
const P = [art.catPeace, 84], W = [art.catWhiskers, 94], H = [art.catHeart, 86]
const peekers = [P, W, H, H, P, W, W, H, P]
const tilts = [4, -3, 3, -4, 3, -2, 3, -3, 4]
export default function MemoryCollage() {
  return (
    <section className="memories">
      <p className="label">01 / BIRTHDAY MEMORIES</p>
      <h2 className="title reveal">A day worth celebrating</h2>
      <p className="script sub">A few little moments from your special day.</p>
      <div className="collage">
        {pos.map(([x, y, r], i) => (
          <div key={i} className="mem-item" style={{ left: `${x}%`, top: `${y}%`, zIndex: i + 1 }}>
            <Art src={peekers[i][0]} className="mem-peek" rot={tilts[i]} style={{ width: peekers[i][1], marginLeft: -peekers[i][1] / 2 }} />
            <Polaroid tape={i % 2 === 0 ? (i % 4 === 0 ? 'left' : 'right') : false} src={PHOTOS[i]} art={PHOTOS[i] ? null : scenes[i]()} caption={caps[i]} rotate={r} idx={i} className="mem" />
          </div>
        ))}
      </div>
    </section>
  )
}
