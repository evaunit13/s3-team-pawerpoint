import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore'
import { db } from '../firebase.js'

// Every subscribe function returns an unsubscribe function for useEffect cleanup.
export function subscribeToVendors(onData, onError) {
  return onSnapshot(
    collection(db, 'vendors'),
    (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  )
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  )
}

// Menus are a subcollection: vendors/{vendorId}/menu/{itemId}
export function subscribeToMenu(vendorId, onData, onError) {
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, vendorId, ...d.data() }))),
    onError,
  )
}

export function addMenuItem(vendorId, item) {
  return addDoc(collection(db, 'vendors', vendorId, 'menu'), {
    ...item,
    price: Number(item.price),
    available: true,
  })
}

export function toggleMenuItemAvailability(vendorId, itemId, available) {
  return updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), { available })
}

export function deleteMenuItem(vendorId, itemId) {
  return deleteDoc(doc(db, 'vendors', vendorId, 'menu', itemId))
}

export function applyAsVendor(user, form) {
  return setDoc(doc(db, 'vendorApplications', user.uid), {
    applicantUid: user.uid,
    applicantEmail: user.email,
    shopName: form.shopName,
    location: form.location,
    openHours: form.openHours,
    status: 'pending',
    createdAt: serverTimestamp(),
  })
}

export function subscribeToApplications(onData, onError) {
  return onSnapshot(
    collection(db, 'vendorApplications'),
    (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  )
}

export async function approveApplication(app) {
  const vendorId = app.applicantUid
  const batch = writeBatch(db)
  batch.set(doc(db, 'vendors', vendorId), {
    name: app.shopName,
    location: app.location,
    openHours: app.openHours,
    isOpen: true,
    ownerUid: app.applicantUid,
  })
  batch.update(doc(db, 'users', app.applicantUid), {
    role: 'vendor',
    vendorId,
  })
  batch.update(doc(db, 'vendorApplications', app.id), {
    status: 'approved',
  })
  await batch.commit()
}

export function rejectApplication(appId) {
  return updateDoc(doc(db, 'vendorApplications', appId), { status: 'rejected' })
}

// One-off: copy public/api/vendors.json into Firestore. A batch writes all or nothing.
export async function seedDemoData(vendors) {
  const batch = writeBatch(db)
  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, 'vendors', id), vendor)
    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, 'vendors', id, 'menu', itemId), item)
    }
  }
  await batch.commit()
}
