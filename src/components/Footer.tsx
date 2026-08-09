import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';
import { ThemeMode } from '../types';

interface FooterProps {
  theme: ThemeMode;
}

export const Footer: React.FC<FooterProps> = ({ theme }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-white/10 py-12 relative bg-[#050505] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid md:grid-cols-12 gap-8 items-center pb-8 border-b border-white/10">
          
          {/* Left Brand & Tagline */}
          <div className="md:col-span-6 space-y-2">
            <h3 className="text-xl font-black text-white tracking-tight uppercase">
              {personalDetails.name}
            </h3>
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#CCFF00]">
              B.Tech IT Student @ {personalDetails.college}
            </p>
            <p className="text-xs font-serif italic text-white/60">
              "{personalDetails.tagline}"
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <div className="flex flex-wrap gap-4 text-xs font-mono font-bold uppercase tracking-widest">
              {['home', 'about', 'skills', 'projects', 'education', 'achievements', 'contact'].map(sec => (
                <button
                  key={sec}
                  onClick={() => scrollToSection(sec)}
                  className="hover:text-[#CCFF00] transition-colors text-[11px] cursor-pointer"
                >
                  {sec}
                </button>
              ))}
            </div>
          </div>

          {/* Right Socials & Back to top */}
          <div className="md:col-span-2 flex items-center justify-start md:justify-end gap-3">
            <a
              href={personalDetails.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 border border-white/20 bg-black text-white hover:border-[#CCFF00] hover:text-[#CCFF00] transition-all"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={personalDetails.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 border border-white/20 bg-black text-white hover:border-[#CCFF00] hover:text-[#CCFF00] transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              title="Scroll to top"
              className="p-2.5 bg-[#CCFF00] text-black border border-[#CCFF00] hover:bg-white transition-all cursor-pointer font-bold"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Copyright bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-white/50 gap-2">
          <p>© {new Date().getFullYear()} Shreya Gupta. Built with React & Tailwind CSS.</p>
          <p className="flex items-center gap-1 text-[11px] font-mono text-[#CCFF00]">
            <span>Designed for IGDTUW & Software Engineering Community</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
