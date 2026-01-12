import React from 'react';
import GlassCard from './ui/GlassCard';
import { UserX, TrendingDown, AlertTriangle } from 'lucide-react';

const ProblemSection: React.FC = () => {
  return (
    <section id="problem" className="max-w-7xl mx-auto px-6 w-full relative">
       {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">The Crisis of <span className="text-red-300">Authenticity</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          In an ocean of infinite generation, human provenance is disappearing. The digital art world faces an existential threat.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Card 1 */}
        <GlassCard 
          glowColor="red" 
          interactive 
          className="!bg-red-950/10 border-red-500/10"
          delay={0.1}
        >
          <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mb-6 text-red-400 group-hover:bg-red-500/20 group-hover:text-red-200 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
            <UserX className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-display font-bold mb-3 text-red-100 group-hover:text-white transition-colors">Identity Theft</h3>
          <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
            AI models scrape your style without consent, mimicking your life's work in seconds. Your visual signature is no longer yours.
          </p>
        </GlassCard>

        {/* Card 2 */}
        <GlassCard 
          glowColor="red" 
          interactive 
          className="!bg-orange-950/10 border-orange-500/10"
          delay={0.2}
        >
          <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-6 text-orange-400 group-hover:bg-orange-500/20 group-hover:text-orange-200 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
            <TrendingDown className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-display font-bold mb-3 text-orange-100 group-hover:text-white transition-colors">Devalued Skill</h3>
          <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
            When "effortless" looks identical to "mastery," the market crashes. True craftsmanship is drowning in low-effort noise.
          </p>
        </GlassCard>

        {/* Card 3 */}
        <GlassCard 
          glowColor="red" 
          interactive 
          className="!bg-red-950/10 border-red-500/10"
          delay={0.3}
        >
          <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mb-6 text-red-400 group-hover:bg-red-500/20 group-hover:text-red-200 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-display font-bold mb-3 text-red-100 group-hover:text-white transition-colors">Trust Collapse</h3>
          <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
            Collectors are skeptical. Platforms are flooded. Without a standard for verification, the digital art economy cannot survive.
          </p>
        </GlassCard>
      </div>
    </section>
  );
};

export default ProblemSection;