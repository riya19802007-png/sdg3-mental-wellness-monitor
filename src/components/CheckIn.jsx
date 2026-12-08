import { useState } from 'react'
import Ring from './Ring.jsx'
import { ANSWERS, LEVELS, MOODS, NOTE_LANGUAGES, QUESTIONS, assess } from '../analysis.js'

export default function CheckIn({ onSave, onOpenSupport, onOpenTrends, latest }) {
  const [mood, setMood] = useState(null)
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(null))
  const [text, setText] = useState('')
  const [noteLanguage, setNoteLanguage] = useState('auto')
  const [result, setResult] = useState(null)

  const ready = mood !== null && answers.every((a) => a !== null)
  const completedSteps = (mood !== null ? 1 : 0) + answers.filter((answer) => answer !== null).length
  const progress = (completedSteps / (QUESTIONS.length + 1)) * 100

  const setAnswer = (i, value) => setAnswers((prev) => prev.map((a, idx) => (idx === i ? value : a)))

  const submit = (e) => {
    e.preventDefault()
    if (!ready) return
    const r = assess({ mood, answers, text, language: noteLanguage })
    setResult(r)
    onSave({
      date: new Date().toISOString(),
      mood,
      answers,
      note: text,
      noteLanguage,
      score: r.score,
      level: r.level,
    })
  }

  const reset = () => {
    setMood(null)
    setAnswers(Array(QUESTIONS.length).fill(null))
    setText('')
    setNoteLanguage('auto')
    setResult(null)
  }

  if (result) {
    const info = LEVELS[result.level]
    return (
      <section className="result" aria-live="polite">
        <div className="result-score">
          <Ring score={result.score} level={result.level} />
          <span className={`level-chip ${result.level}`}>{result.level === 'well' ? 'Balanced' : result.level === 'watch' ? 'Needs attention' : 'Reach out'}</span>
        </div>
        <div className="result-copy">
          <p className="eyebrow">YOUR CHECK-IN RESULT</p>
          <h2>{info.title}</h2>
          <p className="result-summary">{info.text}</p>
          {result.nlp.language && (
            <p className="language-result">
              Note language: {NOTE_LANGUAGES.find((item) => item.code === result.nlp.language)?.label || result.nlp.language}
              {' · '}keyword-based estimate, not a clinical assessment.
            </p>
          )}
          {result.nlp.hasSignal && (
            <div className="signal-box">
              <span>Language signals</span>
              <p>{[...new Set([...result.nlp.positive, ...result.nlp.negative])].join(', ')}</p>
            </div>
          )}
          <h3><span>03</span> Try this today</h3>
          <ul className="action-tips">
            {info.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="actions">
            {result.level === 'support' && (
              <button className="btn primary" onClick={onOpenSupport}>Open support contacts</button>
            )}
            <button className="btn" onClick={onOpenTrends}>View insights &amp; share report</button>
            <button className="btn" onClick={reset}>Start a new check-in</button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <form onSubmit={submit} className="form">
      <div className="checkin-heading">
        <div>
          <p className="eyebrow">DAILY SELF-CHECK</p>
          <h2>How are you feeling today?</h2>
        </div>
        {latest && (
          <div className="last-score">
            <span>Last score</span>
            <strong>{latest.score}</strong>
          </div>
        )}
      </div>
      <div className="progress-block">
        <div
          className="progress-track"
          role="progressbar"
          aria-label="Check-in progress"
          aria-valuemin={0}
          aria-valuemax={QUESTIONS.length + 1}
          aria-valuenow={completedSteps}
        >
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>

      <fieldset className="mood-field">
        <legend>How is your mood right now?</legend>
        <div className="mood-row">
          {MOODS.map((label, i) => (
            <label key={label} className={mood === i + 1 ? 'mood-choice selected' : 'mood-choice'}>
              <input type="radio" name="mood" checked={mood === i + 1} onChange={() => setMood(i + 1)} />
              <span className="mood-emoji" aria-hidden="true">{['😞', '🙁', '😐', '🙂', '😊'][i]}</span>
              <span className="mood-label">{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Over the last two weeks, how often have you had these?</legend>
        {QUESTIONS.map((q, i) => (
          <div className="q" key={q}>
            <span className="question-number">{String(i + 1).padStart(2, '0')}</span>
            <p>{q}</p>
            <div className="ans-row">
              {ANSWERS.map((label, v) => (
                <label key={label} className={answers[i] === v ? 'chip small on' : 'chip small'}>
                  <input type="radio" name={`q${i}`} checked={answers[i] === v} onChange={() => setAnswer(i, v)} />
                  {label}
                </label>
              ))}
            </div>
          </div>
        ))}
      </fieldset>

      <fieldset>
        <legend>Anything on your mind? (optional)</legend>
        <label className="language-select-label" htmlFor="note-language">Note language</label>
        <select
          id="note-language"
          className="language-select"
          value={noteLanguage}
          onChange={(e) => setNoteLanguage(e.target.value)}
        >
          {NOTE_LANGUAGES.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
        </select>
        <textarea
          rows="4"
          value={text}
          onChange={(e) => setText(e.target.value)}
          lang={noteLanguage === 'auto' ? undefined : noteLanguage}
          placeholder="Write in any language. Your note stays in this browser."
        />
        <p className="hint">Notes are stored as written. Sentiment keywords are checked on-device for the listed languages; other languages are kept in your report but are not analyzed.</p>
      </fieldset>

      <button className="btn primary submit-checkin" type="submit" disabled={!ready}>
        <span>Analyse my wellness</span>
        <span className="submit-arrow" aria-hidden="true">→</span>
      </button>
      {!ready && <p className="hint">Choose a mood and answer all five questions to continue.</p>}
    </form>
  )
}
