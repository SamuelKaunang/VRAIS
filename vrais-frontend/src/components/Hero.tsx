'use client';

import React from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const Hero: React.FC = () => {
  // Motion values for mouse tracking
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for fluid movement
  const rotateX = useSpring(useTransform(y, [-500, 500], [25, -25]), {
    stiffness: 100,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-500, 500], [-25, 25]), {
    stiffness: 100,
    damping: 20,
  });

  function handleMouseMove(event: React.MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 pt-32 md:grid-cols-2 md:pt-48"
      style={{ perspective: '2000px' }}
    >
      {/* Left Content */}
      <div className="pointer-events-none z-10 flex flex-col items-start gap-8 md:pointer-events-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 rounded-full border border-lilac/40 bg-white/60 px-4 py-1.5 shadow-lg shadow-lilac/10 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-violet-600" />
          <span className="text-xs font-semibold tracking-widest uppercase text-violet-600">
            Authenticity 2.0
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-5xl leading-[1.1] font-bold tracking-tight text-ink md:text-7xl"
        >
          Certified Soul. <br />
          <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
            No Prompt Required.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-lg text-lg leading-relaxed text-charcoal md:text-xl"
        >
          The new standard for digital authenticity. We verify the{' '}
          <span className="font-semibold text-ink italic">process</span>, not just the pixels,
          restoring value to human artistry.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap gap-4"
        >
          <Link
            href="/verify"
            className="group pointer-events-auto relative overflow-hidden rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:shadow-violet-500/40 hover:scale-[1.02]"
          >
            <span className="relative z-10">Verify Artwork</span>
            <ArrowRight className="relative z-10 ml-2 inline-block h-5 w-5 transition-transform group-hover:translate-x-1" />
            <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 to-cyan-500 opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>

          <Link
            href="/gallery"
            className="pointer-events-auto rounded-lg border-2 border-ink/20 bg-white/50 px-8 py-4 font-semibold text-ink backdrop-blur-sm transition-all hover:border-lilac hover:bg-white/80 hover:shadow-md"
          >
            View Gallery
          </Link>
        </motion.div>
      </div>

      {/* Right Visual - Abstract Trinity Prism */}
      <div className="relative flex h-[400px] items-center justify-center md:h-[600px]">
        {/* Interactive Tilt Container */}
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative h-64 w-64 md:h-80 md:w-80"
        >
          {/* Bobbing Container */}
          <motion.div
            animate={{
              y: [-40, 20, -40],
              rotateZ: [-2, 2, -2],
              rotateX: [-2, 2, -2],
            }}
            transition={{
              y: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
              rotateZ: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
              rotateX: { duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 },
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="h-full w-full"
          >
            {/* Spinning Container */}
            <motion.div
              className="relative h-full w-full"
              animate={{ rotateY: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Layer 1 - Mint (Back) */}
              <div
                className="absolute inset-0 overflow-hidden rounded-xl border-2 border-mint/60 shadow-2xl shadow-mint/30"
                style={{
                  transform: 'translateZ(-40px) rotateZ(-10deg)',
                  background: 'linear-gradient(135deg, rgba(154,246,228,0.8) 0%, rgba(186,230,253,0.6) 100%)',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent" />
                <div className="flex h-full w-full items-center justify-center">
                  <div className="h-20 w-20 animate-pulse rounded-full bg-white/50 blur-2xl" />
                </div>
              </div>

              {/* Layer 2 - Lilac (Middle) - Holographic Core */}
              <div
                className="absolute inset-0 overflow-hidden rounded-xl border-2 border-lilac/70 shadow-2xl shadow-lilac/40"
                style={{
                  transform: 'translateZ(0px) rotateZ(0deg)',
                  background: 'linear-gradient(135deg, rgba(216,180,254,0.85) 0%, rgba(254,205,211,0.7) 50%, rgba(254,240,138,0.5) 100%)',
                }}
              >
                {/* Iridescent Sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent" />
                
                {/* Decorative Lines */}
                <div className="absolute top-4 left-4 h-px w-3/4 bg-gradient-to-r from-white/80 to-transparent" />
                <div className="absolute right-4 bottom-12 h-px w-1/2 bg-gradient-to-l from-white/60 to-transparent" />
              </div>

              {/* Layer 3 - Sky (Front) - High Gloss */}
              <div
                className="absolute inset-0 overflow-hidden rounded-xl border-2 border-white/80 shadow-2xl shadow-sky/30"
                style={{
                  transform: 'translateZ(40px) rotateZ(10deg)',
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(186,230,253,0.8) 100%)',
                }}
              >
                {/* Sharp Highlight / Gloss */}
                <div className="pointer-events-none absolute -top-[50%] -left-[50%] h-[200%] w-[200%] rotate-45 bg-gradient-to-b from-white/60 via-transparent to-transparent" />

                <div className="relative z-10 flex h-full w-full items-center justify-center">
                  <ShieldCheck className="h-24 w-24 text-violet-600 drop-shadow-lg" />
                </div>
              </div>

              {/* Floating Particles */}
              <div
                className="absolute -top-10 -right-10 h-5 w-5 animate-pulse rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400 shadow-lg shadow-violet-400/50"
                style={{ transform: 'translateZ(60px)' }}
              />
              <div
                className="absolute -bottom-5 -left-5 h-4 w-4 animate-pulse rounded-full bg-gradient-to-br from-mint to-sky shadow-lg shadow-mint/50"
                style={{ transform: 'translateZ(20px)' }}
              />
              <div
                className="absolute top-1/2 -right-8 h-3 w-3 animate-pulse rounded-full bg-butter shadow-lg shadow-butter/50"
                style={{ transform: 'translateZ(40px)' }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
