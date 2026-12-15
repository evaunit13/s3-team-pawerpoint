import { useEffect, useState } from 'react'
import {
  buildFavouriteDocId,
  clearFavouritesCollection,
  removeFavouriteItem,
  setFavouriteItem,
  subscribeToFavourites,
} from '../../services/favourites.js'

const STORAGE_KEY_PREFIX = 'ce-favourites-'

function readLocal(uid) {
  const key = `${STORAGE_KEY_PREFIX}${uid || 'guest'}`
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeLocal(uid, items) {
  const key = `${STORAGE_KEY_PREFIX}${uid || 'guest'}`
  try {
    localStorage.setItem(key, JSON.stringify(items))
  } catch {
    // Ignore storage quota errors
  }
}

export function useFavourites(uid = 'guest') {
  const [favourites, setFavourites] = useState(() => readLocal(uid))

  useEffect(() => {
    setFavourites(readLocal(uid))
    if (!uid || uid === 'guest') return undefined

    const unsubscribe = subscribeToFavourites(
      uid,
      (cloudItems) => {
        setFavourites(cloudItems)
        writeLocal(uid, cloudItems)
      },
      () => {}
    )

    return () => unsubscribe()
  }, [uid])

  const toggleFavourite = async (entry) => {
    const docId = entry?.favId || buildFavouriteDocId(entry)
    if (!docId || docId.endsWith('__')) return

    const exists = favourites.some(
      (item) => item.id === docId || item.favId === docId
    )

    const next = exists
      ? favourites.filter((item) => item.id !== docId && item.favId !== docId)
      : [
          {
            id: docId,
            favId: docId,
            itemId: entry.itemId ?? entry.id ?? docId,
            orderId: entry.orderId ?? null,
            vendorId: entry.vendorId ?? '',
            vendorName: entry.vendorName ?? entry.shopName ?? 'CampusEats Vendor',
            name: entry.name ?? entry.itemName ?? 'Order Item',
            price: typeof entry.price === 'number' ? entry.price : null,
            qty: typeof entry.qty === 'number' ? entry.qty : 1,
            notes: entry.notes ?? '',
            sourceType: entry.sourceType ?? 'order',
          },
          ...favourites,
        ]

    setFavourites(next)
    writeLocal(uid, next)

    if (uid && uid !== 'guest') {
      try {
        if (exists) {
          await removeFavouriteItem(uid, docId)
        } else {
          await setFavouriteItem(uid, { ...entry, favId: docId })
        }
      } catch {
        // Offline / rule fallback keeps local state
      }
    }
  }

  const isFavourite = (entryOrKey) => {
    const targetId =
      typeof entryOrKey === 'string' ? entryOrKey : buildFavouriteDocId(entryOrKey)
    return favourites.some(
      (item) => item.id === targetId || item.favId === targetId
    )
  }

  const clearFavourites = async () => {
    setFavourites([])
    writeLocal(uid, [])
    if (uid && uid !== 'guest') {
      try {
        await clearFavouritesCollection(uid)
      } catch {
        // Ignore offline errors
      }
    }
  }

  return {
    favourites,
    toggleFavourite,
    isFavourite,
    clearFavourites,
  }
}