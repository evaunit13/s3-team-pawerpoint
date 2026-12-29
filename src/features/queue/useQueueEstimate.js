// Feature: Queue & wait time estimator · owner 2414587
// Live queue load and estimated prep wait time per vendor.
import { useEffect, useMemo, useState } from 'react';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db } from '../../firebase';

const ACTIVE_STATUSES = new Set([
  'Received',
  'Pending',
  'Accepted',
  'Preparing',
  'Cooking',
  'In Progress',
]);

const DEFAULT_PREP_MINUTES_PER_ORDER = 4;
const BASE_OVERHEAD_MINUTES = 2;

export function computeQueueMetrics(orders = [], options = {}) {
  const prepPerOrder = options.prepMinutesPerOrder ?? DEFAULT_PREP_MINUTES_PER_ORDER;
  const baseOverhead = options.baseOverheadMinutes ?? BASE_OVERHEAD_MINUTES;

  const activeOrders = orders.filter((order) => {
    const status = typeof order?.status === 'string' ? order.status.trim() : '';
    return ACTIVE_STATUSES.has(status);
  });

  const queueCount = activeOrders.length;
  const estimatedMinutes =
    queueCount === 0
      ? baseOverhead
      : Math.round(baseOverhead + queueCount * prepPerOrder);

  let level = 'Low';
  let label = 'Short wait · Walk right up';

  if (queueCount >= 8 || estimatedMinutes >= 30) {
    level = 'Peak';
    label = 'Heavy rush · Expect longer prep times';
  } else if (queueCount >= 4 || estimatedMinutes >= 15) {
    level = 'Busy';
    label = 'Moderate-to-high queue · Order ahead if possible';
  } else if (queueCount >= 1) {
    level = 'Moderate';
    label = 'Steady orders · Quick turnaround';
  }

  return {
    queueCount,
    estimatedMinutes,
    level,
    label,
    activeOrders,
  };
}

export function useQueueEstimate(vendorId, options = {}) {
  const prepMinutesPerOrder =
    options.prepMinutesPerOrder ?? DEFAULT_PREP_MINUTES_PER_ORDER;
  const baseOverheadMinutes =
    options.baseOverheadMinutes ?? BASE_OVERHEAD_MINUTES;

  const [snapshotState, setSnapshotState] = useState({
    vendorId: null,
    orders: [],
    error: null,
  });

  useEffect(() => {
    if (!vendorId) return undefined;

    const ordersRef = collection(db, 'orders');
    const q = query(ordersRef, where('vendorId', '==', vendorId));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const rows = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setSnapshotState({
          vendorId,
          orders: rows,
          error: null,
        });
      },
      (err) => {
        setSnapshotState({
          vendorId,
          orders: [],
          error:
            err?.code === 'permission-denied'
              ? null
              : err?.message || 'Unable to load queue data',
        });
      }
    );

    return () => unsubscribe();
  }, [vendorId]);

  const isCurrentVendor = Boolean(vendorId) && snapshotState.vendorId === vendorId;
  const activeSnapshotOrders = isCurrentVendor ? snapshotState.orders : [];
  const loading = Boolean(vendorId) && !isCurrentVendor;
  const error = isCurrentVendor ? snapshotState.error : null;

  const metrics = useMemo(
    () =>
      computeQueueMetrics(activeSnapshotOrders, {
        prepMinutesPerOrder,
        baseOverheadMinutes,
      }),
    [activeSnapshotOrders, prepMinutesPerOrder, baseOverheadMinutes]
  );

  return {
    ...metrics,
    loading,
    error,
  };
}