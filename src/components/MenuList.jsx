import { useSearchParams } from 'react-router'
import MenuItemCard from './MenuItemCard.jsx'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

function MenuList({ items }) {
  const { addToCart } = useCart()
  const { user } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const catParam = searchParams.get('cat')

  // Week 5 personal feature (Digit 1): Remember each user's preferred category with useLocalStorage
  const categoryKey = user ? `ce-category-${user.uid}` : null
  const [savedCategory, setSavedCategory] = useLocalStorage(categoryKey, 'All')

  if (items.length === 0) {
    return <p className="muted">No items on this menu yet.</p>
  }

  // Derive unique categories from items
  const categories = ['All', ...new Set(items.map((item) => item.category))]

  // Active category: URL param takes precedence if present; otherwise preferred category for logged in user, or 'All'
  const activeCategory =
    catParam && categories.includes(catParam)
      ? catParam
      : user && categories.includes(savedCategory)
        ? savedCategory
        : 'All'

  function handleCategoryClick(cat) {
    if (user) {
      setSavedCategory(cat)
    }
    if (cat === 'All') {
      searchParams.delete('cat')
      setSearchParams(searchParams)
    } else {
      setSearchParams({ cat })
    }
  }

  // Filter visible items
  const visibleItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory)

  return (
    <div>
      <div className="category-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => handleCategoryClick(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      {visibleItems.length === 0 ? (
        <p className="muted">No items in this category.</p>
      ) : (
        <div className="grid">
          {visibleItems.map((item) => (
            <MenuItemCard key={item.id} item={item} onAdd={addToCart} />
          ))}
        </div>
      )}
    </div>
  )
}

export default MenuList
