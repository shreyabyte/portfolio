import React from 'react';
import { Trophy, Award, Code2, ExternalLink, Flame, CheckCircle2, Star } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';
import { ThemeMode } from '../types';

interface AchievementsProps {
  theme: ThemeMode;
}

export const Achievements: React.FC<AchievementsProps> = ({ theme }) => {
  return (
    <section id="achievements" className="py-16 md:py-24 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 text-[10px] font-mono font-bold tracking-[0.2em] uppercase bg-black text-[#CCFF00] border border-[#CCFF00]/40">
            <Trophy className="w-3.5 h-3.5" />
            <span>Recognition & Growth</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-black'
          }`}>
            Achievements & Certifications
          </h2>
          <p className={`text-base font-serif italic text-[#CCFF00]`}>
            Coding platform ratings, hackathon milestones, open source recognition, and API certifications.
          </p>
        </div>

        {/* LeetCode & Coding Profile Highlight Widget */}
        <div className={`p-6 sm:p-8 border mb-12 relative overflow-hidden ${
          theme === 'dark'
            ? 'bg-[#080808] border-[#CCFF00] text-white'
            : 'bg-black text-white border-black'
        }`}>
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
            
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-widest bg-black text-[#CCFF00] border border-[#CCFF00]">
                <Flame className="w-3.5 h-3.5 fill-[#CCFF00]" />
                <span>Problem Solving & Algorithms</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight text-white">
                LeetCode & HackerRank Competitive Metrics
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                Regularly practicing Data Structures & Algorithms in C++ and Python. Over 50+ solved problems across arrays, dynamic programming, binary search, graphs, and trees on LeetCode and HackerRank.
              </p>
            </div>

            {/* Problem Breakdown Pills */}
            <div className="grid grid-cols-3 gap-3 w-full lg:w-auto">
              <div className="p-3.5 border border-white/20 bg-black text-center">
                <div className="text-[10px] font-mono font-bold text-[#CCFF00] uppercase tracking-widest mb-1">
                  Easy
                </div>
                <div className="text-xl font-black font-mono text-white">25+</div>
                <div className="text-[10px] font-mono text-white/50 mt-0.5">Fundamentals</div>
              </div>

              <div className="p-3.5 border border-white/20 bg-black text-center">
                <div className="text-[10px] font-mono font-bold text-[#CCFF00] uppercase tracking-widest mb-1">
                  Medium
                </div>
                <div className="text-xl font-black font-mono text-white">20+</div>
                <div className="text-[10px] font-mono text-white/50 mt-0.5">Core Patterns</div>
              </div>

              <div className="p-3.5 border border-white/20 bg-black text-center">
                <div className="text-[10px] font-mono font-bold text-[#CCFF00] uppercase tracking-widest mb-1">
                  Hard
                </div>
                <div className="text-xl font-black font-mono text-white">5+</div>
                <div className="text-[10px] font-mono text-white/50 mt-0.5">Advanced DP</div>
              </div>
            </div>

          </div>
        </div>

        {/* Achievements Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {achievementsData.map(item => (
            <div
              key={item.id}
              className={`p-6 border transition-all duration-300 hover:-translate-y-1 ${
                theme === 'dark'
                  ? 'bg-[#080808] border-white/10 hover:border-[#CCFF00]/50'
                  : 'bg-white border-black/10 hover:border-black'
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 border border-[#CCFF00] bg-black text-[#CCFF00] shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#CCFF00] block">
                      {item.type} • {item.date}
                    </span>
                    <h3 className={`text-base font-bold ${
                      theme === 'dark' ? 'text-white' : 'text-black'
                    }`}>
                      {item.title}
                    </h3>
                  </div>
                </div>

                {item.badge && (
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 bg-black text-[#CCFF00] border border-[#CCFF00] shrink-0">
                    {item.badge}
                  </span>
                )}
              </div>

              <p className={`text-xs font-mono mb-3 ${
                theme === 'dark' ? 'text-white/70' : 'text-black/70'
              }`}>
                Issued by <span className="font-bold text-[#CCFF00]">{item.organization}</span>
              </p>

              <p className={`text-xs leading-relaxed ${
                theme === 'dark' ? 'text-white/60' : 'text-black/60'
              }`}>
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
