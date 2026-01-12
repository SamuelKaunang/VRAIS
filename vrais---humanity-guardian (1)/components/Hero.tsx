import React from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

const Hero: React.FC = () => {
  // Motion values for mouse tracking
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for fluid movement
  const rotateX = useSpring(useTransform(y, [-500, 500], [25, -25]), { stiffness: 100, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-500, 500], [-25, 25]), { stiffness: 100, damping: 20 });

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
      className="relative pt-32 md:pt-48 px-6 max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center perspective-[2000px]"
    >
      
      {/* Left Content */}
      <div className="flex flex-col items-start gap-8 z-10 pointer-events-none md:pointer-events-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
        >
          <Sparkles className="w-3 h-3 text-mint" />
          <span className="text-xs uppercase tracking-widest text-mint font-medium">Authenticity 2.0</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight"
        >
          Certified Soul. <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-lilac via-white to-mint animate-gradient-x">
            No Prompt Required.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed"
        >
          The new standard for digital authenticity. We verify the <span className="text-white font-medium italic">process</span>, not just the pixels, restoring value to human artistry.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap gap-4"
        >
          <button className="group relative px-8 py-4 rounded-full bg-white text-deep font-bold text-lg hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.4)] transition-all duration-300 pointer-events-auto">
            <span>Verify Artwork</span>
            <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button className="px-8 py-4 rounded-full bg-transparent border border-white/20 text-white font-medium hover:bg-white/5 transition-all pointer-events-auto">
            View Gallery
          </button>
        </motion.div>
      </div>

      {/* Right Visual - Abstract Trinity Prism */}
      <div className="relative h-[400px] md:h-[600px] flex items-center justify-center">
        {/* Interactive Tilt Container */}
        <motion.div 
          style={{ 
            rotateX, 
            rotateY,
            transformStyle: 'preserve-3d' 
          }}
          className="relative w-64 h-64 md:w-80 md:h-80"
        >
          {/* Bobbing Container - Enhanced with Sway */}
          <motion.div
            animate={{ 
              y: [-40, 20, -40], 
              rotateZ: [-2, 2, -2],
              rotateX: [-2, 2, -2] 
            }}
            transition={{ 
              y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
              rotateZ: { duration: 10, repeat: Infinity, ease: "easeInOut" },
              rotateX: { duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="w-full h-full"
          >
            {/* Spinning Container */}
            <motion.div 
              className="relative w-full h-full"
              animate={{ rotateY: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Layer 1 - Mint (Back) */}
              <div className="absolute inset-0 rounded-3xl backdrop-blur-sm border border-white/10 overflow-hidden" 
                   style={{ 
                     transform: 'translateZ(-40px) rotateZ(-10deg)',
                     boxShadow: '0 0 50px rgba(154,246,228,0.1)' 
                   }}>
                <div className="absolute inset-0 bg-gradient-to-br from-mint/20 via-deep/40 to-mint/10 opacity-70" />
                <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent" />
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-mint/30 blur-2xl animate-pulse"></div>
                </div>
              </div>

              {/* Layer 2 - Lilac (Middle) - Holographic Core */}
              <div className="absolute inset-0 rounded-3xl backdrop-blur-md border border-white/20 overflow-hidden" 
                   style={{ 
                     transform: 'translateZ(0px) rotateZ(0deg)',
                     boxShadow: '0 0 60px rgba(216,180,254,0.15), inset 0 0 20px rgba(216,180,254,0.1)' 
                   }}>
                   {/* Iridescent Gradient */}
                   <div className="absolute inset-0 bg-gradient-to-tr from-lilac/20 via-sky/10 to-mint/20 opacity-80" />
                   
                   {/* Noise Texture */}
                   <div className="absolute inset-0 opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
                   
                   {/* Refractive Sheen */}
                   <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent" />
                   
                   <div className="absolute top-4 left-4 w-full h-px bg-gradient-to-r from-lilac/60 to-transparent"></div>
                   <div className="absolute bottom-12 right-0 w-2/3 h-px bg-gradient-to-l from-lilac/60 to-transparent"></div>
              </div>

              {/* Layer 3 - Sky (Front) - High Gloss */}
              <div className="absolute inset-0 rounded-3xl backdrop-blur-xl border border-white/40 overflow-hidden" 
                   style={{ 
                     transform: 'translateZ(40px) rotateZ(10deg)',
                     boxShadow: '0 0 70px rgba(186,230,253,0.2), inset 0 0 30px rgba(255,255,255,0.1)'
                   }}>
                  {/* Glass Surface */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-sky/5 to-white/5 opacity-90" />
                  
                  {/* Noise */}
                  <div className="absolute inset-0 opacity-40 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
                  
                  {/* Sharp Highlight / Gloss */}
                  <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-gradient-to-b from-white/10 via-transparent to-transparent rotate-45 pointer-events-none" />
                  
                  <div className="w-full h-full flex items-center justify-center relative z-10">
                     <ShieldCheck className="w-24 h-24 text-white/90 drop-shadow-[0_0_25px_rgba(255,255,255,0.6)]" />
                  </div>
              </div>
              
              {/* Floating Particles */}
              <div className="absolute -top-10 -right-10 w-4 h-4 bg-white rounded-full blur-[2px] animate-pulse shadow-[0_0_10px_white]" style={{ transform: 'translateZ(60px)' }}></div>
              <div className="absolute -bottom-5 -left-5 w-3 h-3 bg-mint rounded-full blur-[2px] animate-pulse shadow-[0_0_10px_#9AF6E4]" style={{ transform: 'translateZ(20px)' }}></div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;