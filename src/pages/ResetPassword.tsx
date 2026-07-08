import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Eye, EyeOff, ChevronRight, CheckCircle2 } from 'lucide-react';
import { SocialPilotLogo } from '@/components/SocialPilotLogo';

export default function ResetPassword() {
  const [_, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      setLocation('/login');
    }, 2500);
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
          {!isSuccess ? (
            <>
              <div className="mb-8 text-center">
                <h1 className="text-[28px] font-bold tracking-tight mb-2">Reset your new password</h1>
                <p className="text-muted-foreground text-sm">
                  Join now to Schedule posts, manage campaigns,<br />collaborate with your team, and every social platform.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label htmlFor="rp-new" className="text-sm font-semibold text-foreground">New password</label>
                  <div className="relative">
                    <input
                      id="rp-new"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      className="w-full h-12 pl-4 pr-12 bg-gray-100 border-0 rounded-xl text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                      required
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="rp-confirm" className="text-sm font-semibold text-foreground">Confirm password</label>
                  <div className="relative">
                    <input
                      id="rp-confirm"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      className="w-full h-12 pl-4 pr-12 bg-gray-100 border-0 rounded-xl text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                      required
                    />
                    <button
                      type="button"
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-base transition-colors shadow-sm mt-2"
                >
                  Continue
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Password Reset Successfully</h2>
              <p className="text-muted-foreground mb-8">Your password has been updated. Redirecting to login...</p>
              <Link href="/login" className="text-primary font-medium hover:underline">
                Click here if not redirected
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
