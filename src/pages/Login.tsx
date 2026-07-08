import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Eye, EyeOff, ChevronRight, LogIn } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';
import { SocialPilotLogo } from '@/components/SocialPilotLogo';

export default function Login() {
  const [_, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('auth', 'true');
    setLocation('/dashboard');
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
            <h1 className="text-[28px] font-bold tracking-tight mb-2">Welcome Back</h1>
            <p className="text-muted-foreground text-sm">Enter your email and password to access your account</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-foreground" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 px-4 bg-gray-100 border-0 rounded-xl text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-foreground" htmlFor="password">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-12 pl-4 pr-12 bg-gray-100 border-0 rounded-xl text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary/20 accent-primary" />
                Remember me
              </label>
              <Link href="/forgot-password" className="text-sm text-primary font-medium hover:underline">
                Forgot Password ?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full h-13 py-3.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-base transition-colors shadow-sm mt-2"
            >
              Login
            </button>

            <button
              type="button"
              className="w-full h-13 py-3.5 bg-gray-100 border border-gray-200 hover:bg-gray-200 text-foreground rounded-xl font-medium text-sm transition-colors flex items-center justify-center gap-3"
            >
              <FcGoogle className="w-5 h-5" /> Sign In with Google
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Don't have an account ?{' '}
            <Link href="/register" className="text-primary font-semibold hover:underline inline-flex items-center gap-1">
              <LogIn className="w-4 h-4" /> Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
