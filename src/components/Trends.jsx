import { useState } from 'react'
import { LEVELS } from '../analysis.js'
import { createCounsellorReport } from '../report.js'

const fmt = (iso) =>
  new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })

export default function Trends({ entries, onClear }) {
  const [reportMessage, setReportMessage] = useState('')

  if (entries.length === 0) {
    return (
      <section className="empty-state">
        <div className="empty-state-icon" aria-hidden="true">↗</div>
        <p className="eyebrow">YOUR INSIGHTS</p>
        <h2>Your patterns start with one check-in</h2>
        <p>Complete a daily check-in to unlock your score history, direction and personal trends.</p>
        <div className="empty-preview" aria-hidden="true">
          <span /><span /><span /><span /><span /><span /><span />
        </div>
      </section>
    )
  }

  const recent = entries.slice(-14)
  const W = 640
  const H = 220
  const pad = 28
  const x = (i) => (recent.length === 1 ? W / 2 : pad + (i * (W - pad * 2)) / (recent.length - 1))
  const y = (s) => H - pad - (s / 100) * (H - pad * 2)
  const points = recent.map((e, i) => `${x(i)},${y(e.score)}`).join(' ')

  const avg = Math.round(recent.reduce((a, e) => a + e.score, 0) / recent.length)
  const latest = recent[recent.length - 1].score
  let trend = 'Not enough data yet'
  if (recent.length >= 4) {
    const half = Math.floor(recent.length / 2)
    const mean = (arr) => arr.reduce((a, e) => a + e.score, 0) / arr.length
    const diff = mean(recent.slice(half)) - mean(recent.slice(0, half))
    trend = diff > 4 ? 'Improving' : diff < -4 ? 'Declining' : 'Steady'
  }

  const downloadReport = (report) => {
    const blob = new Blob([report], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'mindful-counsellor-report.txt'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const shareReport = async () => {
    const report = createCounsellorReport(entries)
    const file = new File([report], 'mindful-counsellor-report.txt', { type: 'text/plain' })
    if (navigator.share && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: 'Mindful wellness check-in summary',
          text: 'Wellness check-in summary for discussion with a counsellor.',
        })
        setReportMessage('Report shared.')
      } catch (error) {
        if (error.name !== 'AbortError') {
          downloadReport(report)
          setReportMessage('Sharing was unavailable; the report was downloaded instead.')
        }
      }
      return
    }

    downloadReport(report)
    setReportMessage('Report downloaded. Review it before sharing; it includes your notes verbatim.')
  }

  return (
    <section>
      <div className="insights-heading">
        <div>
          <p className="eyebrow">PATTERNS OVER TIME</p>
          <h2>Your wellness insights</h2>
        </div>
        <span className="range-pill">Last {recent.length} check-ins</span>
      </div>
      <div className="report-actions">
        <button className="btn primary" type="button" onClick={shareReport}>
          Share counsellor report
        </button>
        <p>Your report includes saved answers and personal notes verbatim. Check it before sharing.</p>
        {reportMessage && <span role="status">{reportMessage}</span>}
      </div>

      <dl className="stats">
        <div><dt>Latest score</dt><dd>{latest}</dd></div>
        <div><dt>Average</dt><dd>{avg}</dd></div>
        <div><dt>Direction</dt><dd>{trend}</dd></div>
      </dl>

      <div className="chart-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Line chart of wellness scores over time" className="chart">
          {[0, 50, 100].map((g) => (
            <g key={g}>
              <line x1={pad} x2={W - pad} y1={y(g)} y2={y(g)} className="grid" />
              <text x={4} y={y(g) + 4} className="axis">{g}</text>
            </g>
          ))}
          <line x1={pad} x2={W - pad} y1={y(70)} y2={y(70)} className="goal" />
          {recent.length > 1 && <polyline points={points} className="line" />}
          {recent.map((e, i) => (
            <circle key={e.date} cx={x(i)} cy={y(e.score)} r="4.5" className={`dot dot-${e.level}`} />
          ))}
          <text x={x(0)} y={H - 6} className="axis" textAnchor="start">{fmt(recent[0].date)}</text>
          <text x={x(recent.length - 1)} y={H - 6} className="axis" textAnchor="end">
            {fmt(recent[recent.length - 1].date)}
          </text>
        </svg>
        <p className="hint">The dashed line at 70 marks the "doing well" range.</p>
      </div>

      <table className="log">
        <thead>
          <tr><th>Date</th><th>Score</th><th>Summary</th></tr>
        </thead>
        <tbody>
          {[...recent].reverse().map((e) => (
            <tr key={e.date}>
              <td>{new Date(e.date).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</td>
              <td>{e.score}</td>
              <td>{LEVELS[e.level].title}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        className="btn"
        onClick={() => window.confirm('Delete all saved check-ins from this browser?') && onClear()}
      >
        Delete all my data
      </button>
    </section>
  )
}
