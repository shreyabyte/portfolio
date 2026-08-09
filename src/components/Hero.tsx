import React from 'react';
import { Github, Linkedin, Mail, FileText, MapPin, Sparkles, ArrowRight, Code2, Cpu, CheckCircle2 } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';
import { ThemeMode } from '../types';

interface HeroProps {
  theme: ThemeMode;
  openResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ theme, openResumeModal }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background radial ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 radial-glow pointer-events-none opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Details (Col 7) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[10px] font-bold tracking-widest uppercase border ${
                theme === 'dark'
                  ? 'bg-black border-white/20 text-white/80'
                  : 'bg-white border-black/20 text-black/80'
              }`}>
                <MapPin className="w-3.5 h-3.5 text-[#CCFF00]" />
                {personalDetails.location}
              </span>

              {personalDetails.openToInternships && (
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[10px] font-bold tracking-widest uppercase border ${
                  theme === 'dark'
                    ? 'bg-black border-[#CCFF00]/40 text-[#CCFF00]'
                    : 'bg-black border-black text-[#CCFF00]'
                }`}>
                  <span className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse" />
                  Open to Internship Opportunities
                </span>
              )}
            </div>

            {/* Name & Headline */}
            <div className="space-y-2">
              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight ${
                theme === 'dark' ? 'text-white' : 'text-black'
              }`}>
                Hi, I'm{' '}
                <span className="text-[#CCFF00] underline underline-offset-8 decoration-2 decoration-[#CCFF00]/50">
                  {personalDetails.name}
                </span>
              </h1>
              <p className={`text-lg sm:text-xl font-medium ${
                theme === 'dark' ? 'text-white/80' : 'text-black/80'
              }`}>
                {personalDetails.role} at <span className="font-bold text-[#CCFF00]">{personalDetails.college}</span>
              </p>
            </div>

            {/* Signature Tagline */}
            <div className={`p-4 border relative overflow-hidden ${
              theme === 'dark'
                ? 'bg-[#080808] border-white/10 text-white'
                : 'bg-white border-black/10 text-black'
            }`}>
              <div className="absolute top-0 left-0 bottom-0 w-1 bg-[#CCFF00]" />
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#CCFF00] font-bold mb-1">
                Personal Philosophy
              </p>
              <p className="text-base sm:text-xl font-serif italic text-[#CCFF00]">
                "{personalDetails.tagline}"
              </p>
            </div>

            {/* Intro text */}
            <p className={`text-base sm:text-lg leading-relaxed ${
              theme === 'dark' ? 'text-white/70' : 'text-black/70'
            }`}>
              {personalDetails.bio}
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-mono font-bold uppercase tracking-widest text-black bg-[#CCFF00] hover:bg-white transition-all border border-[#CCFF00] active:scale-95 cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-mono font-bold uppercase tracking-widest transition-all border cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-black border-white/20 text-white hover:border-[#CCFF00] hover:text-[#CCFF00]'
                    : 'bg-white border-black/20 text-black hover:border-black'
                }`}
              >
                <Mail className="w-4 h-4 text-[#CCFF00]" />
                <span>Contact Me</span>
              </button>

              <button
                onClick={openResumeModal}
                className={`inline-flex items-center gap-2 px-4 py-3 text-xs font-mono font-bold uppercase tracking-widest transition-all border cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-black border-white/20 text-[#CCFF00] hover:border-[#CCFF00]'
                    : 'bg-white border-black/20 text-black hover:border-black'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Resume</span>
              </button>

              {/* Social links */}
              <div className="flex items-center gap-2 pl-2 border-l border-white/10">
                <a
                  href={personalDetails.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className={`p-3 border transition-all ${
                    theme === 'dark'
                      ? 'bg-black border-white/20 text-white hover:border-[#CCFF00] hover:text-[#CCFF00]'
                      : 'bg-white border-black/20 text-black hover:border-black'
                  }`}
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href={personalDetails.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className={`p-3 border transition-all ${
                    theme === 'dark'
                      ? 'bg-black border-white/20 text-white hover:border-[#CCFF00] hover:text-[#CCFF00]'
                      : 'bg-white border-black/20 text-black hover:border-black'
                  }`}
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Key Tech Badges Bar */}
            <div className="pt-2">
              <p className={`text-[10px] font-mono font-bold uppercase tracking-[0.2em] mb-2.5 ${
                theme === 'dark' ? 'text-white/50' : 'text-black/50'
              }`}>
                Core Technical Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {['C++', 'Data Structures', 'React.js', 'TypeScript', 'Node.js', 'Express', 'Tailwind CSS', 'SQL / MongoDB', 'Git'].map(tech => (
                  <span
                    key={tech}
                    className={`px-2.5 py-1 text-xs font-mono border ${
                      theme === 'dark'
                        ? 'bg-black border-white/10 text-white/80 hover:border-[#CCFF00]/50 hover:text-[#CCFF00]'
                        : 'bg-white border-black/10 text-black/80 hover:border-black'
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Cards Showcase (Col 5) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Developer Code Snapshot Card */}
            <div className={`p-5 border shadow-2xl transition-all relative overflow-hidden ${
              theme === 'dark'
                ? 'bg-[#080808] border-white/10 text-white'
                : 'bg-black text-white border-black'
            }`}>
              {/* Window Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00]" />
                  <span className="ml-2 text-xs font-mono text-white/50">developer.ts</span>
                </div>
                <Code2 className="w-4 h-4 text-[#CCFF00]" />
              </div>

              {/* Code Snippet */}
              <pre className="text-xs font-mono text-white/80 leading-relaxed overflow-x-auto">
                <code>
                  <span className="text-[#CCFF00]">const</span> developer = &#123;{'\n'}
                  {'  '}name: <span className="text-[#CCFF00]">"{personalDetails.name}"</span>,{'\n'}
                  {'  '}college: <span className="text-white">"IGDTUW Delhi"</span>,{'\n'}
                  {'  '}branch: <span className="text-white">"Information Tech"</span>,{'\n'}
                  {'  '}focus: [<span className="text-[#CCFF00]">"DSA"</span>, <span className="text-[#CCFF00]">"FullStack"</span>, <span className="text-[#CCFF00]">"AI"</span>],{'\n'}
                  {'  '}motto: <span className="text-white/80">"{personalDetails.tagline}"</span>,{'\n'}
                  {'  '}status: <span className="text-[#CCFF00]">"Open for Internships"</span>{'\n'}
                  &#125;;
                </code>
              </pre>
            </div>

            {/* Quick Stat Highlights Grid */}
            <div className="grid grid-cols-2 gap-3">
              {personalDetails.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className={`p-4 border transition-all ${
                    theme === 'dark'
                      ? 'bg-[#080808] border-white/10 hover:border-[#CCFF00]/50'
                      : 'bg-white border-black/10 hover:border-black'
                  }`}
                >
                  <div className="text-2xl font-black font-mono text-[#CCFF00]">
                    {stat.value}
                  </div>
                  <div className={`text-xs font-bold mt-0.5 ${
                    theme === 'dark' ? 'text-white' : 'text-black'
                  }`}>
                    {stat.label}
                  </div>
                  <div className={`text-[10px] font-mono mt-0.5 ${
                    theme === 'dark' ? 'text-white/50' : 'text-black/50'
                  }`}>
                    {stat.subtext}
                  </div>
                </div>
              ))}
            </div>

            {/* Open Source Callout */}
            <div className={`p-4 border flex items-center gap-3 ${
              theme === 'dark'
                ? 'bg-[#080808] border-white/10'
                : 'bg-white border-black/10'
            }`}>
              <div className="p-2 border border-[#CCFF00] bg-black text-[#CCFF00] shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <p className={`font-bold uppercase tracking-wider font-mono text-[11px] ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                  Open Source Enthusiast
                </p>
                <p className={`text-[11px] ${theme === 'dark' ? 'text-white/60' : 'text-black/60'}`}>
                  Actively contributing to community codebases & developer tools.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
