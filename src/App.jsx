import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import { AuthProvider } from './context/AuthProvider.jsx'
import { CartProvider } from './context/CartProvider.jsx'
import { useAuth } from './hooks/useAuth.js'
import { useCart } from './hooks/useCart.js'
import { FavouritesPage, useFavourites } from './features/favourites'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { Loading } from './components/Status.jsx'

const HomePage = lazy(() => import('./pages/HomePage.jsx'))
const VendorPage = lazy(() => import('./pages/VendorPage.jsx'))
const LoginPage = lazy(() => import('./pages/LoginPage.jsx'))
const RegisterPage = lazy(() => import('./pages/RegisterPage.jsx'))
const CartPage = lazy(() => import('./pages/CartPage.jsx'))
const OrdersPage = lazy(() => import('./pages/OrdersPage.jsx'))
const ApplyVendorPage = lazy(() => import('./pages/ApplyVendorPage.jsx'))
const VendorDashboardPage = lazy(() => import('./pages/VendorDashboardPage.jsx'))
const AdminPage = lazy(() => import('./pages/AdminPage.jsx'))
const SeedPage = lazy(() => import('./pages/SeedPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))
// Feature: Surplus food share · owner 2427845
const SurplusPage = lazy(() => import('./features/surplus/SurplusPage.jsx'))
// Feature: Queue & wait time estimator · owner 2414587
const QueuePage = lazy(() => import('./features/queue/QueuePage.jsx'))

function FavouritesRouteView() {
  const { user } = useAuth()
  const cart = useCart()
  const { favourites, toggleFavourite, clearFavourites } = useFavourites(user?.uid)

  const handleAddToCart =
    typeof cart?.addToCart === 'function'
      ? (item) =>
          cart.addToCart({
            id: item.itemId || item.id,
            vendorId: item.vendorId,
            vendorName: item.vendorName,
            name: item.name,
            price: item.price ?? 0,
          })
      : undefined

  return (
    <FavouritesPage
      favourites={favourites}
      onToggleFavourite={toggleFavourite}
      onClearFavourites={clearFavourites}
      onAddToCart={handleAddToCart}
    />
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="vendor/:id" element={<VendorPage />} />
                <Route path="surplus" element={<SurplusPage />} />
                <Route path="queue" element={<QueuePage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />
                {import.meta.env.DEV && <Route path="seed" element={<SeedPage />} />}
                {/* Everything inside ProtectedRoute needs a signed-in user */}
                <Route element={<ProtectedRoute />}>
                  <Route path="cart" element={<CartPage />} />
                  <Route path="orders" element={<OrdersPage />} />
                  <Route path="favourites" element={<FavouritesRouteView />} />
                  <Route path="apply-vendor" element={<ApplyVendorPage />} />
                  <Route path="vendor-dashboard" element={<VendorDashboardPage />} />
                  <Route path="admin" element={<AdminPage />} />
                </Route>
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App