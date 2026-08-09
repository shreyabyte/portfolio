import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { ThemeMode } from './types';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme_preference') as ThemeMode;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('theme_preference', nextTheme);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#050505] text-[#F5F5F4]' : 'bg-[#F4F4F0] text-[#0A0A0A]'
    }`}>
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        openResumeModal={() => setIsResumeOpen(true)}
      />

      <main>
        <Hero
          theme={theme}
          openResumeModal={() => setIsResumeOpen(true)}
        />
        <About theme={theme} />
        <Skills theme={theme} />
        <Projects theme={theme} />
        <Education theme={theme} />
        <Achievements theme={theme} />
        <Contact
          theme={theme}
          openResumeModal={() => setIsResumeOpen(true)}
        />
      </main>

      <Footer theme={theme} />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        theme={theme}
      />
    </div>
  );
}

