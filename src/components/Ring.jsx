export default function Ring({ score, level }) {
  const r = 54
  const c = 2 * Math.PI * r
  return (
    <svg className={`ring ring-${level}`} viewBox="0 0 140 140" role="img" aria-label={`Wellness score ${score} out of 100`}>
      <circle cx="70" cy="70" r={r} className="ring-track" />
      <circle
        cx="70"
        cy="70"
        r={r}
        className="ring-value"
        strokeDasharray={c}
        strokeDashoffset={c - (score / 100) * c}
        transform="rotate(-90 70 70)"
      />
      <text x="70" y="76" textAnchor="middle" className="ring-score">{score}</text>
      <text x="70" y="96" textAnchor="middle" className="ring-sub">of 100</text>
    </svg>
  )
}
