const Flower = ({ x, y, s = 1, c = '#e9a3b8', c2 = '#f7d3dd', mid = '#f2c14e' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx="0" cy="-9" rx="6.5" ry="9.5" fill={c} transform={`rotate(${a})`} />)}
    {[36, 108, 180, 252, 324].map(a => <ellipse key={a} cx="0" cy="-6" rx="3.5" ry="6" fill={c2} opacity=".85" transform={`rotate(${a})`} />)}
    <circle r="4.2" fill={mid} /><circle r="1.6" fill="#b9873a" />
  </g>
)
const Leaf = ({ x, y, r, s = 1 }) => <path d="M0 0 q8 -9 18 0 q-9 9 -18 0z" fill="#9fbf9f" stroke="#7fa481" strokeWidth=".6" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} />
const Bud = ({ x, y, c = '#d9759b' }) => <g transform={`translate(${x} ${y})`}><circle r="4" fill={c} /><path d="M-4 -1 q4 -6 8 0" fill="#9fbf9f" /></g>
export default function FlowerBorder() {
  return (
    <svg className="flower-border" width="100%" height="78" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="fb" width="200" height="78" patternUnits="userSpaceOnUse">
          <path d="M-5 12 Q25 30 50 14 T100 14 T150 14 T205 12" fill="none" stroke="#7fa481" strokeWidth="2" strokeLinecap="round" />
          <path d="M45 14 q-3 22 2 34" fill="none" stroke="#9fbf9f" strokeWidth="1.4" /><path d="M150 14 q4 20 -1 30" fill="none" stroke="#9fbf9f" strokeWidth="1.4" />
          <Leaf x={14} y={20} r={30} /><Leaf x={72} y={12} r={-20} s={.9} /><Leaf x={118} y={20} r={35} /><Leaf x={178} y={12} r={-25} s={.9} />
          <Flower x={30} y={14} s={1.25} /><Flower x={100} y={12} s={1.05} c="#f5e3c4" c2="#fff6e6" mid="#e8a0b5" /><Flower x={165} y={14} s={1.2} c="#d9759b" c2="#f3a6bf" />
          <Flower x={47} y={52} s={.6} c="#f3a6bf" c2="#fde7ee" /><Bud x={149} y={48} /><Bud x={78} y={30} c="#f2c14e" /><Bud x={125} y={34} c="#e9a3b8" />
          <circle cx="8" cy="40" r="2" fill="#d8b77a" /><circle cx="190" cy="38" r="2" fill="#d8b77a" /><circle cx="88" cy="48" r="1.6" fill="#e9a3b8" />
        </pattern>
      </defs>
      <rect width="100%" height="78" fill="url(#fb)" />
    </svg>
  )
}
