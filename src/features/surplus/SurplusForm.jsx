// Feature: Surplus food share · owner 2427845
// Vendor form to post leftover food portions for a specific shop.

import { useState } from 'react'
import { addSurplusItem } from './surplusService.js'

function SurplusForm({ shopId, shopName, vendorUid }) {
  const [itemName, setItemName] = useState('')
  const [quantity, setQuantity] = useState('3')
  const [price, setPrice] = useState('0')
  const [pickupBefore, setPickupBefore] = useState('9:30 pm')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setNotice('')

    if (!itemName.trim()) {
      setError('Enter the food item name.')
      return
    }
    if (Number(quantity) < 1) {
      setError('Quantity must be at least 1.')
      return
    }
    if (Number(price) < 0) {
      setError('Price cannot be negative.')
      return
    }

    setBusy(true)
    try {
      await addSurplusItem({
        shopId,
        shopName,
        itemName,
        quantity,
        price,
        pickupBefore,
        note,
        vendorUid,
      })
      setItemName('')
      setQuantity('3')
      setPrice('0')
      setNote('')
      setNotice('Surplus item posted.')
    } catch (err) {
      setError(err.message || 'Could not post surplus item.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="card form surplus-form" onSubmit={handleSubmit}>
      <h4>Post leftover food ({shopName})</h4>
      <p className="muted">
        Set price to RM 0.00 to list it free for asnaf and students.
      </p>

      <label htmlFor="surplus-item-name">Food item</label>
      <input
        id="surplus-item-name"
        placeholder="e.g. Nasi Lemak Ayam (Closing batch)"
        value={itemName}
        onChange={(e) => setItemName(e.target.value)}
        required
      />

      <div className="surplus-form-row">
        <div>
          <label htmlFor="surplus-qty">Portions</label>
          <input
            id="surplus-qty"
            type="number"
            min="1"
            max="50"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="surplus-price">Price (RM, 0 = Free)</label>
          <input
            id="surplus-price"
            type="number"
            step="0.50"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="surplus-pickup">Pickup before</label>
          <input
            id="surplus-pickup"
            placeholder="9:30 pm"
            value={pickupBefore}
            onChange={(e) => setPickupBefore(e.target.value)}
            required
          />
        </div>
      </div>

      <label htmlFor="surplus-note">Note (optional)</label>
      <input
        id="surplus-note"
        placeholder="e.g. Packed fresh, collect at counter"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      {error && <p className="field-error" role="alert">{error}</p>}
      {notice && <p className="surplus-notice">{notice}</p>}

      <button type="submit" className="btn" disabled={busy}>
        {busy ? 'Posting…' : 'Post surplus item'}
      </button>
    </form>
  )
}

export default SurplusForm
