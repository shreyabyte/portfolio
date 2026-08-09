import React from 'react';
import {
  GraduationCap,
  MapPin,
  Target,
  Sparkles,
  Lightbulb,
  Compass,
  Briefcase,
  Code2,
  Cpu,
  Binary,
  Cloud,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { personalDetails } from '../data/portfolioData';
import { ThemeMode } from '../types';

interface AboutProps {
  theme: ThemeMode;
}

export const About: React.FC<AboutProps> = ({ theme }) => {
  const renderFactIcon = (iconName: string) => {
    switch (iconName) {
      case 'MapPin':
        return <MapPin className="w-4 h-4 text-[#CCFF00]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-4 h-4 text-[#CCFF00]" />;
      case 'Briefcase':
        return <Briefcase className="w-4 h-4 text-[#CCFF00]" />;
      case 'Compass':
        return <Compass className="w-4 h-4 text-[#CCFF00]" />;
      default:
        return <Sparkles className="w-4 h-4 text-[#CCFF00]" />;
    }
  };

  const renderInterestIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5 text-[#CCFF00]" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-[#CCFF00]" />;
      case 'Binary':
        return <Binary className="w-5 h-5 text-[#CCFF00]" />;
      case 'Cloud':
        return <Cloud className="w-5 h-5 text-[#CCFF00]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#CCFF00]" />;
      default:
        return <Code2 className="w-5 h-5 text-[#CCFF00]" />;
    }
  };

  return (
    <section id="about" className="py-16 md:py-24 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 text-[10px] font-mono font-bold tracking-[0.2em] uppercase bg-black text-[#CCFF00] border border-[#CCFF00]/40">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get To Know Me</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-black'
          }`}>
            About Me
          </h2>
          <p className={`text-base font-serif italic text-[#CCFF00]`}>
            Building practical applications, solving algorithmic challenges, and exploring modern tech.
          </p>
        </div>

        {/* Top Grid: Bio & Quick Facts */}
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Main Bio Text (Col 7) */}
          <div className={`lg:col-span-7 p-6 sm:p-8 border space-y-6 ${
            theme === 'dark'
              ? 'bg-[#080808] border-white/10 text-white/80'
              : 'bg-white border-black/10 text-black/80'
          }`}>
            <h3 className={`text-xl font-bold font-mono tracking-tight uppercase border-b border-white/10 pb-3 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
              Who I Am
            </h3>
            
            <p className="text-base leading-relaxed">
              {personalDetails.aboutText}
            </p>

            <div className="pt-2">
              <h4 className={`text-xs font-mono font-bold uppercase tracking-[0.2em] mb-3 flex items-center gap-2 text-[#CCFF00]`}>
                <Target className="w-4 h-4" />
                <span>Current Focus Areas</span>
              </h4>

              <div className="flex flex-wrap gap-2">
                {personalDetails.currentFocus.map((focus, index) => (
                  <span
                    key={index}
                    className={`px-3 py-1.5 text-xs font-mono border transition-all flex items-center gap-1.5 ${
                      theme === 'dark'
                        ? 'bg-black border-white/20 text-white hover:border-[#CCFF00] hover:text-[#CCFF00]'
                        : 'bg-white border-black/20 text-black hover:border-black'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#CCFF00] shrink-0" />
                    <span>{focus}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Facts Card (Col 5) */}
          <div className="lg:col-span-5 space-y-4">
            <div className={`p-6 border ${
              theme === 'dark'
                ? 'bg-[#080808] border-white/10'
                : 'bg-white border-black/10'
            }`}>
              <h3 className={`text-sm font-mono font-bold uppercase tracking-widest mb-4 flex items-center gap-2 text-[#CCFF00]`}>
                <Lightbulb className="w-4 h-4" />
                <span>Quick Facts</span>
              </h3>

              <div className="space-y-3">
                {personalDetails.quickFacts.map((fact, index) => (
                  <div
                    key={index}
                    className={`p-3 border flex items-center gap-3 transition-colors ${
                      theme === 'dark'
                        ? 'bg-black border-white/10 hover:border-[#CCFF00]/40'
                        : 'bg-[#F4F4F0] border-black/10'
                    }`}
                  >
                    <div className="p-2 border border-[#CCFF00] bg-black text-[#CCFF00] shrink-0">
                      {renderFactIcon(fact.iconName)}
                    </div>
                    <div>
                      <p className={`text-[10px] font-mono uppercase tracking-wider ${
                        theme === 'dark' ? 'text-white/50' : 'text-black/50'
                      }`}>
                        {fact.label}
                      </p>
                      <p className={`text-xs font-bold font-mono ${
                        theme === 'dark' ? 'text-white' : 'text-black'
                      }`}>
                        {fact.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Callout */}
            <div className={`p-5 border flex items-start gap-3.5 ${
              theme === 'dark'
                ? 'bg-[#080808] border-[#CCFF00]/30 text-white'
                : 'bg-white border-black text-black'
            }`}>
              <GraduationCap className="w-6 h-6 text-[#CCFF00] shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed">
                <p className="font-bold font-mono uppercase text-xs text-[#CCFF00] mb-0.5">
                  IGDTUW '29 (25-29) - B.Tech IT
                </p>
                Pursuing Information Technology at Indira Gandhi Delhi Technical University for Women (Delhi, India). Focused on computer science fundamentals, DSA, and modern web architectures.
              </div>
            </div>
          </div>

        </div>

        {/* Interests Cards Section */}
        <div>
          <h3 className={`text-sm font-mono font-bold uppercase tracking-widest mb-6 flex items-center gap-2 text-[#CCFF00]`}>
            <Compass className="w-4 h-4" />
            <span>Tech Interests & Passion Domains</span>
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {personalDetails.interests.map((item, idx) => (
              <div
                key={idx}
                className={`p-5 border transition-all duration-300 hover:-translate-y-1 ${
                  theme === 'dark'
                    ? 'bg-[#080808] border-white/10 hover:border-[#CCFF00] hover:bg-black'
                    : 'bg-white border-black/10 hover:border-black'
                }`}
              >
                <div className="p-2 w-fit border border-[#CCFF00] bg-black text-[#CCFF00] mb-3">
                  {renderInterestIcon(item.iconName)}
                </div>
                <h4 className={`text-base font-bold mb-1.5 ${
                  theme === 'dark' ? 'text-white' : 'text-black'
                }`}>
                  {item.title}
                </h4>
                <p className={`text-xs leading-relaxed ${
                  theme === 'dark' ? 'text-white/60' : 'text-black/60'
                }`}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
