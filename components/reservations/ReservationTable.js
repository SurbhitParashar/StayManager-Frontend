'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/components/AuthProvider';
import { useRouter } from 'next/navigation';
import { deleteReservation, listReservations } from '@/services/reservations';
import { exportReservationsToExcel } from './exportReservations';
import ReservationFilters, { cleanReservationFilters, emptyReservationFilters } from './ReservationFilters';

const sourceLabels = {
  vrbo: 'VRBO',
  airbnb: 'Airbnb',
  direct: 'Direct',
  'google vacations': 'Google',
  'returning guest': 'Returning',
  'social media': 'Social',
  facebook: 'Facebook',
  other: 'Other',
};

export default function ReservationTable() {
  const router = useRouter();
  const { can } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [filters, setFilters] = useState(emptyReservationFilters);
  const [loading, setLoading] = useState(true);

  const fetchReservations = (nextFilters = filters) => {
    setLoading(true);
    listReservations({ ...cleanReservationFilters(nextFilters), limit: 100 })
      .then((res) => setReservations(res.data))
      .catch(() => alert('Failed to load reservations'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    let mounted = true;

    listReservations({ limit: 100 })
      .then((res) => {
        if (mounted) setReservations(res.data);
      })
      .catch(() => {
        if (mounted) alert('Failed to load reservations');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const setFilter = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const applyFilters = () => fetchReservations(filters);

  const clearFilters = () => {
    setFilters(emptyReservationFilters);
    fetchReservations(emptyReservationFilters);
  };

  const remove = async (id) => {
    if (!confirm('Delete this reservation?')) return;
    await deleteReservation(id);
    setReservations((prev) => prev.filter((reservation) => reservation.id !== id));
  };

  return (
    <div className="surface">
      <div className="surface-header">
        <div>
          <h2 style={styles.title}>Reservation History</h2>
          <p style={styles.subtitle}>{reservations.length} result{reservations.length === 1 ? '' : 's'}</p>
        </div>
        <div className="surface-header-actions">
          <button className="button button-secondary" onClick={() => exportReservationsToExcel(reservations)}>Export Excel</button>
          {can('data.write') && <button className="button button-primary" onClick={() => router.push('/dashboard')}>+ New reservation</button>}
        </div>
      </div>

      <ReservationFilters
        filters={filters}
        onFilterChange={setFilter}
        onApply={applyFilters}
        onClear={clearFilters}
      />

      <div style={{ overflowX: 'auto' }}>
        <table className="data-table" style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Guest</th>
              <th style={styles.th}>Property</th>
              <th style={styles.th}>Source</th>
              <th style={styles.th}>Dates</th>
              <th style={styles.th}>Amount</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Notes</th>
              <th style={{ ...styles.th, textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td style={styles.empty} colSpan="8">Loading reservations...</td></tr>
            ) : reservations.length === 0 ? (
              <tr><td style={styles.empty} colSpan="8">No reservations found.</td></tr>
            ) : reservations.map((reservation) => (
              <tr key={reservation.id}>
                <td style={styles.td}>{reservation.first_name} {reservation.last_name}</td>
                <td style={styles.td}>{reservation.property_name}</td>
                <td style={styles.td}>{sourceLabels[reservation.source] || reservation.source}</td>
                <td style={styles.td}>{reservation.arrival_date} to {reservation.departure_date}</td>
                <td style={styles.td}>${Number(reservation.total_guest_payment || 0).toLocaleString()}</td>
                <td style={styles.td}><span className={`status-badge status-${reservation.status}`}>{reservation.status}</span></td>
                <td style={styles.td}><span style={styles.notes}>{reservation.notes || 'No notes'}</span></td>
                <td style={{ ...styles.td, textAlign: 'center' }}>
                  {can('data.write') && <button style={styles.smallBtn} onClick={() => router.push(`/dashboard?reservationId=${reservation.id}`)}>Edit</button>}
                  <button style={styles.smallBtn} onClick={() => router.push(`/reservations/${reservation.id}`)}>View</button>
                  {can('data.delete') && <button style={{ ...styles.smallBtn, ...styles.dangerBtn }} onClick={() => remove(reservation.id)}>Delete</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: '#fff',
    border: '1px solid #E4E2DC',
    borderRadius: '14px',
    overflow: 'hidden',
    marginTop: '20px',
  },
  header: {
    padding: '18px 22px',
    borderBottom: '1px solid #E4E2DC',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
  },
  title: { margin: 0, fontSize: '18px', color: '#1A1A1A' },
  subtitle: { margin: '4px 0 0', fontSize: '13px', color: '#9E9C97' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: {
    padding: '12px 16px',
    textAlign: 'left',
    fontSize: '11px',
    color: '#9E9C97',
    textTransform: 'uppercase',
    background: '#FAFAF8',
    borderBottom: '1px solid #E4E2DC',
  },
  td: { padding: '13px 16px', borderBottom: '1px solid #F0EEE8', fontSize: '13px', color: '#1A1A1A' },
  empty: { padding: '40px', textAlign: 'center', color: '#9E9C97' },
  notes: { display: 'block', maxWidth: '240px', overflowWrap: 'anywhere', color: '#6B6860' },
  primaryBtn: { border: 'none', background: '#1A1A1A', color: '#fff', borderRadius: '8px', padding: '10px 14px', cursor: 'pointer' },
  secondaryBtn: { border: '1px solid #E4E2DC', background: '#fff', color: '#6B6860', borderRadius: '8px', padding: '9px 12px', cursor: 'pointer' },
  smallBtn: { margin: '0 3px', border: '1px solid #C8D9F8', background: '#EEF4FF', color: '#111827', borderRadius: '7px', padding: '7px 9px', cursor: 'pointer', fontWeight: 600 },
  dangerBtn: { borderColor: '#F4C0BC', background: '#FFF0F0', color: '#C5221F' },
};
