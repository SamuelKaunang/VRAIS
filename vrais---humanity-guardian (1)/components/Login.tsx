import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, Lock, Mail, ChevronLeft, Github, Command } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
  onRegisterClick: () => void;
  onBack: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onRegisterClick, onBack }) => {
  return (
    <div className="flex min-h-screen w-full bg-[#02010a] relative overflow-hidden">
      
      {/* --- Left Side: The Eye Candy (Visual) --- */}
      <div className="hidden lg:flex w-1/2 relative bg-[#020617] items-center justify-center overflow-hidden border-r border-white/5">
        {/* Ambient Background */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-lilac/10 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-mint/5 blur-[150px] rounded-full mix-blend-screen" />

        {/* 3D Glass Prism Animation */}
        <div className="relative z-10 w-full h-full flex flex-col justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative w-80 h-80"
          >
             {/* Rotating Layers */}
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
               className="absolute inset-0 rounded-[3rem] border border-white/10 bg-white/[0.02] backdrop-blur-sm shadow-[0_0_50px_rgba(0,0,0,0.5)]"
               style={{ transform: 'rotateX(20deg) rotateY(20deg)' }}
             />
             <motion.div 
               animate={{ rotate: -360 }}
               transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
               className="absolute inset-8 rounded-[2.5rem] border border-lilac/20 bg-lilac/[0.02] backdrop-blur-md shadow-[0_0_30px_rgba(216,180,254,0.1)]"
             />
             <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-20 rounded-[2rem] bg-gradient-to-br from-lilac/20 to-mint/20 blur-xl opacity-50"
             />
             <div className="absolute inset-0 flex items-center justify-center">
                <ShieldCheck className="w-24 h-24 text-white/80 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
             </div>
          </motion.div>

          {/* Text Overlay */}
          <div className="mt-16 text-center z-20 px-12">
            <h1 className="text-4xl font-display font-bold text-white mb-4 leading-tight tracking-tight">
              Protecting the <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-lilac to-mint">Future of Creativity</span>
            </h1>
            <p className="text-gray-400 text-lg font-light">
              Secure your legacy with the VRAIS verification standard.
            </p>
          </div>
        </div>
      </div>

      {/* --- Right Side: The Action (Form) --- */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-6 sm:p-12 relative z-20">
        
        {/* Back Button */}
        <motion.button 
          onClick={onBack}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-8 left-8 flex items-center gap-2 text-gray-500 hover:text-white transition-colors group"
        >
          <div className="p-2 rounded-full border border-white/5 bg-white/5 group-hover:bg-white/10 transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </div>
          <span className="text-sm font-medium">Back to Home</span>
        </motion.button>

        {/* Form Container - "Glass Box" */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-md p-8 rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/10 shadow-[0_0_100px_-20px_rgba(0,0,0,0.5)]"
        >
          <div className="mb-8">
            <h2 className="text-3xl font-display font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-gray-400">Enter your credentials to access the command center.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            {/* Email Input */}
            <div className="group relative">
              <label className="text-xs font-medium text-gray-500 ml-1 mb-1.5 block group-focus-within:text-lilac transition-colors">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-white transition-colors" />
                <input 
                  type="email" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-lilac/50 focus:bg-white/10 focus:shadow-[0_0_20px_-5px_rgba(216,180,254,0.3)] transition-all duration-300"
                  placeholder="artist@vrais.io"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="group relative">
              <div className="flex justify-between items-center mb-1.5 ml-1">
                <label className="text-xs font-medium text-gray-500 group-focus-within:text-lilac transition-colors">Password</label>
                <a href="#" className="text-xs text-mint hover:text-white transition-colors">Forgot Password?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-white transition-colors" />
                <input 
                  type="password" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-lilac/50 focus:bg-white/10 focus:shadow-[0_0_20px_-5px_rgba(216,180,254,0.3)] transition-all duration-300"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Primary Button */}
            <button 
              type="submit"
              className="w-full group relative py-4 rounded-xl overflow-hidden font-bold text-deep shadow-[0_0_20px_-5px_rgba(216,180,254,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-lilac to-mint transition-transform group-hover:scale-105 duration-500" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              <span className="relative flex items-center justify-center gap-2">
                Sign In <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[#0b0c15] px-2 text-gray-500">Or continue with</span>
            </div>
          </div>

          {/* Social Auth */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-sm text-gray-300 hover:text-white">
              <Github className="w-4 h-4" /> Github
            </button>
            <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-sm text-gray-300 hover:text-white">
              <Command className="w-4 h-4" /> SSO
            </button>
          </div>

          {/* Toggle Link */}
          <div className="mt-8 text-center">
             <p className="text-sm text-gray-500">
               Don't have an account?{' '}
               <button onClick={onRegisterClick} className="text-mint font-medium hover:text-white transition-colors hover:underline decoration-mint/50 underline-offset-4">
                 Sign Up
               </button>
             </p>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

export default Login;