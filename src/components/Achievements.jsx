import React from 'react';
import { 
  Award, 
  Trophy, 
  Calendar, 
  Building2, 
  CheckCircle2, 
  Sparkles, 
  Flame, 
  ExternalLink 
} from 'lucide-react';
import { achievementsData } from '../data/portfolioData';

const iconMap = {
  Trophy: Trophy,
  Award: Award,
};

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 relative bg-[#090d18]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-400 mb-3 font-mono">
            <Trophy className="w-3.5 h-3.5" />
            <span>HONORS & COMPETITIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Achievements & <span className="gradient-text">Activities</span>
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl text-sm sm:text-base">
            Active involvement in campus coding contests and national innovation hackathons.
          </p>
        </div>

        {/* Grid for Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {achievementsData.map((item) => {
            const IconComponent = iconMap[item.iconName] || Trophy;

            return (
              <div
                key={item.id}
                className="glass-panel p-6 sm:p-8 rounded-2xl flex flex-col justify-between relative group overflow-hidden border-slate-800 hover:border-cyan-500/40 transition-all duration-300"
              >
                {/* Glow backdrop on hover */}
                <div className="absolute top-0 right-0 -mr-12 -mt-12 w-40 h-40 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-full blur-2xl group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div>
                  {/* Top Bar: Icon & Category */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 group-hover:text-cyan-300 group-hover:scale-105 group-hover:border-cyan-500/40 transition-all shadow-inner">
                      <IconComponent className="w-6 h-6" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-800/80 border border-slate-700 text-slate-300">
                        {item.year}
                      </span>
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-medium mb-4">
                    <Building2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.organization}</span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Key Takeaways */}
                  <div className="space-y-2 pt-4 border-t border-slate-800/80">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Key Highlights & Learnings:
                    </div>
                    {item.takeaways.map((takeaway, tIdx) => (
                      <div key={tIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{takeaway}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer badge */}
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-amber-400" />
                    <span>Active Engagement</span>
                  </span>
                  <span className="text-cyan-400 font-mono font-medium">
                    Verified Activity
                  </span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
