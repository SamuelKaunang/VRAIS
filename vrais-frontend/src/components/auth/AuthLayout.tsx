'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import AuthVisual from './AuthVisual';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  footerText?: string;
  footerLink?: { text: string; href: string };
}

const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  title,
  subtitle,
  footerText,
  footerLink,
}) => {
  return (
    <div className="flex min-h-screen w-full" style={{ backgroundColor: '#FDFBFF' }}>
      {/* Left Side - Visual (60%) */}
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-violet-200 via-fuchsia-100 to-sky-100 lg:flex lg:w-[60%]">
        
        {/* GIANT BACKGROUND TEXT */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none overflow-hidden">
             <h1 className="font-display text-[40vw] font-black tracking-tighter text-black/[0.03] leading-none">
            VRAIS
          </h1>
        </div>

        {/* Barbaric Gradients & Blurs - Stronger & Faster */}
        <div className="absolute -top-[20%] -left-[10%] h-[700px] w-[700px] rounded-full bg-gradient-to-r from-violet-600/30 to-fuchsia-600/30 blur-[150px] animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-[10%] -right-[10%] h-[600px] w-[600px] rounded-full bg-gradient-to-r from-cyan-400/30 to-blue-600/30 blur-[150px] animate-pulse" style={{ animationDuration: '7s' }} />
        
        {/* Chaotic Shapes - "Shards" */}
        <div className="absolute top-[15%] right-[20%] h-64 w-64 rotate-[15deg] border-[3px] border-white/40 bg-white/10 backdrop-blur-md shadow-2xl" 
             style={{ clipPath: 'polygon(20% 0%, 100% 20%, 80% 100%, 0% 80%)' }} />
        
        <div className="absolute bottom-[20%] left-[10%] h-48 w-48 -rotate-[10deg] border-[3px] border-white/40 bg-white/10 backdrop-blur-md shadow-2xl" 
             style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />

        <div className="absolute top-[40%] left-[20%] h-32 w-32 rotate-[45deg] bg-gradient-to-br from-violet-500/40 to-fuchsia-500/40 mix-blend-multiply backdrop-blur-sm" />

        {/* Floating Lines - Thicker & Colored */}
        <div className="absolute top-1/4 right-1/4 h-2 w-48 bg-gradient-to-r from-transparent via-violet-500/60 to-transparent rotate-45 blur-[1px]" />
        <div className="absolute bottom-1/3 left-1/4 h-2 w-64 bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent -rotate-12 blur-[1px]" />

        {/* Noise Overlay - Higher Opacity for Texture */}
        <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.5'/%3E%3C/svg%3E")` }} 
        />
        
        <AuthVisual />
      </div>

      {/* Right Side - Form (40%) */}
      <div className="relative flex w-full flex-col items-center justify-center px-8 py-12 lg:w-[40%] overflow-hidden">
        {/* Intrusion Elements - Visual bleeding into form side */}
        <div className="absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-violet-200/40 blur-[100px]" />
        <div className="absolute -bottom-32 -right-32 h-[400px] w-[400px] rounded-full bg-cyan-200/40 blur-[100px]" />
        
        {/* Sharp geometric accent on the right edge */}
        <div className="absolute top-1/2 right-0 h-96 w-64 -translate-y-1/2 translate-x-1/2 rotate-12 bg-gradient-to-br from-violet-100/50 to-transparent blur-3xl opacity-60" />

        {/* Logo */}
        <Link href="/" className="relative z-10 mb-10 flex items-center gap-3 group">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-500 shadow-xl shadow-violet-500/30 transition-transform group-hover:scale-110 group-hover:rotate-3">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>
          <span className="font-display text-2xl font-black tracking-tight text-ink group-hover:text-violet-600 transition-colors">VRAIS</span>
        </Link>

        {/* Form Container */}
        <div className="relative z-10 w-full max-w-sm">
          {/* Header */}
          <div className="mb-6 text-center">
            <h1 className="font-display mb-2 text-3xl font-black text-ink tracking-tight">{title}</h1>
            {subtitle && <p className="text-slate-600 font-medium">{subtitle}</p>}
          </div>

          {/* Form Content - Clean & Readable */}
          <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50 relative overflow-hidden">
            {/* Subtle accent line at top */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500" />
            <div className="relative z-10">
                {children}
            </div>
          </div>

          {/* Footer */}
          {footerText && footerLink && (
            <p className="mt-6 text-center text-sm font-medium text-charcoal/80">
              {footerText}{' '}
              <Link
                href={footerLink.href}
                className="text-violet-600 font-bold transition-all hover:text-fuchsia-600 hover:underline hover:decoration-2 hover:underline-offset-4"
              >
                {footerLink.text}
              </Link>
            </p>
          )}
        </div>
        
        {/* Bottom Accent - Thicker & Animated Gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 animate-gradient-x" style={{ backgroundSize: '200% auto' }} />
      </div>
    </div>
  );
};

export default AuthLayout;
