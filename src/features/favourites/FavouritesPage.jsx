import { useMemo, useState } from 'react'
import FavouriteButton from './FavouriteButton.jsx'

export default function FavouritesPage({
  favourites = [],
  onToggleFavourite,
  onClearFavourites,
  onAddToCart,
}) {
  const [selectedVendor, setSelectedVendor] = useState('ALL')

  const vendorOptions = useMemo(() => {
    const names = Array.from(
      new Set(favourites.map((item) => item.vendorName).filter(Boolean))
    )
    return ['ALL', ...names]
  }, [favourites])

  const filteredItems = useMemo(() => {
    if (selectedVendor === 'ALL') return favourites
    return favourites.filter((item) => item.vendorName === selectedVendor)
  }, [favourites, selectedVendor])

  return (
    <main style={{ maxWidth: '960px', margin: '2rem auto', padding: '0 1rem' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '1.25rem',
        }}
      >
        <h2 style={{ margin: 0 }}>Favourites</h2>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {vendorOptions.length > 1 && (
            <select
              aria-label="Filter by vendor"
              value={selectedVendor}
              onChange={(e) => setSelectedVendor(e.target.value)}
              style={{ padding: '6px 10px', borderRadius: '6px' }}
            >
              {vendorOptions.map((vendor) => (
                <option key={vendor} value={vendor}>
                  {vendor === 'ALL' ? 'All Vendors' : vendor}
                </option>
              ))}
            </select>
          )}

          {favourites.length > 0 && (
            <button
              type="button"
              onClick={onClearFavourites}
              style={{ padding: '6px 10px', borderRadius: '6px', cursor: 'pointer' }}
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <p style={{ color: '#4b5563' }}>
          No favourites yet. Click <strong>☆ Favourite</strong> on any order or
          menu item from any vendor to save it here.
        </p>
      ) : (
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {filteredItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem',
                border: '1px solid #e5e7eb',
                borderRadius: '10px',
                backgroundColor: '#ffffff',
                gap: '1rem',
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>{item.name}</div>
                <div style={{ fontSize: '0.875rem', color: '#4b5563' }}>
                  Vendor: {item.vendorName}
                </div>
                {typeof item.price === 'number' && (
                  <div style={{ fontSize: '0.875rem', marginTop: '2px' }}>
                    RM {item.price.toFixed(2)}
                  </div>
                )}
                {item.notes && (
                  <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>
                    Note: {item.notes}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                {typeof onAddToCart === 'function' && (
                  <button
                    type="button"
                    onClick={() => onAddToCart(item)}
                    style={{
                      padding: '6px 10px',
                      borderRadius: '6px',
                      border: '1px solid #d1d5db',
                      backgroundColor: '#f9fafb',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                    }}
                  >
                    + Cart
                  </button>
                )}

                <FavouriteButton
                  item={item}
                  isFavourite={true}
                  onToggle={onToggleFavourite}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}