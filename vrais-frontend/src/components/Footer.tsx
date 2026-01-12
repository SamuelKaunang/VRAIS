'use client';

import React from 'react';
import { ShieldCheck, Twitter, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden border-t border-lilac/20 bg-[#0F0F18] pt-20 pb-8">
      {/* Top Gradient Border */}
      <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-violet-600" />
      
      {/* Large Animated Orbs */}
      <div className="absolute -top-20 left-[5%] h-[400px] w-[400px] rounded-full bg-violet-600/15 blur-[120px] animate-pulse" />
      <div className="absolute -top-10 right-[5%] h-[350px] w-[350px] rounded-full bg-fuchsia-600/15 blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-0 left-1/3 h-[250px] w-[500px] rounded-full bg-sky/10 blur-[120px]" />
      <div className="absolute -bottom-20 right-1/4 h-[300px] w-[300px] rounded-full bg-mint/8 blur-[100px]" />
      
      {/* Decorative Geometric Shapes */}
      <div className="absolute top-20 right-[15%] h-32 w-32 rotate-45 rounded-xl border border-white/5 bg-gradient-to-br from-violet-500/5 to-transparent" />
      <div className="absolute bottom-32 left-[10%] h-24 w-24 rotate-12 rounded-lg border border-white/5 bg-gradient-to-br from-fuchsia-500/5 to-transparent" />
      <div className="absolute top-1/2 right-[8%] h-16 w-16 -rotate-12 rounded-xl border border-lilac/10 bg-lilac/5" />
      
      {/* Floating Lines */}
      <div className="absolute top-1/4 left-[20%] h-px w-32 bg-gradient-to-r from-transparent via-lilac/30 to-transparent rotate-45" />
      <div className="absolute top-1/3 right-[25%] h-px w-48 bg-gradient-to-r from-transparent via-mint/20 to-transparent -rotate-12" />
      <div className="absolute bottom-1/4 left-[30%] h-px w-24 bg-gradient-to-r from-transparent via-fuchsia-500/20 to-transparent rotate-6" />
      
      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
      
      {/* Diagonal Lines Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 50px, rgba(216,180,254,0.1) 50px, rgba(216,180,254,0.1) 51px)`,
        }}
      />
      
      <div className="relative mx-auto max-w-7xl px-6">
      <div className="mb-12 grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="mb-6 inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-xl shadow-violet-500/30">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <span className="font-display text-2xl font-bold text-white">VRAIS</span>
            </Link>
            <p className="max-w-sm text-sm font-medium leading-relaxed text-gray-300 mb-6">
              Protecting the soul of creativity in the age of artificial intelligence. Built for
              artists, collectors, and platforms who value truth.
            </p>
            
            {/* Social Links with Color */}
            <div className="flex gap-3">
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-gray-400 transition-all hover:bg-violet-600/20 hover:border-violet-500/50 hover:text-lilac">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-gray-400 transition-all hover:bg-violet-600/20 hover:border-violet-500/50 hover:text-lilac">
                <Github className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-gray-400 transition-all hover:bg-violet-600/20 hover:border-violet-500/50 hover:text-lilac">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-gray-400 transition-all hover:bg-violet-600/20 hover:border-violet-500/50 hover:text-lilac">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Links - Platform */}
          <div>
            <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-lilac" />
              Platform
            </h4>
            <ul className="space-y-3 text-sm font-medium text-gray-300">
              <li className="cursor-pointer transition-all hover:text-lilac hover:translate-x-1">Download Plugin</li>
              <li className="cursor-pointer transition-all hover:text-lilac hover:translate-x-1">Verify File</li>
              <li className="cursor-pointer transition-all hover:text-lilac hover:translate-x-1">API Docs</li>
              <li className="cursor-pointer transition-all hover:text-lilac hover:translate-x-1">Pricing</li>
            </ul>
          </div>

          {/* Links - Company */}
          <div>
            <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" />
              Company
            </h4>
            <ul className="space-y-3 text-sm font-medium text-gray-300">
              <li className="cursor-pointer transition-all hover:text-mint hover:translate-x-1">Manifesto</li>
              <li className="cursor-pointer transition-all hover:text-mint hover:translate-x-1">Careers</li>
              <li className="cursor-pointer transition-all hover:text-mint hover:translate-x-1">Contact</li>
              <li className="cursor-pointer transition-all hover:text-mint hover:translate-x-1">Privacy Policy</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm font-medium text-gray-500">© 2024 VRAIS Inc. All rights reserved.</p>
          
          {/* Status Badge */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-emerald-400">All Systems Operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
