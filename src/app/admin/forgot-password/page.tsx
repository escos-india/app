import { AdminForgotPasswordForm } from '@/components/auth/admin-forgot-password-form';
import Link from 'next/link';

export default function AdminForgotPasswordPage() {
  return (
    <>
        <div className="text-center mb-8">
            <h1 className="text-2xl font-bold font-headline text-foreground">Forgot Admin Password</h1>
            <p className="text-muted-foreground mt-2">Enter your username or email to receive an OTP.</p>
        </div>
        <AdminForgotPasswordForm />
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Remember your password?{' '}
          <Link href="/admin/login" className="font-semibold text-primary hover:underline">
            Login here
          </Link>
        </p>
    </>
  );
}
