'use client';

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-white/70 border-b border-lilac/20 backdrop-blur-xl shadow-lg shadow-lilac/5'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="group flex cursor-pointer items-center gap-2">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-500 shadow-lg shadow-violet-500/30 transition-all group-hover:shadow-violet-500/50">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-ink">VRAIS</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#problem" className="text-sm font-medium text-charcoal transition-colors hover:text-violet-600">
            Why VRAIS?
          </a>
          <a href="#solution" className="text-sm font-medium text-charcoal transition-colors hover:text-violet-600">
            Technology
          </a>
          <a href="#pricing" className="text-sm font-medium text-charcoal transition-colors hover:text-violet-600">
            Pricing
          </a>

          <Link
            href="/login"
            className="text-sm font-medium text-charcoal transition-colors hover:text-violet-600"
          >
            Sign In
          </Link>

          <Link
            href="/dashboard"
            className="group relative overflow-hidden rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-6 py-2.5 shadow-md shadow-violet-500/25 transition-all hover:shadow-violet-500/40 hover:scale-[1.02]"
          >
            <span className="relative flex items-center gap-2 text-sm font-bold text-white">
              Launch App
            </span>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="text-ink md:hidden p-2 rounded-lg hover:bg-lilac/10 transition-colors" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-white/95 border-b border-lilac/20 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              <a
                href="#problem"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-charcoal hover:text-violet-600"
              >
                Why VRAIS?
              </a>
              <a
                href="#solution"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-charcoal hover:text-violet-600"
              >
                Technology
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-charcoal hover:text-violet-600"
              >
                Pricing
              </a>
              <div className="my-2 h-px bg-lilac/30" />
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-charcoal hover:text-violet-600"
              >
                Sign In
              </Link>
              <Link
                href="/dashboard"
                className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 py-3 text-center font-bold text-white shadow-lg"
              >
                Launch App
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
