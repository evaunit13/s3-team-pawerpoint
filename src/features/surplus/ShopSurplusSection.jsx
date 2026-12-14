// Feature: Surplus food share · owner 2427845
// Surplus section shown inside any vendor page (/vendor/:id) using the shop from the route.

import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth.js'
import { Loading, ErrorMessage } from '../../components/Status.jsx'
import { useSurplus } from './useSurplus.js'
import {
  claimSurplusItem,
  deleteSurplusItem,
  setSurplusStatus,
} from './surplusService.js'
import SurplusForm from './SurplusForm.jsx'
import SurplusList from './SurplusList.jsx'

function ShopSurplusSection({ vendor }) {
  const { user, profile } = useAuth()
  const { items, loading, error } = useSurplus(vendor.id)
  const [busyId, setBusyId] = useState(null)
  const [actionError, setActionError] = useState('')
  const [actionNote, setActionNote] = useState('')

  const isShopOwner = Boolean(
    user &&
      (vendor.ownerUid === user.uid ||
        (profile?.role === 'vendor' && profile?.vendorId === vendor.id) ||
        profile?.role === 'admin'),
  )

  async function handleClaim(item) {
    if (!user) return
    setActionError('')
    setActionNote('')
    setBusyId(item.id)
    try {
      await claimSurplusItem(item, user.uid)
      setActionNote(`Claimed 1 portion of ${item.itemName}. Collect before ${item.pickupBefore || 'closing'}.`)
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
    <section className="surplus-section">
      <h3 className="section-title">Surplus Food Share</h3>
      <p className="muted">
        Leftover food from {vendor.name} before closing — free for asnaf or heavily discounted.
      </p>

      {isShopOwner && (
        <SurplusForm
          shopId={vendor.id}
          shopName={vendor.name}
          vendorUid={user.uid}
        />
      )}

      {actionError && <p className="field-error" role="alert">{actionError}</p>}
      {actionNote && <p className="surplus-notice">{actionNote}</p>}

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : (
        <SurplusList
          items={items}
          user={user}
          canManage={() => isShopOwner}
          busyId={busyId}
          onClaim={handleClaim}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDelete}
        />
      )}
    </section>
  )
}

export default ShopSurplusSection
