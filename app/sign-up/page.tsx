"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Show, SignUp, useAuth } from '@clerk/nextjs';

export default function SignUpPage() {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useAuth();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.replace('/Dashboard');
    }
  }, [isLoaded, isSignedIn, router]);

  return (
    <>
      <Show when="signed-out">
        <div className="flex items-center justify-center min-h-screen">
          <SignUp routing="hash" fallbackRedirectUrl="/Dashboard" forceRedirectUrl="/Dashboard" />
        </div>
      </Show>
      <Show when="signed-in">
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-muted-foreground animate-pulse text-sm">Redirecting to Dashboard...</p>
        </div>
      </Show>
    </>
  );
}
