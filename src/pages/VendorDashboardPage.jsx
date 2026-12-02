import { useEffect, useState } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import {
  addMenuItem,
  deleteMenuItem,
  subscribeToMenu,
  toggleMenuItemAvailability,
} from '../services/vendors.js'
import { subscribeToVendorOrders, updateOrderStatus } from '../services/orders.js'
import { Loading, ErrorMessage } from '../components/Status.jsx'

const STATUSES = ['Received', 'Preparing', 'Ready', 'Collected']

function VendorDashboardPage() {
  const { profile } = useAuth()
  const vendorId = profile?.vendorId

  const [menu, setMenu] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('Mains')

  useEffect(() => {
    if (profile?.role !== 'vendor' || !vendorId) return
    const unsubMenu = subscribeToMenu(
      vendorId,
      (items) => {
        setMenu(items)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )
    const unsubOrders = subscribeToVendorOrders(
      vendorId,
      (data) => setOrders(data),
      (err) => setError(err.message),
    )
    return () => {
      unsubMenu()
      unsubOrders()
    }
  }, [profile, vendorId])

  if (profile?.role !== 'vendor') {
    return (
      <section className="card">
        <h2>Vendor Dashboard</h2>
        <p className="field-error">Access denied. Vendor role required.</p>
      </section>
    )
  }

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  async function handleAdd(e) {
    e.preventDefault()
    if (!name.trim() || !price) return
    await addMenuItem(vendorId, { name: name.trim(), price: Number(price), category })
    setName('')
    setPrice('')
  }

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <h2>Vendor Dashboard</h2>

      <form className="card form" onSubmit={handleAdd}>
        <h3>Add Menu Item</h3>
        <label htmlFor="item-name">Item Name</label>
        <input
          id="item-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <label htmlFor="item-price">Price (RM)</label>
        <input
          id="item-price"
          type="number"
          step="0.10"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <label htmlFor="item-category">Category</label>
        <select
          id="item-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Mains">Mains</option>
          <option value="Drinks">Drinks</option>
          <option value="Sides">Sides</option>
          <option value="Desserts">Desserts</option>
        </select>
        <button type="submit" className="btn">
          Add item
        </button>
      </form>

      <div className="card">
        <h3>Menu Items ({menu.length})</h3>
        {menu.length === 0 ? (
          <p className="muted">No menu items yet.</p>
        ) : (
          <ul className="cart-list">
            {menu.map((item) => (
              <li
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid #eee',
                }}
              >
                <span>
                  {item.name} ({item.category}) — RM {Number(item.price).toFixed(2)}
                </span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    type="button"
                    className="btn btn-small"
                    onClick={() =>
                      toggleMenuItemAvailability(vendorId, item.id, !item.available)
                    }
                  >
                    {item.available === false ? 'Mark Available' : 'Mark Sold Out'}
                  </button>
                  <button
                    type="button"
                    className="link danger"
                    onClick={() => deleteMenuItem(vendorId, item.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="card">
        <h3>Incoming Orders ({orders.length})</h3>
        {orders.length === 0 ? (
          <p className="muted">No orders yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {orders.map((order) => (
              <div key={order.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong>
                    Order #{order.id.slice(-6)} · {order.studentName} ({order.mahallah})
                  </strong>
                  <span className="tag">{order.status}</span>
                </div>
                <p className="muted">Pickup: {order.pickupTime}</p>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className="btn btn-small"
                      disabled={order.status === s}
                      onClick={() => updateOrderStatus(order.id, s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default VendorDashboardPage
