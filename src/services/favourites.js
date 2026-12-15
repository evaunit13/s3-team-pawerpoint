import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore'
import { db } from '../firebase.js'

export function buildFavouriteDocId(entry) {
  const vendorPart = String(
    entry?.vendorId ?? entry?.vendorName ?? entry?.shopName ?? 'vendor'
  ).trim()
  const itemPart = String(
    entry?.itemId ??
      entry?.menuItemId ??
      entry?.orderId ??
      entry?.id ??
      entry?.name ??
      ''
  ).trim()
  return `${vendorPart}__${itemPart}`.replace(/[\/#?[\]]/g, '_')
}

export function subscribeToFavourites(uid, onData, onError) {
  if (!uid) return () => {}
  return onSnapshot(
    collection(db, 'users', uid, 'favourites'),
    (snapshot) => {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      onData(items)
    },
    onError
  )
}

export async function setFavouriteItem(uid, entry) {
  if (!uid) return
  const docId = entry?.favId || buildFavouriteDocId(entry)
  if (!docId || docId.endsWith('__')) return

  const ref = doc(db, 'users', uid, 'favourites', docId)
  await setDoc(
    ref,
    {
      itemId: entry.itemId ?? entry.id ?? docId,
      orderId: entry.orderId ?? null,
      vendorId: entry.vendorId ?? '',
      vendorName: entry.vendorName ?? entry.shopName ?? 'CampusEats Vendor',
      name: entry.name ?? entry.itemName ?? 'Order Item',
      price: typeof entry.price === 'number' ? entry.price : null,
      qty: typeof entry.qty === 'number' ? entry.qty : 1,
      notes: entry.notes ?? '',
      sourceType: entry.sourceType ?? 'order',
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  )
}

export async function removeFavouriteItem(uid, entryOrDocId) {
  if (!uid) return
  const docId =
    typeof entryOrDocId === 'string'
      ? entryOrDocId
      : entryOrDocId?.favId || entryOrDocId?.id || buildFavouriteDocId(entryOrDocId)
  if (!docId) return
  await deleteDoc(doc(db, 'users', uid, 'favourites', docId))
}

export async function clearFavouritesCollection(uid) {
  if (!uid) return
  const snap = await getDocs(collection(db, 'users', uid, 'favourites'))
  if (snap.empty) return
  const batch = writeBatch(db)
  snap.docs.forEach((d) => batch.delete(d.ref))
  await batch.commit()
}