import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { cn } from '../lib/utils';

interface AuthScreenProps {
  onLogin: (role: 'tenant' | 'landlord') => void;
}

export default function AuthScreen({ onLogin }: AuthScreenProps) {
  const [role, setRole] = useState<'tenant' | 'landlord'>('tenant');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex min-h-screen w-full font-sans">
      {/* Left side - Illustration */}
      <section className="relative hidden w-3/5 flex-col items-center justify-center bg-soft-sky p-12 lg:flex overflow-hidden">
        <div className="absolute top-12 left-12">
          <h1 className="text-3xl font-black text-primary">RentalPro</h1>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="z-10 max-w-xl text-center"
        >
          <h2 className="mb-6 text-5xl font-black text-on-background">Welcome to RentalPro</h2>
          <p className="mb-12 text-lg text-on-surface-variant">
            Experience the future of property management with our seamless, 
            fintech-inspired suite designed for modern landlords and tenants.
          </p>
          
          <div className="relative aspect-video rounded-3xl bg-white p-4 shadow-soft">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6199f7d009?auto=format&fit=crop&q=80" 
              alt="Modern Home"
              className="size-full rounded-2xl object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        {/* Decorative Blobs */}
        <div className="absolute -bottom-24 -left-24 size-96 rounded-full bg-primary-container/20 blur-3xl"></div>
        <div className="absolute -top-24 -right-24 size-96 rounded-full bg-tertiary-container/20 blur-3xl"></div>
      </section>

      {/* Right side - Form */}
      <section className="flex w-full flex-col items-center justify-center bg-white p-8 lg:w-2/5">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-10">
            <h2 className="text-3xl font-black text-on-background">Sign In</h2>
            <p className="text-on-surface-variant">Access your management dashboard</p>
          </div>

          {/* Role Switcher */}
          <div className="relative mb-8 flex gap-1 rounded-full bg-surface-container p-1">
            <motion.div 
              layoutId="role-bg"
              className={cn(
                "absolute h-[calc(100%-8px)] w-[calc(50%-4px)] rounded-full bg-primary-container",
                role === 'landlord' ? "right-1" : "left-1"
              )}
            />
            <button 
              onClick={() => setRole('tenant')}
              className={cn(
                "relative z-10 flex-1 py-3 text-sm font-bold transition-colors",
                role === 'tenant' ? "text-on-primary-container" : "text-on-surface-variant"
              )}
            >
              Tenant
            </button>
            <button 
              onClick={() => setRole('landlord')}
              className={cn(
                "relative z-10 flex-1 py-3 text-sm font-bold transition-colors",
                role === 'landlord' ? "text-on-primary-container" : "text-on-surface-variant"
              )}
            >
              Landlord
            </button>
          </div>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(role); }}>
            <div className="space-y-2">
              <label className="text-sm font-bold text-on-background">Email Address</label>
              <input 
                type="email" 
                placeholder="hello@example.com" 
                className="w-full rounded-2xl border border-outline-variant bg-surface-container-lowest p-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                defaultValue={role === 'tenant' ? 'alex.johnson@example.com' : 'alex.thompson@example.com'}
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-on-background">Password</label>
                <button type="button" className="text-xs font-bold text-primary hover:underline">Forgot?</button>
              </div>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  className="w-full rounded-2xl border border-outline-variant bg-surface-container-lowest p-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-mono"
                  defaultValue="password123"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="rounded border-outline-variant text-primary focus:ring-primary" />
              <label htmlFor="remember" className="text-sm text-on-surface-variant select-none">Remember me for 30 days</label>
            </div>

            <button 
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-container py-4 font-black text-on-primary-container lift-hover"
            >
              Sign In to RentalPro
              <ArrowRight size={20} />
            </button>
          </form>

          <footer className="mt-12 space-y-6 text-center">
            <div className="relative flex items-center justify-center">
              <div className="absolute w-full border-t border-outline-variant"></div>
              <span className="relative flex bg-white px-4 text-xs text-on-surface-variant uppercase tracking-widest">Or continue with</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex h-12 items-center justify-center gap-2 rounded-xl border border-outline-variant hover:bg-surface-container transition-colors font-bold text-sm">
                <img src="https://www.google.com/favicon.ico" className="size-4" alt="Google" />
                Google
              </button>
              <button className="flex h-12 items-center justify-center gap-2 rounded-xl border border-outline-variant hover:bg-surface-container transition-colors font-bold text-sm">
                <img src="https://www.apple.com/favicon.ico" className="size-4" alt="Apple" />
                Apple
              </button>
            </div>

            <p className="text-sm text-on-surface-variant">
              Don't have an account? <button className="font-black text-primary hover:underline">Create an account</button>
            </p>
          </footer>
        </motion.div>
      </section>
    </div>
  );
}
