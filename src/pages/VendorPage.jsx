import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import { subscribeToVendor, subscribeToMenu } from '../services/vendors.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

import VendorReviews from '../features/reviews/VendorReviews.jsx'

// Feature: Surplus food share · owner 2427845
import ShopSurplusSection from '../features/surplus/ShopSurplusSection.jsx'


function VendorPage() {
  const { id } = useParams()
  const [vendor, setVendor] = useState(null)
  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const unsubVendor = subscribeToVendor(
      id,
      (data) => {
        setVendor(data)
        setError(null)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )
    const unsubMenu = subscribeToMenu(
      id,
      (items) => setMenu(items),
      (err) => setError(err.message),
    )

    return () => {
      unsubVendor()
      unsubMenu()
    }
  }, [id])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  if (!vendor) {
    return (
      <div className="card">
        <h2>Vendor not found</h2>
        <p className="muted">No vendor matches this address.</p>
        <Link
          to="/"
          className="btn"
          style={{ display: 'inline-block', width: 'auto', marginTop: '1rem', textDecoration: 'none' }}
        >
          Back to vendors
        </Link>
      </div>
    )
  }

  const menuWithVendor = menu.map((item) => ({
    ...item,
    vendorId: vendor.id ?? id,
    vendorName: vendor.name,
  }))

  return (
    <section>
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h2>{vendor.name}</h2>
        <p className="muted">{vendor.location}</p>
        <p className="muted">Open: {vendor.openHours}</p>
        <span className={vendor.isOpen ? 'status open' : 'status closed'}>
          {vendor.isOpen ? 'Open now' : 'Closed'}
        </span>
      </div>
      <h3>Menu</h3>
      <MenuList items={menuWithVendor} />

      <VendorReviews vendorId={id} />

      <ShopSurplusSection vendor={vendor} />

    </section>
  )
}

export default VendorPage