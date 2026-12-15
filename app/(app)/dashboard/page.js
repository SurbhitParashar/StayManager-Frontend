'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import ReservationForm from '@/components/reservations/ReservationForm';
import PageHeading from '@/components/ui/PageHeading';
import Icon from '@/components/ui/Icon';

export const dynamic = 'force-dynamic';

export default function Dashboard() {
  return (
    <div>
      <PageHeading title="Reservations" description="Every detail in one place. Make your next guest feel at home.">
        <Link href="/history" className="button button-secondary"><Icon name="history" size={16} /> View history</Link>
      </PageHeading>
      <Suspense fallback={<div className="loading-panel" role="status">Loading reservation...</div>}>
        <ReservationForm />
      </Suspense>
    </div>
  );
}
