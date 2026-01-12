'use client';

import React from 'react';
import { motion } from 'framer-motion';

const BackgroundOrbs: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Top Left - Lilac (Vibrant) */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.5, 0.7, 0.5],
          x: [-30, 30, -30],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-[15%] -left-[10%] h-[60vw] w-[60vw] rounded-full bg-gradient-to-br from-lilac/50 to-blush/40 blur-[150px]"
      />

      {/* Bottom Right - Mint (Vibrant) */}
      <motion.div
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.4, 0.6, 0.4],
          y: [30, -30, 30],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-[15%] -bottom-[15%] h-[70vw] w-[70vw] rounded-full bg-gradient-to-tl from-mint/50 to-sky/40 blur-[160px]"
      />

      {/* Center - Sky (Subtle) */}
      <motion.div
        animate={{
          opacity: [0.2, 0.35, 0.2],
          scale: [0.9, 1.1, 0.9],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 h-[80vw] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-sky/30 via-lilac/20 to-mint/30 blur-[120px]"
      />

      {/* Peach Accent - Top Right */}
      <motion.div
        animate={{
          opacity: [0.3, 0.5, 0.3],
          x: [10, -10, 10],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-[5%] right-[20%] h-[30vw] w-[30vw] rounded-full bg-peach/40 blur-[100px]"
      />

      {/* Butter Accent - Bottom Left */}
      <motion.div
        animate={{
          opacity: [0.25, 0.4, 0.25],
          y: [-15, 15, -15],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-[10%] left-[10%] h-[25vw] w-[25vw] rounded-full bg-butter/30 blur-[80px]"
      />

      {/* Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #1E1B4B 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  );
};

export default BackgroundOrbs;
