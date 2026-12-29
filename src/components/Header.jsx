import { NavLink, useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'

function Header() {
  const { count } = useCart()
  const { user, profile, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <header className="header">
      <h1 className="logo">CampusEats</h1>
      <nav className="nav">
        <NavLink to="/" end className="link">
          Vendors
        </NavLink>
        <NavLink to="/surplus" className="link">
          Surplus
        </NavLink>
        <NavLink to="/queue" className="link">
          Queue
        </NavLink>
        <NavLink to="/orders" className="link">
          Orders
        </NavLink>
        <NavLink to="/favourites" className="link">
          Favourites
        </NavLink>
        <NavLink to="/cart" className="link cart">
          Cart <span className="badge">{count}</span>
        </NavLink>
        {user && profile?.role === 'student' && (
          <NavLink to="/apply-vendor" className="link">
            Sell
          </NavLink>
        )}
        {user && profile?.role === 'vendor' && (
          <NavLink to="/vendor-dashboard" className="link">
            Dashboard
          </NavLink>
        )}
        {user && profile?.role === 'admin' && (
          <NavLink to="/admin" className="link">
            Admin
          </NavLink>
        )}
        {user ? (
          <>
            <span className="user-name">Hi, {user.displayName || user.email}</span>
            <button type="button" className="link" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <NavLink to="/login" className="link">
            Log in
          </NavLink>
        )}
      </nav>
    </header>
  )
}

export default Header