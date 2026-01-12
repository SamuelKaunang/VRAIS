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
  interactive = false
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
    lilac: 'hover:shadow-[0_0_40px_-5px_rgba(216,180,254,0.3)] hover:border-lilac/50',
    mint: 'hover:shadow-[0_0_40px_-5px_rgba(154,246,228,0.3)] hover:border-mint/50',
    sky: 'hover:shadow-[0_0_40px_-5px_rgba(186,230,253,0.3)] hover:border-sky/50',
    red: 'hover:shadow-[0_0_40px_-5px_rgba(248,113,113,0.3)] hover:border-red-400/50',
    none: ''
  };

  const spotlightColors = {
    lilac: 'rgba(216, 180, 254, 0.15)',
    mint: 'rgba(154, 246, 228, 0.15)',
    sky: 'rgba(186, 230, 253, 0.15)',
    red: 'rgba(248, 113, 113, 0.12)',
    none: 'transparent'
  };

  const spotlightBg = useMotionTemplate`radial-gradient(
    600px circle at ${mouseX}px ${mouseY}px,
    ${spotlightColors[glowColor]},
    transparent 80%
  )`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay, type: "spring", stiffness: 50 }}
      whileHover={interactive ? { y: -5, scale: 1.01 } : {}}
      onMouseMove={handleMouseMove}
      className={`
        group relative overflow-hidden
        backdrop-blur-xl bg-white/[0.03] 
        border border-white/10 
        rounded-2xl p-6 
        transition-all duration-500
        ${interactive ? glowStyles[glowColor] : ''}
        ${className}
      `}
    >
      {/* Dynamic Spotlight */}
      {interactive && (
        <motion.div
          className="pointer-events-none absolute -inset-px opacity-0 transition duration-500 group-hover:opacity-100 z-0"
          style={{
            background: spotlightBg,
          }}
        />
      )}

      {/* Static gradient overlay for subtle depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />

      {/* Content wrapper to stay above background effects */}
      <div className="relative z-10 h-full">
        {children}
      </div>
    </motion.div>
  );
};

export default GlassCard;