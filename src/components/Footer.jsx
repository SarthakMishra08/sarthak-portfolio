import React from 'react';
import { ChevronUp, Github, Linkedin } from 'lucide-react';
import { personalData } from '../data/portfolioData';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-slate-800/80 relative bg-[#060912]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 p-[1px]">
              <div className="w-full h-full bg-[#090d16] rounded-lg flex items-center justify-center">
                <span className="font-mono font-bold text-xs text-cyan-400">SM</span>
              </div>
            </div>
            <div>
              <p className="text-sm font-bold text-white tracking-tight">
                {personalData.name}
              </p>
              <p className="text-xs text-slate-400">
                B.Tech Computer Science & Engineering • MANIT Bhopal
              </p>
            </div>
          </div>

          {/* Center Info & Social Links */}
          <div className="flex flex-col items-center md:items-start text-xs text-slate-400 gap-2">
            <div className="flex items-center gap-4">
              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <span className="text-slate-700">•</span>
              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <span className="text-slate-700">•</span>
              <a
                href={`mailto:${personalData.email}`}
                className="text-slate-400 hover:text-cyan-400 transition-colors font-mono text-[11px]"
              >
                {personalData.email}
              </a>
            </div>
            <p className="text-slate-500 text-[11px]">
              © {new Date().getFullYear()} {personalData.name}. All rights reserved.
            </p>
          </div>

          {/* Right: Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-400 text-xs font-medium transition-all group"
          >
            <span>Back to top</span>
            <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
