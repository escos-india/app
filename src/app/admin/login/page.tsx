import { AdminLoginForm } from '@/components/auth/admin-login-form';
import Link from 'next/link';

export default function AdminLoginPage() {
  return (
    <>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold font-headline text-foreground">Admin Access</h1>
        <p className="text-muted-foreground mt-2">Sign in to manage the platform.</p>
      </div>
      <AdminLoginForm />
      <p className="mt-4 text-center text-xs text-muted-foreground">
        For initial setup in a development environment, use username: `admin` and password: `admin`.
      </p>
    </>
  );
}
