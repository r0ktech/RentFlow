"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuthStore } from '@/store/useAuthStore';

export default function LandlordLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    } else if (user?.role !== 'LANDLORD') {
      router.push('/tenant/overview');
    }
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || user?.role !== 'LANDLORD') {
    return null; // or a loading spinner
  }

  return (
    <DashboardLayout>
      {children}
    </DashboardLayout>
  );
}
