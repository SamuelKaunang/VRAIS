import React from 'react';
import { ShieldCheck, Twitter, Github, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-black/40 backdrop-blur-xl pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 flex items-center justify-center rounded bg-lilac/20 border border-lilac/50">
                <ShieldCheck className="w-4 h-4 text-lilac" />
              </div>
              <span className="font-display font-bold text-xl text-white">VRAIS</span>
            </div>
            <p className="text-gray-400 text-sm max-w-sm">
              Protecting the soul of creativity in the age of artificial intelligence. Built for artists, collectors, and platforms who value truth.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="hover:text-lilac cursor-pointer transition-colors">Download Plugin</li>
              <li className="hover:text-lilac cursor-pointer transition-colors">Verify File</li>
              <li className="hover:text-lilac cursor-pointer transition-colors">API Docs</li>
              <li className="hover:text-lilac cursor-pointer transition-colors">Pricing</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="hover:text-lilac cursor-pointer transition-colors">Manifesto</li>
              <li className="hover:text-lilac cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-lilac cursor-pointer transition-colors">Contact</li>
              <li className="hover:text-lilac cursor-pointer transition-colors">Privacy Policy</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">© 2024 VRAIS Inc. All rights reserved.</p>
          
          <div className="flex gap-4">
            <Twitter className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
            <Github className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
            <Linkedin className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;