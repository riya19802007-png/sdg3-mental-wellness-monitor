export default function Support() {
  return (
    <section className="support">
      <div className="support-heading">
        <p className="eyebrow">YOU DO NOT HAVE TO GO THROUGH THIS ALONE</p>
        <h2>Support is available</h2>
      </div>
      <div className="crisis-banner">
        <span className="crisis-icon">!</span>
        <div>
          <strong>In immediate danger?</strong>
          <p>Call your local emergency number now (112 in India) or go to the nearest hospital.</p>
        </div>
      </div>

      <div className="contact-grid">
        <article className="contact-card">
          <span className="contact-number">01</span>
          <div><small>INDIA · 24×7 · FREE</small><h3>Tele-MANAS</h3><strong>14416</strong><span>or 1-800-891-4416</span></div>
        </article>
        <article className="contact-card coral">
          <span className="contact-number">02</span>
          <div><small>INDIA · 24×7 · FREE</small><h3>KIRAN Helpline</h3><strong>1800-599-0019</strong></div>
        </article>
        <article className="contact-card yellow">
          <span className="contact-number">03</span>
          <div><small>OUTSIDE INDIA</small><h3>Global support</h3><strong>findahelpline.com</strong><span>Find the right crisis line for your country</span></div>
        </article>
      </div>

      <div className="support-columns">
        <section className="habit-card">
          <p className="eyebrow">EVERYDAY CARE</p>
          <h3>Small habits that protect wellbeing</h3>
          <ul className="tips">
            <li><span>01</span> Keep a regular sleep and wake time</li>
            <li><span>02</span> Move for 20–30 minutes most days</li>
            <li><span>03</span> Stay in touch with people you trust</li>
            <li><span>04</span> Take breaks from late-night screens</li>
          </ul>
        </section>
        <section className="method-card">
          <p className="eyebrow">ABOUT THE MODEL</p>
          <h3>How this system works</h3>
          <p>Your mood and five screening responses form a 0–100 score. If the note contains recognized keywords, the score also includes a language signal.</p>
          <div className="method-steps">
            <span><b>40 / 60%</b> Mood / screening without note signals</span>
            <span><b>30 / 45 / 25%</b> Mood / screening / note with recognized signals</span>
          </div>
          <p className="method-note">Notes are never translated or sent to a service. Keyword matching is available for English, Hindi, Spanish, French, German, Portuguese, Arabic, Bengali and Tamil. Auto-detection and keyword coverage are limited; all other languages are stored verbatim but not scored. This is not a diagnosis.</p>
        </section>
      </div>

      <div className="sdg-note">
        <div className="sdg-number">3</div>
        <div>
          <p className="eyebrow">UNITED NATIONS · SDG 3</p>
          <h3>Good health and well-being</h3>
          <p>Target 3.4 aims to promote mental health and well-being by 2030 through early awareness and easier access to support.</p>
        </div>
      </div>
    </section>
  )
}
