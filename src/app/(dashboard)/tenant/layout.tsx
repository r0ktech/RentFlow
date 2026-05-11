"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuthStore } from '@/store/useAuthStore';

export default function TenantLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    } else if (user?.role !== 'TENANT') {
      router.push('/landlord/overview');
    }
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || user?.role !== 'TENANT') {
    return null; 
  }

  return (
    <DashboardLayout>
      {children}
    </DashboardLayout>
  );
}
