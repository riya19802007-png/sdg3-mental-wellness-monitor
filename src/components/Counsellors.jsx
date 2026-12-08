import { useState } from 'react'

export default function Counsellors({ counsellors, onAdd, onRemove }) {
  const [place, setPlace] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')

  const searchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `counsellor near ${place.trim() || 'me'}`,
  )}`

  const addCounsellor = (event) => {
    event.preventDefault()
    if (!phone.trim() && !email.trim()) {
      setError('Add at least one contact method: phone or email.')
      return
    }

    onAdd({
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name: name.trim(),
      role: role.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
    })
    setName('')
    setRole('')
    setPhone('')
    setEmail('')
    setAddress('')
    setError('')
  }

  return (
    <section className="counsellors">
      <header className="counsellor-heading">
        <div>
          <p className="eyebrow">04 · LOCAL PROFESSIONALS</p>
          <h2>Find a counsellor near you</h2>
          <p>Search local listings, verify credentials and save trusted contacts here for quick access.</p>
        </div>
        <span className="counsellor-icon" aria-hidden="true">✚</span>
      </header>

      <div className="directory-search">
        <label htmlFor="counsellor-place">City or area</label>
        <div className="directory-search-row">
          <input
            id="counsellor-place"
            value={place}
            onChange={(event) => setPlace(event.target.value)}
            placeholder="Enter a city or area"
          />
          <a className="btn primary" href={searchUrl} target="_blank" rel="noreferrer">
            Search nearby listings ↗
          </a>
        </div>
        <p>Opens Google Maps in a new tab. Your location is not requested by this app; only the area you type is included in the search.</p>
      </div>

      <div className="saved-counsellors">
        <div className="saved-heading">
          <div>
            <p className="eyebrow">YOUR SAVED CONTACTS</p>
            <h3>Trusted counsellors</h3>
          </div>
          <span>{counsellors.length} saved</span>
        </div>
        {counsellors.length === 0 ? (
          <div className="counsellor-empty">
            <span aria-hidden="true">＋</span>
            <p>No counsellors saved yet. Search local listings, then add a provider’s public contact details below.</p>
          </div>
        ) : (
          <div className="counsellor-list">
            {counsellors.map((counsellor) => (
              <article className="counsellor-card" key={counsellor.id}>
                <div className="counsellor-card-main">
                  <h4>{counsellor.name}</h4>
                  {counsellor.role && <p>{counsellor.role}</p>}
                  {counsellor.address && <p>{counsellor.address}</p>}
                  <div className="counsellor-links">
                    {counsellor.phone && <a href={`tel:${counsellor.phone}`}>{counsellor.phone}</a>}
                    {counsellor.email && <a href={`mailto:${counsellor.email}`}>{counsellor.email}</a>}
                  </div>
                </div>
                <button className="btn remove-contact" onClick={() => onRemove(counsellor.id)}>
                  Remove
                </button>
              </article>
            ))}
          </div>
        )}
      </div>

      <form className="counsellor-form" onSubmit={addCounsellor}>
        <p className="eyebrow">ADD A CONTACT</p>
        <h3>Save a counsellor</h3>
        <div className="counsellor-fields">
          <label>
            Name *
            <input value={name} onChange={(event) => setName(event.target.value)} required />
          </label>
          <label>
            Role or clinic
            <input value={role} onChange={(event) => setRole(event.target.value)} />
          </label>
          <label>
            Phone
            <input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} />
          </label>
          <label>
            Email
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <label className="field-wide">
            Address or locality
            <input value={address} onChange={(event) => setAddress(event.target.value)} />
          </label>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="counsellor-submit">
          <p>At least one contact method is required. Saved contacts stay in this browser.</p>
          <button className="btn primary" type="submit">Save contact</button>
        </div>
      </form>

      <p className="directory-note">Directory results can be incomplete or out of date. Confirm qualifications, availability and contact details directly with the provider.</p>
    </section>
  )
}
