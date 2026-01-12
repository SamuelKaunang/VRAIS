'use client';

import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  glowColor?: 'lilac' | 'mint' | 'sky' | 'red' | 'none';
  interactive?: boolean;
}

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  delay = 0,
  glowColor = 'none',
  interactive = false,
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    if (!interactive) return;
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const glowStyles = {
    lilac: 'hover:shadow-2xl hover:shadow-lilac/20 hover:border-lilac/50',
    mint: 'hover:shadow-2xl hover:shadow-mint/20 hover:border-mint/50',
    sky: 'hover:shadow-2xl hover:shadow-sky/20 hover:border-sky/50',
    red: 'hover:shadow-2xl hover:shadow-red-300/20 hover:border-red-300/50',
    none: '',
  };

  const spotlightColors = {
    lilac: 'rgba(216, 180, 254, 0.2)',
    mint: 'rgba(154, 246, 228, 0.2)',
    sky: 'rgba(186, 230, 253, 0.2)',
    red: 'rgba(248, 113, 113, 0.15)',
    none: 'transparent',
  };

  const spotlightBg = useMotionTemplate`radial-gradient(
    500px circle at ${mouseX}px ${mouseY}px,
    ${spotlightColors[glowColor]},
    transparent 70%
  )`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay, type: 'spring', stiffness: 50 }}
      whileHover={interactive ? { y: -5, scale: 1.02 } : {}}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-xl border border-lilac/20 bg-white/70 p-6 shadow-lg backdrop-blur-xl transition-all duration-300 ${interactive ? glowStyles[glowColor] : ''} ${className}`}
    >
      {/* Dynamic Spotlight */}
      {interactive && (
        <motion.div
          className="pointer-events-none absolute -inset-px z-0 opacity-0 transition duration-500 group-hover:opacity-100"
          style={{
            background: spotlightBg,
          }}
        />
      )}

      {/* Static gradient overlay for subtle depth */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Content wrapper to stay above background effects */}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};

export default GlassCard;
