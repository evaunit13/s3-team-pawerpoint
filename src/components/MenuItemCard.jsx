import { useAuth } from '../hooks/useAuth.js'
import { FavouriteButton, useFavourites } from '../features/favourites'

function MenuItemCard({ item, onAdd }) {
  const { user } = useAuth()
  const { toggleFavourite, isFavourite } = useFavourites(user?.uid)

  const favPayload = {
    id: item.id,
    itemId: item.id,
    vendorId: item.vendorId ?? '',
    vendorName: item.vendorName ?? 'CampusEats Vendor',
    name: item.name,
    price: item.price,
    qty: 1,
    sourceType: 'menu',
  }

  return (
    <article className="card menu-card">
      <div className="thumb" aria-hidden="true">{item.name.charAt(0)}</div>
      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <button
          className="btn"
          disabled={!item.available}
          onClick={() => onAdd(item)}
        >
          {item.available ? 'Add to cart' : 'Sold out'}
        </button>
        <FavouriteButton
          item={favPayload}
          isFavourite={isFavourite(favPayload)}
          onToggle={toggleFavourite}
        />
      </div>
    </article>
  )
}

export default MenuItemCard