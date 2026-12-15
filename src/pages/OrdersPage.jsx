import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { subscribeToMyOrders } from '../services/orders.js'
import OrderActions from '../components/OrderActions.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { FavouriteButton, useFavourites } from '../favourites'

function OrdersPage() {
  const { user } = useAuth()
  const { toggleFavourite, isFavourite } = useFavourites(user?.uid)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) return
    const unsubscribe = subscribeToMyOrders(
      user.uid,
      (data) => {
        setOrders(data)
        setError(null)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )
    return unsubscribe
  }, [user])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  if (orders.length === 0) {
    return (
      <div className="card">
        <h2>Your Orders</h2>
        <p className="muted">No orders placed yet.</p>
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

  return (
    <section>
      <h2>Your Orders</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
        {orders.map((order) => (
          <div key={order.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <h3>
                {order.vendorName} — Order #{order.id.slice(-6)}
              </h3>
              <span className="tag">{order.status}</span>
            </div>
            <p>
              Pickup at <strong>{order.pickupTime}</strong> ({order.mahallah}) for{' '}
              <strong>{order.studentName}</strong>
            </p>
            <ul className="cart-list" style={{ margin: '0.75rem 0' }}>
              {order.items.map((line) => {
                const favPayload = {
                  id: line.itemId,
                  itemId: line.itemId,
                  orderId: order.id,
                  vendorId: order.vendorId,
                  vendorName: order.vendorName,
                  name: line.name,
                  price: line.price,
                  qty: line.qty,
                  sourceType: 'order',
                }

                return (
                  <li
                    key={line.itemId}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.35rem 0',
                      borderBottom: '1px solid #eee',
                    }}
                  >
                    <span>
                      {line.name} × {line.qty}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span>RM {(line.price * line.qty).toFixed(2)}</span>
                      <FavouriteButton
                        item={favPayload}
                        isFavourite={isFavourite(favPayload)}
                        onToggle={toggleFavourite}
                      />
                    </div>
                  </li>
                )
              })}
            </ul>
            <p className="cart-total" style={{ marginTop: '0.5rem' }}>
              Total: RM {order.total.toFixed(2)}
            </p>
            {order.status === 'Received' && <OrderActions order={order} />}
          </div>
        ))}
      </div>
    </section>
  )
}

export default OrdersPage