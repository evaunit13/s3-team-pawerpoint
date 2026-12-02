import { useEffect, useState } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import {
  approveApplication,
  rejectApplication,
  subscribeToApplications,
} from '../services/vendors.js'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function AdminPage() {
  const { profile } = useAuth()
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (profile?.role !== 'admin') return
    const unsub = subscribeToApplications(
      (data) => {
        setApplications(data)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )
    return unsub
  }, [profile])

  if (profile?.role !== 'admin') {
    return (
      <section className="card">
        <h2>Admin</h2>
        <p className="field-error">Access denied. Admin role required.</p>
      </section>
    )
  }

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  return (
    <section>
      <h2>Vendor Applications</h2>
      {applications.length === 0 ? (
        <p className="muted">No applications yet.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          {applications.map((app) => (
            <div key={app.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h3>{app.shopName}</h3>
                <span className="tag">{app.status}</span>
              </div>
              <p className="muted">
                {app.location} · {app.openHours} · {app.applicantEmail}
              </p>
              {app.status === 'pending' && (
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                  <button
                    type="button"
                    className="btn btn-small"
                    onClick={() => approveApplication(app)}
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    className="link danger"
                    onClick={() => rejectApplication(app.id)}
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default AdminPage
