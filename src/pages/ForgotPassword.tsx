import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { ChevronRight, LogIn } from 'lucide-react';
import { SocialPilotLogo } from '@/components/SocialPilotLogo';

export default function ForgotPassword() {
  const [_, setLocation] = useLocation();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setLocation('/reset-password');
    }, 2000);
  };

  return (
    <div className="min-h-screen w-full flex bg-background">
      {/* Left panel — gray placeholder */}
      <div className="hidden lg:flex w-5/12 p-5">
        <div className="relative w-full h-full bg-gray-400 rounded-[2rem] overflow-hidden">
          <button
            onClick={() => setLocation('/')}
            className="absolute top-6 right-6 flex items-center gap-1 px-5 py-2 rounded-full border border-white/70 text-white text-sm font-medium hover:bg-white/10 transition-colors"
          >
            Back <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="w-full lg:w-7/12 flex flex-col items-center justify-center px-8 sm:px-16 py-12 bg-white min-h-screen">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-10">
          <SocialPilotLogo size={38} />
          <span className="font-bold text-2xl tracking-tight text-foreground">SocialPilot</span>
        </div>

        <div className="w-full max-w-[420px]">
          <div className="mb-8 text-center">
            <h1 className="text-[28px] font-bold tracking-tight mb-2">Forgot Password ?</h1>
            <p className="text-muted-foreground text-sm">No worries, we'll send you reset instructions</p>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="fp-email" className="text-sm font-semibold text-foreground">Email</label>
                <input
                  id="fp-email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full h-12 px-4 bg-gray-100 border-0 rounded-xl text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-base transition-colors shadow-sm"
              >
                Reset password
              </button>
            </form>
          ) : (
            <div className="bg-green-50 text-green-700 p-4 rounded-xl border border-green-200 text-center">
              <p className="font-medium">Check your email!</p>
              <p className="text-sm mt-1">We've sent reset instructions. Redirecting...</p>
            </div>
          )}

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Back to login{' '}
            <Link href="/login" className="text-primary font-semibold hover:underline inline-flex items-center gap-1">
              <LogIn className="w-4 h-4" /> Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
