import React from 'react';
import { 
  GraduationCap, 
  MapPin, 
  ArrowRight, 
  Sparkles, 
  Code2, 
  Terminal, 
  Award, 
  CheckCircle2, 
  Download, 
  Mail 
} from 'lucide-react';
import { personalData } from '../data/portfolioData';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden">
      {/* Background Decorative Gradients and Grid */}
      <div className="absolute inset-0 subtle-grid opacity-25 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Bio & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-xs font-medium text-cyan-300 shadow-sm shadow-cyan-500/10 mb-6 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono">First Year B.Tech CSE</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300 font-sans">MANIT Bhopal</span>
            </div>

            {/* Main Name Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-4">
              Hello, I'm <br className="hidden sm:inline" />
              <span className="gradient-text font-black">
                {personalData.name}
              </span>
            </h1>

            {/* Professional Tagline */}
            <div className="flex items-center gap-2 text-lg sm:text-xl font-semibold text-cyan-400 mb-6">
              <Code2 className="w-5 h-5 text-indigo-400" />
              <span>{personalData.tagline}</span>
            </div>

            {/* Bio intro */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
              Passionate Computer Science undergraduate at <strong className="text-white font-semibold">MANIT Bhopal</strong>, 
              focusing on software development, algorithmic problem solving, and modern web architectures. 
              Dedicated to learning by building real-world projects and competing in hackathons.
            </p>

            {/* Key Information Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-xl mb-8">
              <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                  <span>College</span>
                </div>
                <div className="font-bold text-white text-sm">MANIT Bhopal</div>
                <div className="text-[11px] text-slate-500">Institute of Nat'l Importance</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Academic Batch</span>
                </div>
                <div className="font-bold text-white text-sm">2026 – 2030</div>
                <div className="text-[11px] text-slate-500">1st Year CSE</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 backdrop-blur-sm col-span-2 sm:col-span-1">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <Award className="w-3.5 h-3.5 text-purple-400" />
                  <span>Academic Distinction</span>
                </div>
                <div className="font-bold text-white text-sm">93.6% (10th)</div>
                <div className="text-[11px] text-slate-500">77% in 12th PCM</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:opacity-95 transition-all transform active:scale-95"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 hover:border-cyan-500/50 shadow-sm transition-all"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact Sarthak</span>
              </a>

              <a
                href="#education"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-medium text-xs text-slate-400 hover:text-slate-200 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>Explore Education & Journey</span>
              </a>
            </div>
          </div>

          {/* Right Column: Authentic Profile Photograph */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group max-w-sm sm:max-w-md w-full">
              
              {/* Outer Radiant Glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-cyan-500/40 via-indigo-600/30 to-purple-600/40 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-700" />

              {/* Main Portrait Card Container */}
              <div className="relative rounded-3xl bg-[#0b1222] border border-cyan-500/30 p-2 sm:p-3 shadow-2xl shadow-cyan-950/50 transition-all duration-500 group-hover:border-cyan-400/60 group-hover:-translate-y-1">
                
                {/* 4:5 Aspect Ratio Photo Container */}
                <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-slate-950">
                  <img
                    src={profileImg}
                    alt="Sarthak Mishra in front of MANIT Bhopal building"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="eager"
                  />
                  
                  {/* Subtle Gradient Overlay to ensure crisp contrast at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070b14]/85 via-transparent to-transparent pointer-events-none" />

                  {/* Overlaid Caption Pill at Bottom of Photo */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-900/90 backdrop-blur-md border border-white/10 shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-white font-bold text-sm tracking-tight flex items-center gap-1.5">
                          <span>Sarthak Mishra</span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                        </div>
                        <div className="text-[11px] text-slate-300 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-cyan-400" />
                          <span>MANIT Bhopal Campus</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                        B.Tech '30
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Info Tag 1: Top-Right */}
                <div className="absolute -top-3 -right-3 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/95 border border-indigo-500/40 text-indigo-300 text-xs font-semibold shadow-xl backdrop-blur-md">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Aspiring Developer</span>
                </div>

                {/* Floating Info Tag 2: Bottom-Left */}
                <div className="absolute -bottom-3 -left-3 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/95 border border-cyan-500/40 text-cyan-300 text-xs font-semibold shadow-xl backdrop-blur-md">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span>C • Python • Web</span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
