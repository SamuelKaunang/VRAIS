'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { UserX, TrendingDown, AlertTriangle } from 'lucide-react';

const ProblemSection: React.FC = () => {
  const problems = [
    {
      icon: UserX,
      title: 'Identity Theft',
      description: 'AI models scrape your style without consent, mimicking your life\'s work in seconds. Your visual signature is no longer yours.',
      color: 'from-rose-400 to-red-500',
      bgColor: 'bg-rose-50',
      iconBg: 'bg-rose-100',
      iconColor: 'text-rose-600',
    },
    {
      icon: TrendingDown,
      title: 'Devalued Skill',
      description: 'When "effortless" looks identical to "mastery," the market crashes. True craftsmanship is drowning in low-effort noise.',
      color: 'from-amber-400 to-orange-500',
      bgColor: 'bg-amber-50',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
    },
    {
      icon: AlertTriangle,
      title: 'Trust Collapse',
      description: 'Collectors are skeptical. Platforms are flooded. Without a standard for verification, the digital art economy cannot survive.',
      color: 'from-red-400 to-rose-500',
      bgColor: 'bg-red-50',
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
    },
  ];

  return (
    <section id="problem" className="relative mx-auto w-full max-w-7xl px-6 py-12">
      {/* Section Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16 text-center"
      >
        <span className="mb-4 inline-block rounded-full bg-rose-100 px-4 py-1.5 text-sm font-semibold text-rose-600">
          The Problem
        </span>
        <h2 className="font-display mb-4 text-3xl font-bold text-ink md:text-4xl">
          The Crisis of <span className="text-rose-500">Authenticity</span>
        </h2>
        <p className="mx-auto max-w-2xl text-charcoal">
          In an ocean of infinite generation, human provenance is disappearing. The digital art
          world faces an existential threat.
        </p>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-3">
        {problems.map((problem, index) => (
          <motion.div
            key={problem.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className={`group relative overflow-hidden rounded-xl ${problem.bgColor} border border-white/50 p-8 shadow-xl transition-all duration-300 hover:shadow-xl`}
          >
            {/* Gradient accent */}
            <div className={`absolute top-0 left-0 h-1 w-full bg-gradient-to-r ${problem.color}`} />
            
            {/* Icon */}
            <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-lg ${problem.iconBg} ${problem.iconColor} transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
              <problem.icon className="h-7 w-7" />
            </div>
            
            {/* Content */}
            <h3 className="font-display mb-3 text-xl font-bold text-ink">
              {problem.title}
            </h3>
            <p className="text-sm leading-relaxed text-charcoal">
              {problem.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProblemSection;
