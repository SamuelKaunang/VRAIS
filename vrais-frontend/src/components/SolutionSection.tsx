'use client';

import React from 'react';
import { History, Layers, Fingerprint, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const SolutionSection: React.FC = () => {
  return (
    <section id="solution" className="mx-auto w-full max-w-7xl px-6 py-12">
      {/* Section Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <span className="mb-4 inline-block rounded-full bg-violet-100 px-4 py-1.5 text-sm font-semibold text-violet-600">
          The Solution
        </span>
        <h2 className="font-display mb-6 text-3xl font-bold text-ink md:text-5xl">
          The{' '}
          <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
            Holy Trinity
          </span>{' '}
          of Verification
        </h2>
        <p className="max-w-xl text-lg text-charcoal">
          VRAIS doesn&apos;t just look at the final image. We validate the entire creative journey
          using three distinct cryptographic layers.
        </p>
      </motion.div>

      {/* Bento Grid */}
      <div className="grid h-auto grid-cols-1 gap-6 md:h-[600px] md:grid-cols-3 md:grid-rows-2">
        {/* Method A: WIP Hashing - Large Vertical */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-1 md:row-span-2"
        >
          <div className="group h-full overflow-hidden rounded-xl border-2 border-lilac/30 bg-gradient-to-br from-lilac/10 via-white to-blush/10 p-8 shadow-xl transition-all duration-300 hover:shadow-xl hover:shadow-lilac/20">
            <div>
              <div className="bg-lilac/20 text-violet-600 mb-6 flex h-14 w-14 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-105 group-hover:bg-lilac/30">
                <History className="h-7 w-7" />
              </div>
              <h3 className="font-display mb-3 text-2xl font-bold text-ink">WIP Hashing</h3>
              <p className="mb-6 text-sm leading-relaxed text-charcoal">
                Our plugin captures cryptographic snapshots of your work-in-progress at random
                intervals. This creates an unforgeable timeline of human effort.
              </p>
            </div>

            {/* Visual Representation */}
            <div className="relative h-48 w-full overflow-hidden rounded-lg border border-lilac/20 bg-white/50 p-4 backdrop-blur-sm">
              <div className="flex flex-col gap-4">
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0.5, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.2 }}
                    className="flex items-center gap-3"
                  >
                    <div className="h-3 w-3 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/50" />
                    <div className="h-2 flex-1 rounded-full bg-lilac/30" />
                    <div className="font-mono text-xs text-violet-600">10:{i}4 AM</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Method B: Layer Forensics - Wide Horizontal */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="md:col-span-2 md:row-span-1"
        >
          <div className="group flex h-full flex-col items-center gap-8 overflow-hidden rounded-xl border-2 border-sky/30 bg-gradient-to-br from-sky/10 via-white to-mint/10 p-8 shadow-xl transition-all duration-300 hover:shadow-xl hover:shadow-sky/20 md:flex-row">
            <div className="flex-1">
              <div className="bg-sky/20 text-cyan-600 mb-4 flex h-14 w-14 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-105 group-hover:bg-sky/30">
                <Layers className="h-7 w-7" />
              </div>
              <h3 className="font-display mb-3 text-2xl font-bold text-ink">Layer Forensics</h3>
              <p className="text-sm leading-relaxed text-charcoal">
                We analyze the complexity and non-destructive editing history of your source file
                (PSD, AI, Procreate). AI generates flat pixels; humans build structure.
              </p>
            </div>

            {/* Visual: Stacked Layers */}
            <div
              className="relative flex aspect-video w-full items-center justify-center md:w-1/3"
              style={{ perspective: '500px' }}
            >
              <motion.div
                className="absolute h-24 w-32 rounded-xl border-2 border-sky/40 bg-sky/20 shadow-lg backdrop-blur-sm"
                whileHover={{ translateY: -15, translateZ: 20 }}
                style={{ transform: 'translateY(10px) translateZ(0px)' }}
              />
              <motion.div
                className="absolute h-24 w-32 rounded-xl border-2 border-mint/40 bg-mint/20 shadow-lg backdrop-blur-md"
                whileHover={{ translateY: -30, translateZ: 40 }}
                style={{ transform: 'translateY(-5px) translateZ(20px)' }}
              />
              <motion.div
                className="absolute flex h-24 w-32 items-center justify-center rounded-xl border-2 border-lilac/50 bg-lilac/30 shadow-xl backdrop-blur-lg transition-colors"
                whileHover={{ translateY: -45, translateZ: 60 }}
                style={{ transform: 'translateY(-20px) translateZ(40px)' }}
              >
                <span className="font-mono text-sm font-bold text-violet-700">MASK</span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Method C: C2PA Credentials - Standard */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="md:col-span-1 md:row-span-1"
        >
          <div className="group h-full overflow-hidden rounded-xl border-2 border-mint/30 bg-gradient-to-br from-mint/10 via-white to-sky/10 p-8 shadow-xl transition-all duration-300 hover:shadow-xl hover:shadow-mint/20">
            <div className="bg-mint/20 text-emerald-600 mb-4 flex h-14 w-14 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-105 group-hover:bg-mint/30">
              <Fingerprint className="h-7 w-7" />
            </div>
            <h3 className="font-display mb-3 text-xl font-bold text-ink">C2PA Standard</h3>
            <p className="text-sm leading-relaxed text-charcoal">
              We embed cryptographic manifest data directly into the file header, compatible with
              the Content Authenticity Initiative.
            </p>
          </div>
        </motion.div>

        {/* Verified Status - Standard */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="md:col-span-1 md:row-span-1"
        >
          <div className="group flex h-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-emerald-200 bg-gradient-to-br from-mint/20 via-white to-butter/10 p-8 text-center shadow-xl transition-all duration-300 hover:shadow-xl hover:shadow-mint/20">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', bounce: 0.5 }}
              className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-mint shadow-xl shadow-mint/40 transition-transform duration-300 group-hover:scale-105"
            >
              <CheckCircle2 className="h-10 w-10 text-white" />
            </motion.div>
            <h3 className="text-xl font-bold text-emerald-600">100% Human Verified</h3>
            <p className="mt-2 font-mono text-xs text-charcoal">Permanent Digital Record</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionSection;
