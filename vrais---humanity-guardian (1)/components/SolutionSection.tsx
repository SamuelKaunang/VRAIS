import React from 'react';
import GlassCard from './ui/GlassCard';
import { History, Layers, Fingerprint, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const SolutionSection: React.FC = () => {
  return (
    <section id="solution" className="max-w-7xl mx-auto px-6 w-full pb-20">
      {/* Section Header */}
      <div className="mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
          The <span className="text-transparent bg-clip-text bg-gradient-to-r from-lilac to-mint">Holy Trinity</span> of Verification
        </h2>
        <p className="text-gray-400 max-w-xl text-lg">
          VRAIS doesn't just look at the final image. We validate the entire creative journey using three distinct cryptographic layers.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
        
        {/* Method A: WIP Hashing - Large Vertical */}
        <div className="md:col-span-1 md:row-span-2">
          <GlassCard interactive glowColor="lilac" className="h-full flex flex-col justify-between">
            <div>
              <div className="bg-lilac/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:bg-lilac/30 text-lilac transition-all duration-300">
                <History className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-2">WIP Hashing</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Our plugin captures cryptographic snapshots of your work-in-progress at random intervals. This creates an unforgeable timeline of human effort.
              </p>
            </div>
            
            {/* Visual Representation */}
            <div className="relative w-full h-48 bg-black/20 rounded-lg border border-white/5 overflow-hidden p-4 group-hover:border-lilac/20 transition-colors duration-300">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-lilac/5"></div>
              <div className="flex flex-col gap-3">
                {[1, 2, 3].map((i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0.5, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.2 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 rounded-full bg-lilac shadow-[0_0_10px_#D8B4FE]"></div>
                    <div className="h-2 bg-lilac/20 rounded-full w-2/3"></div>
                    <div className="text-[10px] text-lilac/60 font-mono">10:{i}4 AM</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Method B: Layer Forensics - Wide Horizontal */}
        <div className="md:col-span-2 md:row-span-1">
          <GlassCard interactive glowColor="sky" className="h-full flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <div className="bg-sky/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:bg-sky/30 text-sky transition-all duration-300">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-2">Layer Forensics</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                We analyze the complexity and non-destructive editing history of your source file (PSD, AI, Procreate). AI generates flat pixels; humans build structure.
              </p>
            </div>
            
            {/* Visual: Stacked Layers */}
            <div className="w-full md:w-1/3 aspect-video relative perspective-500 flex items-center justify-center">
               <motion.div 
                 className="w-32 h-24 bg-sky/5 border border-sky/20 absolute rounded shadow-lg backdrop-blur-sm"
                 whileHover={{ translateY: -15, translateZ: 20 }}
                 style={{ transform: 'translateY(10px) translateZ(0px)' }}
               />
               <motion.div 
                 className="w-32 h-24 bg-white/5 border border-white/20 absolute rounded shadow-lg backdrop-blur-md"
                 whileHover={{ translateY: -30, translateZ: 40 }}
                 style={{ transform: 'translateY(-5px) translateZ(20px)' }}
               />
               <motion.div 
                 className="w-32 h-24 bg-lilac/10 border border-lilac/30 absolute rounded shadow-lg backdrop-blur-lg flex items-center justify-center group-hover:bg-lilac/20 transition-colors"
                 whileHover={{ translateY: -45, translateZ: 60 }}
                 style={{ transform: 'translateY(-20px) translateZ(40px)' }}
               >
                 <span className="text-xs text-lilac font-mono">MASK</span>
               </motion.div>
            </div>
          </GlassCard>
        </div>

        {/* Method C: C2PA Credentials - Standard */}
        <div className="md:col-span-1 md:row-span-1">
          <GlassCard interactive glowColor="mint" className="h-full">
            <div className="bg-mint/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:bg-mint/30 text-mint transition-all duration-300">
              <Fingerprint className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-2">C2PA Standard</h3>
            <p className="text-gray-400 text-sm">
              We embed cryptographic manifest data directly into the file header, compatible with the Content Authenticity Initiative.
            </p>
          </GlassCard>
        </div>

        {/* Verified Status - Standard */}
        <div className="md:col-span-1 md:row-span-1">
          <GlassCard glowColor="none" className="h-full bg-gradient-to-br from-mint/5 to-transparent border-mint/10 flex flex-col items-center justify-center text-center">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="w-16 h-16 rounded-full bg-mint flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(154,246,228,0.4)] group-hover:scale-110 transition-transform duration-300"
            >
              <CheckCircle2 className="w-8 h-8 text-deep" />
            </motion.div>
            <h3 className="text-lg font-bold text-mint">100% Human Verified</h3>
            <p className="text-xs text-mint/60 mt-2">Immutable Blockchain Record</p>
          </GlassCard>
        </div>

      </div>
    </section>
  );
};

export default SolutionSection;