import React from 'react';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Award, 
  CheckCircle2, 
  Building2, 
  Sparkles, 
  BookMarked 
} from 'lucide-react';
import { educationData } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-400 mb-3 font-mono">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC TRAJECTORY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & <span className="gradient-text">Qualifications</span>
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl text-sm sm:text-base">
            Academic foundation from secondary schooling with high distinction to premier technical education at MANIT Bhopal.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Central Line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-500 via-indigo-500 to-purple-600 transform md:-translate-x-1/2 opacity-30 pointer-events-none" />

          <div className="space-y-12">
            {educationData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Glowing Node */}
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center z-10 shadow-lg shadow-cyan-500/30 mt-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  </div>

                  {/* Spacer for Desktop Alternate sides */}
                  <div className="hidden md:block w-1/2" />

                  {/* Content Card */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-10' : 'md:pl-10'}`}>
                    <div className={`glass-card p-6 rounded-2xl relative border ${
                      item.isCurrent ? 'border-cyan-500/40 shadow-lg shadow-cyan-500/10' : 'border-slate-800'
                    }`}>
                      
                      {/* Top Badges */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 flex items-center gap-1.5 font-semibold">
                          <Calendar className="w-3 h-3" />
                          <span>{item.period}</span>
                        </span>

                        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-md border ${
                          item.isCurrent
                            ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-300'
                            : 'bg-purple-950/70 border-purple-500/40 text-purple-300'
                        }`}>
                          {item.statusBadge}
                        </span>
                      </div>

                      {/* Degree & Field */}
                      <h3 className="text-lg font-bold text-white mb-1">
                        {item.degree}
                      </h3>
                      <div className="text-sm font-semibold text-cyan-400 mb-2">
                        {item.branch}
                      </div>

                      {/* Institution & Location */}
                      <div className="flex items-center gap-2 text-xs text-slate-300 font-medium mb-4">
                        <Building2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span>{item.institution}</span>
                      </div>

                      {/* Highlights */}
                      <div className="space-y-2 pt-3 border-t border-slate-800/80 text-xs text-slate-400">
                        {item.highlights.map((h, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400/80 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{h}</span>
                          </div>
                        ))}
                      </div>

                      {/* Special Distinction Pill if score */}
                      {item.score && (
                        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                          <span className="text-slate-400">Final Score:</span>
                          <span className="text-white font-bold bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700">
                            {item.score}
                          </span>
                        </div>
                      )}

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

export default Education;
