"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Show, SignIn, useAuth } from "@clerk/nextjs";
import { Sparkles, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function SignInPage() {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useAuth();
  const [redirectUrl, setRedirectUrl] = useState("/Dashboard");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const redir = params.get("redirect_url");
      if (redir) {
        setRedirectUrl(redir);
      }
    }
  }, []);

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.replace(redirectUrl);
    }
  }, [isLoaded, isSignedIn, router, redirectUrl]);

  return (
    <>
      <Show when="signed-out">
        <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 bg-background dark:bg-[#030303]">
          {/* Header Brand */}
          <div className="text-center mb-6 max-w-sm">
            <Link href="/" className="inline-flex items-center gap-2 mb-3">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300/80">
                Coding Junction
              </span>
            </Link>
            <h1 className="font-display text-3xl font-bold text-foreground dark:text-white tracking-tight">
              Welcome to{" "}
              <span className="font-editorial italic font-normal bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-foreground to-rose-500 dark:from-indigo-300 dark:via-white dark:to-rose-300">
                Portal
              </span>
            </h1>
            <p className="text-xs text-muted-foreground dark:text-white/60 mt-1.5">
              Sign in to access your student dashboard, event passes, and certificates.
            </p>
          </div>

          {/* Unified Clerk Sign-In */}
          <div className="w-full flex justify-center">
            <SignIn
              routing="hash"
              fallbackRedirectUrl={redirectUrl}
              forceRedirectUrl={redirectUrl}
            />
          </div>

          {/* Seamless Sync Notice */}
          <div className="mt-5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Mobile app profiles &amp; event certificates sync automatically</span>
          </div>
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
