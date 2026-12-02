import { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { placeOrders } from '../services/orders.js'
import CartItem from '../components/CartItem.jsx'
import CheckoutForm from '../components/CheckoutForm.jsx'

function CartPage() {
  const { cart, changeQty, removeFromCart, clearCart, total } = useCart()
  const { user } = useAuth()
  const [error, setError] = useState('')
  const navigate = useNavigate()

  if (cart.length === 0) {
    return (
      <div className="card">
        <p className="muted">Your cart is empty. Pick something from a menu first.</p>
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

  async function handlePlaceOrder(details) {
    setError('')
    try {
      await placeOrders(user, cart, details)
      clearCart()
      navigate('/orders')
    } catch (err) {
      setError(`Could not place order: ${err.message}`)
    }
  }

  return (
    <div className="cart-layout">
      <div className="card">
        <ul className="cart-list">
          {cart.map((line) => (
            <CartItem
              key={line.item.id}
              line={line}
              onChangeQty={changeQty}
              onRemove={removeFromCart}
            />
          ))}
        </ul>
        <p className="cart-total">Total: RM {total.toFixed(2)}</p>
        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <CheckoutForm onPlaceOrder={handlePlaceOrder} />
    </div>
  )
}

export default CartPage
