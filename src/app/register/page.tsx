import { RegisterForm } from '@/components/auth/register-form';
import { MotionDiv } from '@/components/utils/motion-div';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center p-4">
       <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold font-headline text-foreground">Create an Account</h1>
            <p className="text-muted-foreground mt-2">Join the premier professional network for the ACE industry.</p>
        </div>
        <RegisterForm />
         <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Login here
          </Link>
        </p>
      </MotionDiv>
    </div>
  );
}
