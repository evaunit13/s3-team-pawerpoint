// Feature: Queue & wait time estimator · owner 2414587
// Live queue load and estimated prep wait time per vendor.
import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';
import QueueEstimator from './QueueEstimator';

const FALLBACK_VENDORS = [
  { id: '2414587-faiqs-kitchen', name: "Faiq's Kitchen" },
  { id: '2428591-kafe-mahallah-iman', name: 'Kafe Mahallah IMAN' },
  { id: '2427845-richiamo-coffee', name: 'Richiamo Coffee IIUM' },
  { id: '2425961-kafe-joe', name: 'Kafe Joe the Star' },
  { id: '2424487-ipans-shop', name: "Ipan's Shop" },
];

export default function QueuePage() {
  const [vendors, setVendors] = useState(FALLBACK_VENDORS);
  const [selectedVendorId, setSelectedVendorId] = useState(FALLBACK_VENDORS[0].id);
  const [prepMinutes, setPrepMinutes] = useState(4);

  useEffect(() => {
    let active = true;

    async function loadVendors() {
      try {
        const snap = await getDocs(collection(db, 'vendors'));
        if (!active) return;

        if (!snap.empty) {
          const list = snap.docs.map((d) => ({
            id: d.id,
            name: d.data()?.name || d.data()?.shopName || d.id,
          }));
          setVendors(list);
          setSelectedVendorId((prev) =>
            list.some((item) => item.id === prev) ? prev : list[0].id
          );
          return;
        }
      } catch {
        // Ignore Firestore error and try static JSON fallback
      }

      try {
        const res = await fetch('/api/vendors.json');
        if (!res.ok || !active) return;
        const data = await res.json();
        const rawList = Array.isArray(data) ? data : data?.vendors || [];
        if (rawList.length > 0 && active) {
          const mapped = rawList.map((v, idx) => ({
            id: String(v.id ?? v.slug ?? `vendor-${idx}`),
            name: String(v.name ?? v.shopName ?? v.title ?? `Vendor ${idx + 1}`),
          }));
          setVendors(mapped);
          setSelectedVendorId((prev) =>
            mapped.some((item) => item.id === prev) ? prev : mapped[0].id
          );
        }
      } catch {
        // Keep FALLBACK_VENDORS
      }
    }

    loadVendors();
    return () => {
      active = false;
    };
  }, []);

  const currentVendor =
    vendors.find((v) => v.id === selectedVendorId) || {
      id: selectedVendorId,
      name: selectedVendorId,
    };

  return (
    <main style={{ maxWidth: '760px', margin: '0 auto', padding: '24px 16px' }}>
      <h1 style={{ marginTop: 0 }}>Campus Queue & Wait Time Estimator</h1>
      <p style={{ color: '#475569' }}>
        Select a campus stall or vendor to check active order load and estimated waiting time.
      </p>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '20px',
          alignItems: 'flex-end',
        }}
      >
        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: '1 1 240px' }}>
          <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Vendor / Stall</span>
          <select
            value={selectedVendorId}
            onChange={(e) => setSelectedVendorId(e.target.value)}
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              backgroundColor: '#fff',
              fontSize: '0.95rem',
            }}
          >
            {vendors.map((vendor) => (
              <option key={vendor.id} value={vendor.id}>
                {vendor.name}
              </option>
            ))}
          </select>
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '180px' }}>
          <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Prep / Order (min)</span>
          <input
            type="number"
            min={1}
            max={20}
            value={prepMinutes}
            onChange={(e) => {
              const next = Number(e.target.value);
              setPrepMinutes(Number.isFinite(next) && next >= 1 ? next : 1);
            }}
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              fontSize: '0.95rem',
            }}
          />
        </label>
      </div>

      <QueueEstimator
        vendorId={currentVendor.id}
        vendorName={currentVendor.name}
        prepMinutesPerOrder={prepMinutes}
        allowSimulation={true}
      />
    </main>
  );
}