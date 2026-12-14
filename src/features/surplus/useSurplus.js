// Feature: Surplus food share · owner 2427845
// Custom hook that listens to surplus listings in real time and unsubscribes on cleanup.

import { useEffect, useState } from 'react'
import { subscribeToSurplus } from './surplusService.js'

export function useSurplus(shopId = null) {
  const [state, setState] = useState({
    items: [],
    error: null,
    loadedKey: undefined,
  })

  const key = shopId ?? 'all'

  useEffect(() => {
    const unsubscribe = subscribeToSurplus(
      shopId,
      (data) => {
        setState({ items: data, error: null, loadedKey: key })
      },
      (err) => {
        setState({ items: [], error: err.message, loadedKey: key })
      },
    )

    return unsubscribe
  }, [shopId, key])

  return {
    items: state.loadedKey === key ? state.items : [],
    loading: state.loadedKey !== key,
    error: state.loadedKey === key ? state.error : null,
  }
}
