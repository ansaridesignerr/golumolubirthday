import FlowerBorder from './FlowerBorder.jsx'
import Polaroid from './Polaroid.jsx'
import cakeImg from '../assets/hero-cake.webp'
import heroLeft from '../assets/hero-left.webp'
import heroRight from '../assets/hero-right.webp'
import Art from './Art.jsx'
import * as art from '../assets/art/index.js'
export default function Hero() {
  return (
    <section className="hero">
      <FlowerBorder />
      <p className="label">A LITTLE BIRTHDAY CELEBRATION</p>
      <h1 className="reveal">Happy Birthday!</h1>
      <p className="script sub">Wishing you a day full of joy</p>
      <div className="hero-stage">
        <Polaroid portrait tape src={heroLeft} ratio="720/1280" caption="A birthday to remember" rotate={-8} idx={0} className="hl" deco={<Art src={art.bearCute} className="hp-l" rot={-4} />} />
        <img className="hero-cake" src={cakeImg} alt="Chocolate birthday cake" />
        <Polaroid portrait tape src={heroRight} ratio="720/1279" caption="Let the celebrations begin!" rotate={7} idx={1} className="hr" deco={<Art src={art.bearPink} className="hp-r" rot={5} />} />
      </div>
      <p className="script scroll">Scroll down for birthday wishes ↓</p>
    </section>
  )
}
