import { useEffect, useState } from 'react'
import CheckIn from './components/CheckIn.jsx'
import Trends from './components/Trends.jsx'
import Support from './components/Support.jsx'
import Counsellors from './components/Counsellors.jsx'
import { loadCounsellors, loadEntries, saveCounsellors, saveEntries } from './storage.js'

const TABS = [
  ['Checkin', 'Checkin', '01'],
  ['trends', 'Insights', '02'],
  ['support', 'Support', '03'],
  ['counsellors', 'Counsellors', '04'],
]

export default function App() {
  const [tab, setTab] = useState('in')
  const [entries, setEntries] = useState(loadEntries)
  const [counsellors, setCounsellors] = useState(loadCounsellors)

  useEffect(() => saveEntries(entries), [entries])
  useEffect(() => saveCounsellors(counsellors), [counsellors])

  const addEntry = (entry) => setEntries((prev) => [...prev, entry])
  const clearEntries = () => setEntries([])
  const latest = entries.at(-1)
  const today = new Intl.DateTimeFormat('en', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date())

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <div>
            <strong>Mindful</strong>
            <small>WELLNESS MONITOR</small>
          </div>
        </div>
        <div className="topbar-meta">
          <span className="privacy-pill"><i /> Data stays on this device</span>
          <span className="sdg-pill"><b>SDG</b> 3</span>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{today}</p>
          <h1>Your mind matters.<br /><em> in with it.</em></h1>
          <p className="lede">A private two-minute space to understand how you feel, recognise patterns and take thoughtful action.</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orb orb-main"><span>3</span></div>
          <div className="orb orb-coral" />
          <div className="orb orb-yellow" />
          <div className="orb orb-mint" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <span className="hero-star star-one">✦</span>
          <span className="hero-star star-two">✦</span>
        </div>
      </section>

      <nav className="tabs" aria-label="Sections">
        {TABS.map(([id, label, number]) => (
          <button
            key={id}
            className={tab === id ? 'tab active' : 'tab'}
            aria-current={tab === id ? 'page' : undefined}
            onClick={() => setTab(id)}
          >
            <span className="tab-index">{number}</span>
            {label}
          </button>
        ))}
      </nav>

      <div className="content-grid">
        <main className="main-card">
          {tab === 'in' && (
            <CheckIn
              onSave={addEntry}
              onOpenSupport={() => setTab('support')}
              onOpenTrends={() => setTab('trends')}
              latest={latest}
            />
          )}
          {tab === 'trends' && <Trends entries={entries} onClear={clearEntries} />}
          {tab === 'support' && <Support />}
          {tab === 'counsellors' && (
            <Counsellors
              counsellors={counsellors}
              onAdd={(counsellor) => setCounsellors((prev) => [...prev, counsellor])}
              onRemove={(id) => setCounsellors((prev) => prev.filter((item) => item.id !== id))}
            />
          )}
        </main>
      </div>

      <footer className="footer">
        This is a self-awareness tool, not a diagnosis. -ins and saved contacts stay in this browser; Maps searches open externally only when selected.
      </footer>
    </div>
  )
}
