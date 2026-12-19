const cols = ['#e9708f', '#7fc4c0', '#f2c14e', '#7fc4c0', '#e9708f']
export default function BirthdayCake({ lit = true, className = '' }) {
  return (
    <svg className={`cake ${className}`} viewBox="0 0 300 300" role="img" aria-label="Birthday cake">
      <ellipse cx="150" cy="262" rx="140" ry="24" fill="#cfc4d6" /><ellipse cx="150" cy="256" rx="136" ry="20" fill="#e3dbe8" />
      <path d="M40 200 v38 a110 26 0 0 0 220 0 v-38z" fill="#d9759b" /><ellipse cx="150" cy="200" rx="110" ry="28" fill="#f3a6bf" />
      <path d="M40 200 q0 28 110 28 t110-28" fill="none" stroke="#fff" strokeOpacity=".0" />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={58 + i * 16.8} cy={236 + Math.sin(i / 11 * Math.PI) * 11} r="3.5" fill="#fde7ee" />)}
      <path d="M72 150 v46 a78 20 0 0 0 156 0 v-46z" fill="#f6e4d6" /><ellipse cx="150" cy="150" rx="78" ry="20" fill="#fff4ea" />
      <path d="M72 150 q0 18 14 18 q10 0 12-14 q4 24 18 24 t18-22 q6 20 18 20 t16-20 q6 18 18 16 t14-20 q0 22 -14 28 a78 20 0 0 1-130 0z" fill="#fff4ea" opacity=".0" />
      <path d="M72 152 q6 30 22 20 q4 20 22 10 q6 22 24 6 q8 20 24 4 q10 18 24-2 q14 10 18-12 q8 8 0-26z" fill="#fffaf3" />
      <ellipse cx="150" cy="198" rx="104" ry="16" fill="none" stroke="#fffaf3" strokeWidth="9" strokeOpacity=".9" strokeDasharray="1 0" clipPath="inset(50% 0 0 0)" />
      {[88, 118, 150, 182, 212].map((x, i) => <g key={x}><circle cx={x} cy={170 + (i % 2) * 10} r="9" fill="#d6304f" /><path d={`M${x - 5} ${166 + (i % 2) * 10} l5 -6 l5 6`} fill="#4b9a4f" /></g>)}
      <ellipse cx="150" cy="150" rx="78" ry="20" fill="#f3a6bf" opacity=".55" />
      {cols.map((c, i) => { const x = 112 + i * 19, y = 100 + Math.abs(i - 2) * 6; return (
        <g key={i}><rect x={x} y={y} width="7" height={140 - y} rx="2" fill={c} /><rect x={x} y={y + 8} width="7" height="3" fill="#fff" opacity=".6" /><rect x={x} y={y + 20} width="7" height="3" fill="#fff" opacity=".6" />
          {lit && <g className="flame" style={{ animationDelay: `${i * 0.2}s` }}><ellipse cx={x + 3.5} cy={y - 10} rx="11" ry="15" fill="#ffd36b" opacity=".3" /><path d={`M${x + 3.5} ${y - 20} q7 9 0 16 q-7 -7 0 -16z`} fill="#ffb347" /><path d={`M${x + 3.5} ${y - 14} q3 4 0 8 q-3 -4 0 -8z`} fill="#fff6c8" /></g>}
        </g>) })}
    </svg>
  )
}
