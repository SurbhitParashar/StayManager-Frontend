'use client';

import ReservationTable from '@/components/reservations/ReservationTable';
import PageHeading from '@/components/ui/PageHeading';

export default function HistoryPage() {
  return (
    <div>
      <PageHeading title="Reservation history" description="Find a stay, check the details, and pick up where you left off." icon="history" />
      <ReservationTable />
    </div>
  );
}
