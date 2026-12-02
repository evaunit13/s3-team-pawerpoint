import { useState } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { applyAsVendor } from '../services/vendors.js'

function ApplyVendorPage() {
  const { user, profile } = useAuth()
  const [shopName, setShopName] = useState('')
  const [location, setLocation] = useState('')
  const [openHours, setOpenHours] = useState('08:00 - 20:00')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  if (profile?.role === 'vendor') {
    return (
      <section className="card">
        <h2>Vendor Application</h2>
        <p>You are already approved as a vendor.</p>
      </section>
    )
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    try {
      await applyAsVendor(user, { shopName, location, openHours })
      setMessage('Application submitted! An admin will review it shortly.')
    } catch (err) {
      setError(`Could not submit application: ${err.message}`)
    }
  }

  return (
    <section className="card form">
      <h2>Apply as a Vendor</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="shopName">Shop Name</label>
        <input
          id="shopName"
          value={shopName}
          onChange={(e) => setShopName(e.target.value)}
          required
        />
        <label htmlFor="location">Location</label>
        <input
          id="location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
        <label htmlFor="openHours">Open Hours</label>
        <input
          id="openHours"
          value={openHours}
          onChange={(e) => setOpenHours(e.target.value)}
          required
        />
        <button type="submit" className="btn">
          Apply
        </button>
      </form>
      {message && <p>{message}</p>}
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </section>
  )
}

export default ApplyVendorPage
