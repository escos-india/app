'use client';

import { usePathname } from 'next/navigation';
import { AdminDashboardLayout } from '@/components/admin/admin-dashboard-layout';
import { MotionDiv } from '@/components/utils/motion-div';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // List of authentication-related pages that use a simpler layout
  const isAuthPage =
    pathname === '/admin/login' ||
    pathname === '/admin/forgot-password' ||
    pathname === '/admin/otp-verify' ||
    pathname === '/admin/reset-password';

  // If it's an auth page, render a centered layout
  if (isAuthPage) {
    return (
      <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center p-4">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full max-w-md"
        >
          {children}
        </MotionDiv>
      </div>
    );
  }

  // For all other admin pages, use the full dashboard layout
  return <AdminDashboardLayout>{children}</AdminDashboardLayout>;
}
