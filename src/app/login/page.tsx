import { LoginForm } from '@/components/auth/login-form';
import { MotionDiv } from '@/components/utils/motion-div';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center p-4">
      <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold font-headline text-foreground">Welcome Back</h1>
            <p className="text-muted-foreground mt-2">Sign in to continue to Sthapati.</p>
        </div>
        <LoginForm />
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="font-semibold text-primary hover:underline">
            Register here
          </Link>
        </p>
      </MotionDiv>
    </div>
  );
}
