import React from 'react';
import { 
  Code2, 
  Terminal, 
  FileCode, 
  Globe, 
  Palette, 
  Zap, 
  CheckCircle, 
  Sparkles, 
  BookOpen, 
  Layers 
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';

const iconMap = {
  Terminal: Terminal,
  FileCode: FileCode,
  Globe: Globe,
  Palette: Palette,
  Zap: Zap,
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 relative bg-[#090d18]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-400 mb-3 font-mono">
            <Code2 className="w-3.5 h-3.5" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl text-sm sm:text-base">
            Honest, authentic technical foundation. Explicitly separating technologies currently mastered from those actively in progress.
          </p>
        </div>

        {/* Section 1: Known Technologies */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-6 w-1 rounded-full bg-cyan-400" />
            <h3 className="text-xl font-bold text-white tracking-tight">
              Established Foundation
            </h3>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400">
              4 Core Technologies
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillsData.established.map((skill, index) => {
              const IconComponent = iconMap[skill.iconName] || Code2;
              return (
                <div
                  key={skill.name}
                  className="glass-card p-6 rounded-2xl flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Subtle hover gradient backdrop */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                  <div>
                    {/* Header: Icon & Category */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 group-hover:text-cyan-300 group-hover:border-cyan-500/40 group-hover:scale-105 transition-all shadow-inner">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${skill.badgeColor}`}>
                        {skill.level}
                      </span>
                    </div>

                    {/* Skill Title */}
                    <h4 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                      {skill.name}
                    </h4>

                    {/* Category Label */}
                    <p className="text-xs text-slate-400 font-mono mb-3">
                      {skill.category}
                    </p>

                    {/* Description */}
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>

                  {/* Status footer */}
                  <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] text-cyan-400/90 font-medium">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Applied in coursework & projects</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Currently Learning */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-6 w-1 rounded-full bg-amber-400" />
            <h3 className="text-xl font-bold text-white tracking-tight">
              Currently Learning
            </h3>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-amber-950/80 border border-amber-500/30 text-amber-300 animate-pulse">
              Active Focus
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
            {skillsData.inProgress.map((skill) => {
              const IconComponent = iconMap[skill.iconName] || Zap;
              return (
                <div
                  key={skill.name}
                  className="glass-panel p-6 sm:p-8 rounded-2xl border-amber-500/30 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 -mr-10 -mt-10 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    
                    {/* Left details */}
                    <div className="md:col-span-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-md">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-xl font-bold text-white">
                              {skill.name}
                            </h4>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                              {skill.status}
                            </span>
                          </div>
                          <p className="text-xs text-amber-300/80 font-mono">
                            {skill.category}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-slate-300 leading-relaxed mb-4">
                        {skill.description}
                      </p>

                      <div className="inline-flex items-center gap-2 text-xs text-slate-400 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span>Bridging modern web development with dynamic interactivity</span>
                      </div>
                    </div>

                    {/* Right: Specific topics being learned */}
                    <div className="md:col-span-6 bg-slate-900/60 p-5 rounded-xl border border-slate-800">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                        <BookOpen className="w-4 h-4 text-amber-400" />
                        <span>Current Learning Roadmap</span>
                      </div>
                      <div className="space-y-2.5">
                        {skill.learningPoints.map((point, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                            <span className="w-5 h-5 rounded-md bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 font-mono text-[10px] font-bold">
                              {i + 1}
                            </span>
                            <span className="leading-tight pt-0.5">{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
