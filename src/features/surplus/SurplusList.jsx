// Feature: Surplus food share · owner 2427845
// Displays surplus food cards with claim buttons for students and status controls for owners.

import { Link } from 'react-router'

function SurplusList({
  items,
  user,
  canManage,
  showShopLink = false,
  busyId = null,
  onClaim,
  onToggleStatus,
  onDelete,
}) {
  if (items.length === 0) {
    return (
      <p className="muted">
        No surplus food listed right now. Check back closer to closing time.
      </p>
    )
  }

  return (
    <div className="grid">
      {items.map((item) => {
        const claimedBy = Array.isArray(item.claimedBy) ? item.claimedBy : []
        const alreadyClaimed = Boolean(user && claimedBy.includes(user.uid))
        const isOpen = item.status === 'open' && Number(item.quantityLeft) > 0
        const manageable = Boolean(canManage && canManage(item))
        const isBusy = busyId === item.id

        return (
          <article key={item.id} className="card surplus-card">
            <div className="surplus-card-top">
              <span className={item.price === 0 ? 'tag surplus-free' : 'tag'}>
                {item.price === 0
                  ? 'Free for Asnaf'
                  : `RM ${Number(item.price).toFixed(2)}`}
              </span>
              <span className={isOpen ? 'status open' : 'status closed'}>
                {isOpen
                  ? `${item.quantityLeft} left`
                  : item.status === 'claimed'
                    ? 'All claimed'
                    : 'Closed'}
              </span>
            </div>

            <h3>{item.itemName}</h3>

            {showShopLink && (
              <p className="muted">
                Shop:{' '}
                <Link to={`/vendor/${item.shopId}`} className="surplus-shop-link">
                  {item.shopName || item.shopId}
                </Link>
              </p>
            )}

            {item.pickupBefore && (
              <p className="muted">Pickup before: {item.pickupBefore}</p>
            )}
            {item.note && <p className="muted">{item.note}</p>}

            <div className="surplus-actions">
              {!manageable && (
                user ? (
                  <button
                    type="button"
                    className="btn"
                    disabled={!isOpen || alreadyClaimed || isBusy}
                    onClick={() => onClaim(item)}
                  >
                    {alreadyClaimed
                      ? 'Claimed by you'
                      : isBusy
                        ? 'Claiming…'
                        : isOpen
                          ? 'Claim 1 portion'
                          : 'Unavailable'}
                  </button>
                ) : (
                  <Link
                    to="/login"
                    className="btn"
                    style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}
                  >
                    Log in to claim
                  </Link>
                )
              )}

              {manageable && (
                <>
                  <button
                    type="button"
                    className="btn btn-small"
                    disabled={isBusy || (item.status === 'claimed' && Number(item.quantityLeft) === 0)}
                    onClick={() =>
                      onToggleStatus(item, item.status === 'closed' ? 'open' : 'closed')
                    }
                  >
                    {item.status === 'closed' ? 'Reopen' : 'Mark closed'}
                  </button>
                  <button
                    type="button"
                    className="link danger"
                    disabled={isBusy}
                    onClick={() => onDelete(item)}
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}

export default SurplusList
