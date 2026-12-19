// Pastel scrapbook illustrations, one per memory card (matched to each card's title).
const P = { pink: '#E8AEBE', rose: '#D9759B', burg: '#713A50', cream: '#F7F0E5', gold: '#F2C14E', peach: '#F6C9A8', lav: '#CDB8E0', mint: '#A8D5BA', plum: '#3b2644', white: '#fffaf3' }
const Bg = ({ id, a, b }) => <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs><rect width="300" height="225" fill={`url(#${id})`} /></>
const Star = ({ x, y, s = 1, c = P.gold, o = 1 }) => <polygon opacity={o} fill={c} transform={`translate(${x} ${y}) scale(${s})`} points="0,-10 2.9,-3.5 9.5,-3 4.6,1.5 6,8.5 0,5 -6,8.5 -4.6,1.5 -9.5,-3 -2.9,-3.5" />
const Heart = ({ x, y, s = 1, c = P.rose }) => <path fill={c} transform={`translate(${x} ${y}) scale(${s})`} d="M0 6 C-12 -3 -6 -12 0 -5 C6 -12 12 -3 0 6z" />
const Balloon = ({ x, y, c, r = 24, face, sx = 150, sy = 215 }) => (
  <g><path d={`M${x} ${y + r * 1.25} Q${(x + sx) / 2 + 8} ${(y + sy) / 2} ${sx} ${sy}`} stroke="#8a6a74" strokeWidth="1.2" fill="none" />
    <ellipse cx={x} cy={y} rx={r} ry={r * 1.18} fill={c} /><ellipse cx={x - r * .35} cy={y - r * .45} rx={r * .2} ry={r * .32} fill="#fff" opacity=".45" />
    <path d={`M${x - 4} ${y + r * 1.2} l4 5 l4 -5z`} fill={c} />
    {face && <g stroke={P.burg} strokeWidth="2" strokeLinecap="round" fill="none"><path d={`M${x - 9} ${y - 3} q2 -3 4 0M${x + 5} ${y - 3} q2 -3 4 0`} /><path d={`M${x - 8} ${y + 6} q8 9 16 0`} /></g>}
  </g>
)
const dots = (n, seed, cols) => Array.from({ length: n }, (_, i) => { const a = (i * 97 + seed * 31) % 300, b = (i * 53 + seed * 17) % 225; return <rect key={i} x={a} y={b} width="5" height="8" rx="1.5" fill={cols[i % cols.length]} transform={`rotate(${(i * 47) % 180} ${a} ${b})`} opacity=".85" /> })
const confetti = [P.rose, P.gold, P.mint, P.lav, P.pink]
const Flame = ({ x, y }) => <g><ellipse cx={x} cy={y - 6} rx="9" ry="12" fill={P.gold} opacity=".3" /><path d={`M${x} ${y - 16} q6 8 0 14 q-6 -6 0 -14z`} fill="#ffb347" /><path d={`M${x} ${y - 10} q2.5 3 0 6 q-2.5 -3 0 -6z`} fill="#fff6c8" /></g>

const scenes = [
  // 0 Here's to your special day! - balloons + bunting
  () => <svg viewBox="0 0 300 225"><Bg id="a0" a="#fbe4d8" b="#f3b9c8" />
    <path d="M0 14 Q75 40 150 14 T300 14" stroke={P.burg} strokeWidth="1.5" fill="none" />
    {[22, 60, 98, 136, 174, 212, 250, 282].map((x, i) => <path key={x} d={`M${x} ${i % 2 ? 28 : 24} l11 0 l-5.5 18z`} fill={[P.rose, P.gold, P.cream, P.lav][i % 4]} />)}
    <Balloon x={92} y={105} c={P.rose} /><Balloon x={150} y={85} c={P.gold} r={27} /><Balloon x={208} y={108} c={P.pink} />
    <Heart x={40} y={170} /><Heart x={262} y={160} s={1.2} c={P.burg} /><Star x={250} y={70} s={.9} /><Star x={46} y={100} s={.8} c={P.cream} /></svg>,
  // 1 Cake, candles, and happy memories
  () => <svg viewBox="0 0 300 225"><Bg id="a1" a="#fff1e6" b="#f6cdd6" />{dots(22, 3, confetti)}
    <ellipse cx="150" cy="196" rx="92" ry="13" fill="#d8bfc9" /><path d="M78 150 v38 a72 12 0 0 0 144 0 v-38z" fill={P.rose} /><ellipse cx="150" cy="150" rx="72" ry="12" fill={P.pink} />
    <path d="M100 118 v34 a50 9 0 0 0 100 0 v-34z" fill="#f7e3d3" /><ellipse cx="150" cy="118" rx="50" ry="9" fill={P.white} />
    <path d="M100 120 q6 16 14 4 q6 14 14 2 q6 14 14 0 q6 14 14 2 q6 12 14 -2 q6 8 14 -6 v-2z" fill={P.white} />
    {[128, 150, 172].map((x, i) => <g key={x}><rect x={x - 3} y="88" width="6" height="30" rx="2" fill={[P.rose, P.mint, P.gold][i]} /><Flame x={x} y={88} /></g>)}
    {[96, 126, 174, 204].map(x => <circle key={x} cx={x} cy="168" r="5" fill="#d6304f" />)}</svg>,
  // 2 Let the celebrations begin! - party popper
  () => <svg viewBox="0 0 300 225"><Bg id="a2" a="#e9dcf2" b="#fbd9c4" />
    <path d="M30 205 L70 120 L112 160z" fill={P.gold} /><path d="M30 205 L52 160 L72 182z" fill={P.rose} opacity=".9" /><path d="M52 160 L70 120 L82 134 L66 166z" fill={P.pink} opacity=".7" />
    <g stroke={P.rose} strokeWidth="3" fill="none" strokeLinecap="round"><path d="M96 130 Q130 70 190 80 T270 50" /><path d="M110 150 Q170 130 190 170 T280 150" stroke={P.mint} /><path d="M84 112 Q90 60 140 40" stroke={P.gold} /></g>
    {dots(34, 7, confetti)}<Star x={205} y={40} s={1.1} /><Star x={250} y={105} s={.8} c={P.rose} /><Star x={150} y={110} s={.7} c={P.cream} /></svg>,
  // 3 Wishing you the best year yet - shooting star
  () => <svg viewBox="0 0 300 225"><Bg id="a3" a="#4a3055" b="#e8a3b6" />
    {[[30, 30], [90, 18], [230, 26], [270, 70], [40, 90], [140, 40], [200, 80]].map(([x, y], i) => <Star key={i} x={x} y={y} s={.5 + (i % 3) * .2} c={P.cream} o={.9} />)}
    <path d="M40 190 Q120 130 195 98" stroke="#fff" strokeOpacity=".6" strokeWidth="10" strokeLinecap="round" fill="none" /><path d="M70 176 Q130 138 195 98" stroke={P.gold} strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" fill="none" />
    <Star x={200} y={96} s={3.1} c={P.gold} /><Star x={200} y={96} s={1.6} c="#fff3c4" />
    <path d="M232 178 a30 30 0 1 0 22 40 a24 24 0 1 1 -22 -40z" fill={P.cream} opacity=".9" /><Heart x={70} y={110} s={.9} c={P.pink} /></svg>,
  // 4 Make a wish! - candle + glow
  () => <svg viewBox="0 0 300 225"><Bg id="a4" a="#2f2038" b="#6b3a57" />
    <circle cx="150" cy="92" r="70" fill={P.gold} opacity=".12" /><circle cx="150" cy="92" r="42" fill={P.gold} opacity=".16" />
    <path d="M104 196 l10 -34 h72 l10 34z" fill={P.pink} /><path d="M112 166 q38 -26 76 0z" fill={P.white} />
    <path d="M112 164 q8 -22 22 -14 q8 -18 20 -4 q16 -16 26 6 q10 -4 8 12z" fill="#f3a6bf" />
    <rect x="145" y="108" width="10" height="38" rx="3" fill={P.cream} /><rect x="145" y="118" width="10" height="4" fill={P.rose} /><rect x="145" y="130" width="10" height="4" fill={P.rose} /><Flame x={150} y={108} />
    <Star x={70} y={60} s={.9} c={P.cream} /><Star x={236} y={50} s={1.1} /><Star x={256} y={130} s={.7} c={P.pink} /><Star x={46} y={140} s={.7} /><Star x={200} y={32} s={.6} c={P.cream} /></svg>,
  // 5 Birthday smiles all around - smiley balloons
  () => <svg viewBox="0 0 300 225"><Bg id="a5" a="#fdeedd" b="#f4c1cf" />
    <Balloon x={80} y={112} c={P.gold} r={30} face sx={150} sy={210} /><Balloon x={150} y={90} c={P.rose} r={32} face sx={150} sy={210} /><Balloon x={222} y={115} c={P.mint} r={30} face sx={150} sy={210} />
    <Heart x={36} y={60} /><Heart x={266} y={52} s={1.2} c={P.burg} /><Star x={36} y={170} s={.8} c={P.cream} /><Star x={268} y={170} s={.9} />{dots(10, 5, confetti)}</svg>,
  // 6 A little moment of joy - flowers
  () => <svg viewBox="0 0 300 225"><Bg id="a6" a="#f9efe3" b="#e9d7e2" />
    <g stroke="#7fa481" strokeWidth="3" fill="none" strokeLinecap="round"><path d="M150 190 Q148 140 110 98" /><path d="M150 190 Q150 130 150 78" /><path d="M150 190 Q156 140 196 100" /></g>
    {[[110, 94, P.rose], [150, 72, P.gold], [196, 96, P.pink]].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map(a => <ellipse key={a} cy="-13" rx="9" ry="14" fill={c} transform={`rotate(${a})`} />)}<circle r="7" fill={P.burg} opacity=".85" /></g>)}
    <path d="M128 188 q-4 -6 4 -10 q10 -4 14 4z M172 188 q4 -6 -4 -10 q-10 -4 -14 4z" fill="#9fbf9f" />
    <path d="M118 186 h64 l-8 32 h-48z" fill={P.peach} /><rect x="114" y="180" width="72" height="9" rx="3" fill={P.rose} /><Heart x={60} y={60} s={1} /><Star x={246} y={56} s={1} c={P.gold} /><Star x={60} y={160} s={.7} c={P.rose} /></svg>,
  // 7 A birthday to remember - gift boxes
  () => <svg viewBox="0 0 300 225"><Bg id="a7" a="#f8e3dc" b="#efbdcb" />{dots(16, 9, confetti)}
    <rect x="62" y="132" width="110" height="78" rx="4" fill={P.rose} /><rect x="108" y="132" width="18" height="78" fill={P.cream} /><rect x="56" y="116" width="122" height="22" rx="4" fill="#e58aa9" /><rect x="108" y="116" width="18" height="22" fill={P.cream} />
    <path d="M117 116 C95 84 70 104 108 116z M117 116 C139 84 164 104 126 116z" fill={P.cream} stroke={P.pink} strokeWidth="2" />
    <rect x="178" y="150" width="68" height="60" rx="4" fill={P.gold} /><rect x="204" y="150" width="14" height="60" fill={P.white} /><rect x="172" y="138" width="80" height="16" rx="3" fill="#e6ac33" /><rect x="204" y="138" width="14" height="16" fill={P.white} />
    <path d="M211 138 C196 116 180 130 204 138z M211 138 C226 116 242 130 218 138z" fill={P.white} stroke={P.rose} strokeWidth="1.5" />
    <Star x={50} y={60} s={1} /><Star x={258} y={70} s={.9} c={P.cream} /><Heart x={246} y={112} s={.9} /></svg>,
  // 8 Here's to your special day! (toast)
  () => <svg viewBox="0 0 300 225"><Bg id="a8" a="#fde9d6" b="#f5c4cc" />
    <g transform="rotate(-18 110 190)"><path d="M82 70 h56 q0 54 -28 62 q-28 -8 -28 -62z" fill={P.white} opacity=".7" stroke="#b98a97" strokeWidth="2" /><path d="M85 88 h50 q-2 36 -25 44 q-23 -8 -25 -44z" fill={P.rose} opacity=".75" /><rect x="107" y="132" width="6" height="42" fill="#b98a97" /><ellipse cx="110" cy="178" rx="22" ry="5" fill="#b98a97" /></g>
    <g transform="rotate(18 190 190)"><path d="M162 70 h56 q0 54 -28 62 q-28 -8 -28 -62z" fill={P.white} opacity=".7" stroke="#b98a97" strokeWidth="2" /><path d="M165 88 h50 q-2 36 -25 44 q-23 -8 -25 -44z" fill={P.gold} opacity=".7" /><rect x="187" y="132" width="6" height="42" fill="#b98a97" /><ellipse cx="190" cy="178" rx="22" ry="5" fill="#b98a97" /></g>
    <Star x={150} y={52} s={1.5} /><Star x={128} y={34} s={.7} c={P.cream} /><Star x={176} y={30} s={.8} c={P.rose} />{dots(14, 11, confetti)}</svg>,
]
export default scenes
