import React, { useState } from 'react';
import { X, Download, Printer, Copy, Check, ExternalLink, Mail, Github, Linkedin, MapPin, Award } from 'lucide-react';
import { personalDetails, educationData, projectsData, skillCategories, achievementsData } from '../data/portfolioData';
import { ThemeMode } from '../types';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeMode;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, theme }) => {
  const [copiedText, setCopiedText] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const copyAsPlainText = () => {
    const text = `
SHREYA GUPTA
B.Tech Information Technology Student @ IGDTUW
Location: Delhi, India | Email: ${personalDetails.email}
GitHub: ${personalDetails.github} | LinkedIn: ${personalDetails.linkedin}
Tagline: "${personalDetails.tagline}"

SUMMARY
${personalDetails.aboutText}

EDUCATION
${educationData.map(e => `- ${e.degree} in ${e.field}\n  ${e.institution} (${e.duration}) | CGPA/Score: ${e.cgpa}\n  Coursework: ${e.coursework.join(', ')}`).join('\n\n')}

TECHNICAL SKILLS
${skillCategories.map(s => `- ${s.category}: ${s.skills.map(k => k.name).join(', ')}`).join('\n')}

FEATURED PROJECTS
${projectsData.map(p => `- ${p.title} (${p.category})\n  Technologies: ${p.technologies.join(', ')}\n  ${p.shortDescription}\n  Key Features:\n  ${p.keyFeatures.map(f => `  * ${f}`).join('\n')}`).join('\n\n')}

ACHIEVEMENTS & CERTIFICATIONS
${achievementsData.map(a => `- ${a.title} (${a.organization}, ${a.date})\n  ${a.description}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div
        className={`relative w-full max-w-4xl max-h-[92vh] flex flex-col border-2 border-[#CCFF00] shadow-2xl ${
          theme === 'dark'
            ? 'bg-[#050505] text-white'
            : 'bg-[#F4F4F0] text-black'
        }`}
      >
        {/* Header Bar */}
        <div className={`p-4 sm:px-6 border-b border-white/10 flex items-center justify-between shrink-0 bg-black`}>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#CCFF00]" />
            <h3 className="font-mono font-bold uppercase tracking-widest text-xs sm:text-sm text-white">Curriculum Vitae / Resume</h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={copyAsPlainText}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                copiedText
                  ? 'bg-[#CCFF00] border-[#CCFF00] text-black'
                  : 'bg-black border-white/20 text-white hover:border-[#CCFF00] hover:text-[#CCFF00]'
              }`}
            >
              {copiedText ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copiedText ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-bold uppercase tracking-wider bg-[#CCFF00] text-black border border-[#CCFF00] hover:bg-white transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 border border-white/20 bg-black text-white hover:border-[#CCFF00] hover:text-[#CCFF00] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Canvas */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 font-sans">
          
          {/* Header */}
          <div className="border-b border-[#CCFF00] pb-6 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-[#CCFF00] tracking-tight">
                {personalDetails.name}
              </h1>
              <p className="text-sm font-mono font-bold uppercase tracking-widest text-white/80 mt-1">
                {personalDetails.role}
              </p>
              <p className="text-xs font-serif italic text-white/60 mt-0.5">
                "{personalDetails.tagline}"
              </p>
            </div>

            <div className="text-xs font-mono space-y-1 text-white/60 sm:text-right">
              <p className="flex items-center sm:justify-end gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#CCFF00]" />
                {personalDetails.location}
              </p>
              <p className="flex items-center sm:justify-end gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#CCFF00]" />
                {personalDetails.email}
              </p>
              <p className="flex items-center sm:justify-end gap-1.5">
                <Github className="w-3.5 h-3.5 text-[#CCFF00]" />
                github.com/shreyabyte
              </p>
            </div>
          </div>

          {/* Education */}
          <section className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#CCFF00] border-b border-white/10 pb-1">
              Education
            </h2>
            {educationData.map(edu => (
              <div key={edu.id} className="text-xs space-y-1">
                <div className="flex items-center justify-between font-bold text-sm text-white">
                  <span>{edu.institution}</span>
                  <span className="text-[#CCFF00] font-mono text-xs">{edu.duration}</span>
                </div>
                <div className="flex items-center justify-between text-white/80 font-mono">
                  <span>{edu.degree} - {edu.field}</span>
                  {edu.cgpa && <span className="font-bold text-[#CCFF00]">{edu.cgpa}</span>}
                </div>
                <p className="text-white/60 text-[11px] font-mono">
                  Coursework: {edu.coursework.join(', ')}
                </p>
              </div>
            ))}
          </section>

          {/* Technical Skills */}
          <section className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#CCFF00] border-b border-white/10 pb-1">
              Technical Skills
            </h2>
            <div className="grid sm:grid-cols-2 gap-3 text-xs font-mono">
              {skillCategories.map(cat => (
                <div key={cat.category} className="space-y-0.5">
                  <span className="font-bold text-white">{cat.category}: </span>
                  <span className="text-white/70">{cat.skills.map(s => s.name).join(', ')}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Key Projects */}
          <section className="space-y-4">
            <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#CCFF00] border-b border-white/10 pb-1">
              Projects & Engineering Work
            </h2>
            {projectsData.map(proj => (
              <div key={proj.id} className="text-xs space-y-1">
                <div className="flex items-center justify-between font-bold text-sm text-white">
                  <span>{proj.title}</span>
                  <span className="font-mono text-[11px] text-[#CCFF00] uppercase">{proj.category}</span>
                </div>
                <p className="text-white/60 font-mono text-[11px]">
                  Tech: {proj.technologies.join(', ')}
                </p>
                <p className="text-white/80">{proj.shortDescription}</p>
                <ul className="list-disc list-inside space-y-0.5 text-white/60 text-[11px] pl-1 font-mono">
                  {proj.keyFeatures.map((feat, fIdx) => (
                    <li key={fIdx}>{feat}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Achievements */}
          <section className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#CCFF00] border-b border-white/10 pb-1">
              Achievements & Certifications
            </h2>
            <div className="space-y-2 text-xs">
              {achievementsData.map(ach => (
                <div key={ach.id} className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-bold text-white">{ach.title}</span>
                    <span className="text-white/60"> — {ach.organization}</span>
                    <p className="text-[11px] text-white/60">{ach.description}</p>
                  </div>
                  <span className="font-mono text-[10px] text-[#CCFF00] shrink-0">{ach.date}</span>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};
