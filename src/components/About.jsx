import React from 'react';
import { 
  User, 
  Lightbulb, 
  Target, 
  Compass, 
  GraduationCap, 
  Code, 
  Rocket, 
  Building2 
} from 'lucide-react';
import { personalData } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-400 mb-3 font-mono">
            <User className="w-3.5 h-3.5" />
            <span>DISCOVER MY STORY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About <span className="gradient-text">Sarthak Mishra</span>
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl text-sm sm:text-base">
            First-year Computer Science undergraduate at Maulana Azad National Institute of Technology, Bhopal.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main About Prose Card */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-6 text-cyan-400 font-semibold text-sm">
                <Compass className="w-4 h-4" />
                <span>MY PHILOSOPHY & OBJECTIVES</span>
              </div>
              <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
                {personalData.about.map((paragraph, index) => (
                  <p key={index} className="text-slate-300">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Core Pillars */}
            <div className="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-2">
                  <Code className="w-4 h-4" />
                </div>
                <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-1">Learn by Building</h4>
                <p className="text-[11px] text-slate-400">Transforming conceptual theory into functioning code.</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-2">
                  <Rocket className="w-4 h-4" />
                </div>
                <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-1">Hackathons</h4>
                <p className="text-[11px] text-slate-400">Competitive programming and fast-paced ideation.</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 mb-2">
                  <Target className="w-4 h-4" />
                </div>
                <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-1">Continuous Growth</h4>
                <p className="text-[11px] text-slate-400">Iteratively refining technical depth and problem solving.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Academic & Institution Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* MANIT Bhopal Focus Card */}
            <div className="glass-panel p-6 sm:p-7 rounded-2xl relative overflow-hidden flex-1 border-cyan-500/20">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-36 h-36 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md shadow-cyan-500/20">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">MANIT Bhopal</h3>
                  <p className="text-xs text-cyan-400 font-medium">Maulana Azad National Institute of Technology</p>
                </div>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                Pursuing a four-year B.Tech degree in Computer Science and Engineering at an Institute of National Importance. 
                Developing high-performance foundational knowledge in computing logic, mathematics, and data structures.
              </p>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs py-2 px-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400">Branch</span>
                  <span className="text-white font-semibold">Computer Science & Eng. (CSE)</span>
                </div>
                <div className="flex items-center justify-between text-xs py-2 px-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400">Academic Year</span>
                  <span className="text-cyan-400 font-semibold font-mono">1st Year (Batch 2026–2030)</span>
                </div>
                <div className="flex items-center justify-between text-xs py-2 px-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400">Location</span>
                  <span className="text-slate-200">Bhopal, Madhya Pradesh, India</span>
                </div>
                <div className="flex items-center justify-between text-xs py-2 px-3 rounded-lg bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400">Graduation</span>
                  <span className="text-purple-400 font-mono font-semibold">2030</span>
                </div>
              </div>
            </div>

            {/* Quick Quote Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-slate-900/60 to-slate-900/40 border border-indigo-500/20 backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs sm:text-sm text-slate-300 italic">
                    "I believe that true engineering excellence comes from building hands-on systems, failing fast, learning deeply, and constantly expanding boundaries."
                  </p>
                  <p className="text-[11px] font-mono text-cyan-400 mt-2 font-medium">
                    — Sarthak Mishra
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
