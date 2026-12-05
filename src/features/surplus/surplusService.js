// Feature: Surplus food share · owner 2427845
// Firestore CRUD helpers for posting, listing, claiming, and closing surplus food.

import {
  addDoc,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '../../firebase.js'

function sortNewestFirst(items) {
  return [...items].sort((a, b) => {
    const timeA = a.createdAt?.toMillis?.() ?? 0
    const timeB = b.createdAt?.toMillis?.() ?? 0
    return timeB - timeA
  })
}

export function subscribeToSurplus(shopId, onData, onError) {
  const baseRef = collection(db, 'surplus')
  const q = shopId ? query(baseRef, where('shopId', '==', shopId)) : baseRef

  return onSnapshot(
    q,
    (snapshot) => {
      const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      onData(sortNewestFirst(list))
    },
    onError,
  )
}

export function addSurplusItem({
  shopId,
  shopName,
  itemName,
  quantity,
  price,
  pickupBefore,
  note,
  vendorUid,
}) {
  const numericQty = Number(quantity)
  const numericPrice = Number(price)

  return addDoc(collection(db, 'surplus'), {
    shopId,
    shopName,
    itemName: itemName.trim(),
    quantityTotal: numericQty,
    quantityLeft: numericQty,
    price: numericPrice,
    freeForAsnaf: numericPrice === 0,
    pickupBefore: pickupBefore.trim(),
    note: note.trim(),
    status: 'open',
    claimedBy: [],
    createdBy: vendorUid,
    createdAt: serverTimestamp(),
  })
}

export function claimSurplusItem(item, userUid) {
  const nextQty = Math.max(0, Number(item.quantityLeft) - 1)
  return updateDoc(doc(db, 'surplus', item.id), {
    quantityLeft: nextQty,
    status: nextQty === 0 ? 'claimed' : 'open',
    claimedBy: arrayUnion(userUid),
  })
}

export function setSurplusStatus(itemId, status) {
  return updateDoc(doc(db, 'surplus', itemId), { status })
}

export function deleteSurplusItem(itemId) {
  return deleteDoc(doc(db, 'surplus', itemId))
}
