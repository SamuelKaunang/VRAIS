'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const AuthVisual: React.FC = () => {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      {/* Background Orbs - Hyper Vibrant */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.6, 0.8, 0.6],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-[20%] -left-[20%] h-[70%] w-[70%] rounded-full bg-gradient-to-br from-violet-600/40 to-fuchsia-600/40 blur-[120px] mix-blend-multiply"
      />
      <motion.div
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.5, 0.7, 0.5],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-[20%] -bottom-[20%] h-[80%] w-[80%] rounded-full bg-gradient-to-tl from-cyan-400/40 to-blue-600/40 blur-[130px] mix-blend-multiply"
      />

      {/* Trinity Prism - Barbar Edition */}
      <motion.div
        className="relative h-56 w-56 md:h-80 md:w-80"
        animate={{
          rotateY: 360,
          rotateX: [10, -10, 10], 
        }}
        transition={{ 
          rotateY: { duration: 15, repeat: Infinity, ease: 'linear' },
          rotateX: { duration: 8, repeat: Infinity, ease: 'easeInOut' } 
        }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Layer 1 - Back (Cyan/Mint) - Sharp Borders */}
        <motion.div
          className="absolute inset-0 overflow-hidden rounded-lg border-[3px] border-cyan-400/60 shadow-[0_0_60px_rgba(34,211,238,0.4)] backdrop-blur-sm"
          style={{
            transform: 'translateZ(-40px) rotateZ(-12deg)',
            background: 'linear-gradient(135deg, rgba(34,211,238,0.4) 0%, rgba(59,130,246,0.3) 100%)',
          }}
          animate={{ y: [-15, 15, -15], rotateZ: [-12, -8, -12] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-80" />
        </motion.div>

        {/* Layer 2 - Middle (Violet/Fuchsia) - High Saturation */}
        <motion.div
          className="absolute inset-0 overflow-hidden rounded-lg border-[3px] border-fuchsia-500/60 shadow-[0_0_70px_rgba(217,70,239,0.4)] backdrop-blur-md"
          style={{
            transform: 'translateZ(0px)',
            background: 'linear-gradient(135deg, rgba(168,85,247,0.5) 0%, rgba(236,72,153,0.4) 100%)',
          }}
          animate={{ y: [15, -15, 15], rotateZ: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent opacity-90" />
        </motion.div>

        {/* Layer 3 - Front (White/Holo) - Glossy */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-lg border-[4px] border-white/90 shadow-[0_0_80px_rgba(255,255,255,0.4)] backdrop-blur-xl"
          style={{
            transform: 'translateZ(40px) rotateZ(12deg)',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(230,230,255,0.8) 100%)',
          }}
          animate={{ y: [-10, 20, -10], rotateZ: [12, 16, 12] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/80 to-transparent" />
          {/* Glitchy/Vibrating Icon */}
          <motion.div
             animate={{ x: [-1, 1, -1], y: [-1, 1, -1] }}
             transition={{ duration: 0.2, repeat: Infinity }}
          >
            <ShieldCheck className="relative z-10 h-20 w-20 text-violet-700 drop-shadow-2xl md:h-24 md:w-24" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Floating Particles - Larger & Brighter */}
      <div className="absolute top-1/4 left-1/4 h-6 w-6 rounded-full bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.6)] animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 h-5 w-5 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.6)] animate-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute top-1/2 right-1/3 h-4 w-4 rounded-full bg-fuchsia-400 shadow-[0_0_20px_rgba(232,121,249,0.6)] animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Brand Message - Bolder Typography */}
      <div className="absolute right-0 bottom-12 left-0 px-6 text-center z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="inline-block relative"
        >
             <h2 className="font-display text-3xl font-black text-ink md:text-5xl tracking-tighter drop-shadow-lg">
            Protecting the Future
          </h2>
           {/* Underline accent */}
           <div className="absolute -bottom-2 left-0 right-0 h-1.5 bg-gradient-to-r from-violet-600 to-cyan-500 rounded-full" />
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-4 text-xl font-bold text-charcoal/80 tracking-wide uppercase"
        >
          of Creativity
        </motion.p>
      </div>

    </div>
  );
};

export default AuthVisual;
