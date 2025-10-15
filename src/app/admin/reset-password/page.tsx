import { AdminResetPasswordForm } from '@/components/auth/admin-reset-password-form';
import Link from 'next/link';

export default function AdminResetPasswordPage() {
  return (
    <>
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold font-headline text-foreground">
          Reset Your Password
        </h1>
        <p className="text-muted-foreground mt-2">
          Choose a new strong password.
        </p>
      </div>
      <AdminResetPasswordForm />
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Remembered your password?{' '}
        <Link href="/admin/login" className="font-semibold text-primary hover:underline">
          Login
        </Link>
      </p>
    </>
  );
}
