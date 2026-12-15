export default function FavouriteButton({ item, isFavourite, onToggle }) {
  const active = Boolean(isFavourite)

  return (
    <button
      type="button"
      onClick={() => onToggle(item)}
      aria-pressed={active}
      style={{
        padding: '6px 10px',
        borderRadius: '6px',
        border: '1px solid #0f766e',
        backgroundColor: active ? '#0f766e' : '#ffffff',
        color: active ? '#ffffff' : '#0f766e',
        cursor: 'pointer',
        fontSize: '0.875rem',
        fontWeight: 500,
      }}
    >
      {active ? '★ Favourited' : '☆ Favourite'}
    </button>
  )
}