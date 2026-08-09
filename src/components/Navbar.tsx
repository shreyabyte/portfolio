import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, FileText, Sparkles, ArrowUpRight } from 'lucide-react';
import { ThemeMode } from '../types';

interface NavbarProps {
  theme: ThemeMode;
  toggleTheme: () => void;
  openResumeModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme, openResumeModal }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          const sectionTop = section.offsetTop;
          if (scrollPosition >= sectionTop) {
            setActiveSection(navLinks[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? theme === 'dark'
            ? 'bg-[#050505]/90 backdrop-blur-md border-b border-white/10 shadow-2xl'
            : 'bg-[#F4F4F0]/90 backdrop-blur-md border-b border-black/10 shadow-sm'
          : 'bg-transparent py-2'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-9 h-9 border border-[#CCFF00] flex items-center justify-center font-mono font-bold text-xs tracking-widest text-[#CCFF00] bg-black group-hover:bg-[#CCFF00] group-hover:text-black transition-colors">
              SG
            </div>
            <div>
              <span className={`font-bold text-sm tracking-tight block ${
                theme === 'dark' ? 'text-white' : 'text-black'
              }`}>
                Shreya Gupta
              </span>
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#CCFF00] block -mt-0.5">
                IGDTUW '29
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map(link => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`px-3 py-1.5 text-xs uppercase tracking-widest font-mono transition-all duration-200 relative ${
                    isActive
                      ? theme === 'dark'
                        ? 'text-[#CCFF00] font-bold'
                        : 'text-black font-bold'
                      : theme === 'dark'
                      ? 'text-white/60 hover:text-white'
                      : 'text-black/60 hover:text-black'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#CCFF00]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons: Resume & Theme Toggle */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className={`p-2 transition-colors border ${
                theme === 'dark'
                  ? 'bg-black border-white/20 text-white hover:border-[#CCFF00] hover:text-[#CCFF00]'
                  : 'bg-white border-black/20 text-black hover:border-black'
              }`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-[#CCFF00]" /> : <Moon className="w-4 h-4 text-black" />}
            </button>

            <button
              onClick={openResumeModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-bold uppercase tracking-widest text-black bg-[#CCFF00] hover:bg-white transition-all active:scale-95 border border-[#CCFF00]"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`p-2 border ${
                theme === 'dark'
                  ? 'bg-black border-white/20 text-[#CCFF00]'
                  : 'bg-white border-black/20 text-black'
              }`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 border ${
                theme === 'dark'
                  ? 'bg-black border-white/20 text-white'
                  : 'bg-white border-black/20 text-black'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-b px-4 pt-3 pb-5 space-y-2 transition-all ${
            theme === 'dark'
              ? 'bg-[#050505] border-white/10 text-white'
              : 'bg-[#F4F4F0] border-black/10 text-black'
          }`}
        >
          <div className="flex flex-col space-y-1 pt-1">
            {navLinks.map(link => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-left px-3 py-2 text-xs font-mono uppercase tracking-widest transition-colors ${
                    isActive
                      ? 'bg-[#CCFF00]/10 text-[#CCFF00] font-bold border-l-2 border-[#CCFF00]'
                      : theme === 'dark'
                      ? 'text-white/70 hover:bg-white/5'
                      : 'text-black/70 hover:bg-black/5'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openResumeModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-mono font-bold uppercase tracking-widest text-black bg-[#CCFF00] hover:bg-white"
            >
              <FileText className="w-4 h-4" />
              <span>View & Download Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
