// Feature: Queue & wait time estimator · owner 2414587
// Live queue load and estimated prep wait time per vendor.
import { useState } from 'react';
import { computeQueueMetrics, useQueueEstimate } from './useQueueEstimate';

const LEVEL_BADGE_STYLES = {
  Low: {
    backgroundColor: '#e6f4ea',
    color: '#137333',
    border: '1px solid #ceead6',
  },
  Moderate: {
    backgroundColor: '#e8f0fe',
    color: '#1967d2',
    border: '1px solid #d2e3fc',
  },
  Busy: {
    backgroundColor: '#fef7e0',
    color: '#b06000',
    border: '1px solid #feefc3',
  },
  Peak: {
    backgroundColor: '#fce8e6',
    color: '#c5221f',
    border: '1px solid #fad2ce',
  },
};

export default function QueueEstimator({
  vendorId,
  vendorName = 'Campus Vendor',
  prepMinutesPerOrder = 4,
  allowSimulation = true,
}) {
  const [simulatedExtraOrders, setSimulatedExtraOrders] = useState(0);

  const live = useQueueEstimate(vendorId, { prepMinutesPerOrder });

  const simulatedOrders = Array.from({ length: simulatedExtraOrders }, (_, idx) => ({
    id: `sim-${idx}`,
    status: 'Preparing',
  }));

  const effective =
    simulatedExtraOrders > 0
      ? computeQueueMetrics([...live.activeOrders, ...simulatedOrders], {
          prepMinutesPerOrder,
        })
      : live;

  const badgeStyle = LEVEL_BADGE_STYLES[effective.level] || LEVEL_BADGE_STYLES.Low;

  return (
    <section
      aria-label={`Queue estimator for ${vendorName}`}
      style={{
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '16px',
        backgroundColor: '#ffffff',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06)',
        maxWidth: '520px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '10px',
        }}
      >
        <div>
          <h3 style={{ margin: 0, fontSize: '1.05rem' }}>{vendorName} — Live Queue</h3>
          <p style={{ margin: '2px 0 0', fontSize: '0.875rem', color: '#475569' }}>
            {effective.label}
          </p>
        </div>

        <span
          style={{
            ...badgeStyle,
            padding: '4px 10px',
            borderRadius: '999px',
            fontSize: '0.8rem',
            fontWeight: 600,
            whiteSpace: 'nowrap',
          }}
        >
          {effective.level}
        </span>
      </div>

      {live.loading ? (
        <p style={{ margin: '12px 0', color: '#64748b' }}>Checking active orders...</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '12px',
            marginTop: '12px',
          }}
        >
          <div
            style={{
              backgroundColor: '#f8fafc',
              borderRadius: '8px',
              padding: '12px',
              border: '1px solid #e2e8f0',
            }}
          >
            <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Active Orders in Queue</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: '2px' }}>
              {effective.queueCount}
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#f8fafc',
              borderRadius: '8px',
              padding: '12px',
              border: '1px solid #e2e8f0',
            }}
          >
            <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Estimated Wait</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: '2px' }}>
              ~{effective.estimatedMinutes} min
            </div>
          </div>
        </div>
      )}

      {live.error && (
        <p style={{ marginTop: '10px', fontSize: '0.85rem', color: '#c5221f' }}>
          {live.error}
        </p>
      )}

      {allowSimulation && (
        <div
          style={{
            marginTop: '14px',
            paddingTop: '12px',
            borderTop: '1px solid #f1f5f9',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span style={{ fontSize: '0.8rem', color: '#64748b', marginRight: '4px' }}>
            Test rush load:
          </span>
          <button
            type="button"
            onClick={() => setSimulatedExtraOrders((n) => n + 1)}
            style={{
              padding: '6px 10px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
              background: '#fff',
              cursor: 'pointer',
              fontSize: '0.8rem',
            }}
          >
            +1 Order
          </button>
          <button
            type="button"
            onClick={() => setSimulatedExtraOrders((n) => n + 4)}
            style={{
              padding: '6px 10px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
              background: '#fff',
              cursor: 'pointer',
              fontSize: '0.8rem',
            }}
          >
            +4 Orders
          </button>
          {simulatedExtraOrders > 0 && (
            <button
              type="button"
              onClick={() => setSimulatedExtraOrders(0)}
              style={{
                padding: '6px 10px',
                borderRadius: '6px',
                border: '1px solid #fecaca',
                background: '#fef2f2',
                color: '#b91c1c',
                cursor: 'pointer',
                fontSize: '0.8rem',
              }}
            >
              Reset (+{simulatedExtraOrders})
            </button>
          )}
        </div>
      )}
    </section>
  );
}