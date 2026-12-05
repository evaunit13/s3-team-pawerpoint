// Feature: Surplus food share · owner 2427845
// Campus-wide surplus food page (/surplus) showing live deals from every shop.

import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth.js'
import { useVendors } from '../../hooks/useVendors.js'
import { Loading, ErrorMessage } from '../../components/Status.jsx'
import { useSurplus } from './useSurplus.js'
import {
  claimSurplusItem,
  deleteSurplusItem,
  setSurplusStatus,
} from './surplusService.js'
import SurplusForm from './SurplusForm.jsx'
import SurplusList from './SurplusList.jsx'

const FILTERS = ['All', 'Free for Asnaf', 'Discounted', 'My claims']

function SurplusPage() {
  const { user, profile } = useAuth()
  const { vendors } = useVendors()
  const { items, loading, error } = useSurplus()
  const [filter, setFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [busyId, setBusyId] = useState(null)
  const [actionError, setActionError] = useState('')
  const [actionNote, setActionNote] = useState('')

  const myShop = user
    ? vendors.find(
        (v) =>
          v.ownerUid === user.uid ||
          (profile?.role === 'vendor' && profile?.vendorId === v.id),
      )
    : null

  function canManageItem(item) {
    if (!user) return false
    if (profile?.role === 'admin') return true
    return Boolean(myShop && item.shopId === myShop.id)
  }

  const visibleItems = items.filter((item) => {
    if (filter === 'Free for Asnaf') return item.price === 0 && item.status === 'open'
    if (filter === 'Discounted') return item.price > 0 && item.status === 'open'
    if (filter === 'My claims') {
      return Boolean(user && Array.isArray(item.claimedBy) && item.claimedBy.includes(user.uid))
    }
    return true
  })

  async function handleClaim(item) {
    if (!user) return
    setActionError('')
    setActionNote('')
    setBusyId(item.id)
    try {
      await claimSurplusItem(item, user.uid)
      setActionNote(`Claimed 1 portion of ${item.itemName} from ${item.shopName}.`)
    } catch (err) {
      setActionError(err.message || 'Could not claim this item.')
    } finally {
      setBusyId(null)
    }
  }

  async function handleToggleStatus(item, nextStatus) {
    setActionError('')
    setActionNote('')
    setBusyId(item.id)
    try {
      await setSurplusStatus(item.id, nextStatus)
    } catch (err) {
      setActionError(err.message || 'Could not update status.')
    } finally {
      setBusyId(null)
    }
  }

  async function handleDelete(item) {
    setActionError('')
    setActionNote('')
    setBusyId(item.id)
    try {
      await deleteSurplusItem(item.id)
    } catch (err) {
      setActionError(err.message || 'Could not delete listing.')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <section>
      <div className="surplus-header">
        <div>
          <h2>Surplus Food Share</h2>
          <p className="muted">
            Save good food before closing. Free for asnaf or affordable portions across IIUM cafes.
          </p>
        </div>
        {myShop && (
          <button
            type="button"
            className="btn btn-small"
            style={{ width: 'auto' }}
            onClick={() => setShowForm((prev) => !prev)}
          >
            {showForm ? 'Hide post form' : `Post for ${myShop.name}`}
          </button>
        )}
      </div>

      {myShop && showForm && (
        <SurplusForm
          shopId={myShop.id}
          shopName={myShop.name}
          vendorUid={user.uid}
        />
      )}

      <div className="category-bar">
        {FILTERS.map((tab) => {
          if (tab === 'My claims' && !user) return null
          return (
            <button
              key={tab}
              type="button"
              className={`category-btn ${filter === tab ? 'active' : ''}`}
              onClick={() => setFilter(tab)}
            >
              {tab}
            </button>
          )
        })}
      </div>

      {actionError && <p className="field-error" role="alert">{actionError}</p>}
      {actionNote && <p className="surplus-notice">{actionNote}</p>}

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : (
        <SurplusList
          items={visibleItems}
          user={user}
          canManage={canManageItem}
          showShopLink
          busyId={busyId}
          onClaim={handleClaim}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDelete}
        />
      )}
    </section>
  )
}

export default SurplusPage
