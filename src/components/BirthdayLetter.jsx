import Art from './Art.jsx'
import * as art from '../assets/art/index.js'
// Edit your letter here:
const LETTER = [
  "It’s honestly crazy how one year ago, we were just two people who happened to connect through social media. 🥹💗🦋✨ Neither of us probably knew that this random connection would turn into something this meaningful. 🌸🫶🏻💕🎀",
  "We haven’t even met in real life yet, but somehow you’ve become one of the closest people in my life. 🥺🤍🧸🌷 You’re someone I can talk to about almost everything. 💌💭 Someone I can share my random thoughts, my happiest moments, my worries, and even the things I’ve never really told anyone else. 🫂💗🥹🌙 And honestly, that’s not something I find easily. 🦢✨💕",
  "I don’t know how you do it, but you’ve made a special little place in my life without even being physically around. 🥺💞🌷🎀 I genuinely appreciate every conversation, every laugh, every random moment, and all the little things that have made this one year so memorable. 🧸💌🦋💕🌸",
  "I hope this birthday brings you the kind of happiness that stays with you long after the celebrations are over. 🎂🎉🥳💗🎀🌷 I hope you keep smiling, achieving beautiful things, and being the same wonderful person you are. 🥹🫶🏻✨🌻💝",
  "And until the day we finally meet in real life, here’s a little reminder that you already mean a lot to someone on this side of the screen. 🥺💻💗🦋🫂🌙",
  "Thank you for being you, Samm. 🧸💕🌸🫶🏻 Keep smiling, keep shining, and never forget how special you are. 🎀✨🌷💖🥹🦢",
  "With lots of love and birthday excitement, 💌💗🎂🎉🧁🎀🦋💕"
]
export default function BirthdayLetter() {
  return (
    <section className="letter">
      <Art src={art.bearPlane} className="letter-plane" rot={3} float />
      <div className="col reveal">
        <p className="label left">03 / A NOTE FOR YOU</p>
        <h2 className="script big">Happy Birthday My Polar Bear 🐻‍❄️🐼♡</h2>
        <div className="lines">
          <div className="body">{LETTER.map((t, i) => <p key={i}>{t}</p>)}</div>
          <p className="script sign">Faizan Ansari ♡</p>
        </div>
        <Art src={art.bearsHug} className="letter-hug" />
      </div>
    </section>
  )
}
