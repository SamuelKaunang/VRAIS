import React, { useState, useEffect } from 'react';
import { ShieldCheck, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onLaunch?: () => void;
  onSignIn?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLaunch, onSignIn }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen ? 'bg-deep/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.location.reload()}>
          <div className="relative w-8 h-8 flex items-center justify-center rounded-lg bg-gradient-to-tr from-lilac to-mint/20 border border-white/10 group-hover:border-mint/50 transition-colors">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white">
            VRAIS
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#problem" className="text-sm text-gray-400 hover:text-white transition-colors">Why VRAIS?</a>
          <a href="#solution" className="text-sm text-gray-400 hover:text-white transition-colors">Technology</a>
          <a href="#pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Pricing</a>
          
          <div className="flex items-center gap-4 ml-4">
            <button 
                onClick={onSignIn}
                className="text-sm font-medium text-white hover:text-lilac transition-colors"
            >
                Sign In
            </button>
            
            <button 
                onClick={onLaunch}
                className="group relative px-6 py-2.5 rounded-full overflow-hidden bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
            >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-lilac/20 to-mint/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative text-sm font-medium text-white flex items-center gap-2">
                Launch App
                </span>
            </button>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-deep/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              <a href="#problem" onClick={() => setMobileMenuOpen(false)} className="text-lg text-gray-300">Why VRAIS?</a>
              <a href="#solution" onClick={() => setMobileMenuOpen(false)} className="text-lg text-gray-300">Technology</a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="text-lg text-gray-300">Pricing</a>
              <div className="h-px bg-white/10 my-2" />
              <button onClick={() => { setMobileMenuOpen(false); onSignIn && onSignIn(); }} className="w-full py-3 text-center rounded-xl border border-white/10 bg-white/5 text-white font-bold mb-2">
                Sign In
              </button>
              <button onClick={() => { setMobileMenuOpen(false); onLaunch && onLaunch(); }} className="w-full py-3 rounded-xl bg-gradient-to-r from-lilac to-mint text-deep font-bold">
                Launch App
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;