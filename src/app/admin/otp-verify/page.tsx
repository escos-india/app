import { AdminOtpForm } from '@/components/auth/admin-otp-form';
import Link from 'next/link';

export default function AdminOtpVerifyPage() {
  return (
    <>
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold font-headline text-foreground">
          Verify OTP
        </h1>
        <p className="text-muted-foreground mt-2">
          Enter the 6-digit code sent to your registered mobile number.
        </p>
      </div>
      <AdminOtpForm />
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Didn&apos;t receive a code?{' '}
        <Link
          href="/admin/forgot-password"
          className="font-semibold text-primary hover:underline"
        >
          Resend
        </Link>
      </p>
    </>
  );
}
