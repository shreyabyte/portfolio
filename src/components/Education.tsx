import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen, CheckCircle2 } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import { ThemeMode } from '../types';

interface EducationProps {
  theme: ThemeMode;
}

export const Education: React.FC<EducationProps> = ({ theme }) => {
  return (
    <section id="education" className="py-16 md:py-24 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 text-[10px] font-mono font-bold tracking-[0.2em] uppercase bg-black text-[#CCFF00] border border-[#CCFF00]/40">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-black'
          }`}>
            Education
          </h2>
          <p className={`text-base font-serif italic text-[#CCFF00]`}>
            Degree, coursework, and academic milestones at IGDTUW Delhi.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="max-w-4xl mx-auto space-y-8">
          {educationData.map((edu, idx) => (
            <div
              key={edu.id}
              className={`p-6 sm:p-8 border relative overflow-hidden transition-all ${
                theme === 'dark'
                  ? 'bg-[#080808] border-white/10 hover:border-[#CCFF00]/50'
                  : 'bg-white border-black/10 hover:border-black'
              }`}
            >
              {/* Left Accent Bar */}
              <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-[#CCFF00]" />

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 bg-black text-[#CCFF00] border border-[#CCFF00]">
                      {edu.degree}
                    </span>
                    {edu.cgpa && (
                      <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 bg-black text-white border border-white/20">
                        {edu.cgpa.includes('%') ? `Aggregate: ${edu.cgpa}` : `CGPA: ${edu.cgpa}`}
                      </span>
                    )}
                  </div>

                  <h3 className={`text-xl font-bold ${
                    theme === 'dark' ? 'text-white' : 'text-black'
                  }`}>
                    {edu.institution}
                  </h3>

                  <p className={`text-xs font-mono font-bold uppercase tracking-wider ${
                    theme === 'dark' ? 'text-white/70' : 'text-black/70'
                  }`}>
                    {edu.field}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-1.5 text-xs font-mono text-white/50 shrink-0">
                  <span className="flex items-center gap-1.5 font-bold text-[#CCFF00]">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#CCFF00]" />
                    {edu.location}
                  </span>
                </div>
              </div>

              {/* Coursework Tags */}
              <div className="mb-5 pt-3 border-t border-white/10">
                <h4 className={`text-xs font-mono font-bold uppercase tracking-[0.2em] mb-2.5 flex items-center gap-1.5 text-[#CCFF00]`}>
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Relevant Coursework</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course, cIdx) => (
                    <span
                      key={cIdx}
                      className={`text-xs font-mono px-2.5 py-1 border ${
                        theme === 'dark'
                          ? 'bg-black border-white/10 text-white/80'
                          : 'bg-[#F4F4F0] border-black/10 text-black/80'
                      }`}
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div>
                <h4 className={`text-xs font-mono font-bold uppercase tracking-[0.2em] mb-2 flex items-center gap-1.5 ${
                  theme === 'dark' ? 'text-white/50' : 'text-black/50'
                }`}>
                  <Award className="w-3.5 h-3.5 text-[#CCFF00]" />
                  <span>Academic Highlights</span>
                </h4>
                <ul className="space-y-1.5 text-xs">
                  {edu.highlights.map((item, hIdx) => (
                    <li key={hIdx} className={`flex items-start gap-2 ${
                      theme === 'dark' ? 'text-white/80' : 'text-black/80'
                    }`}>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#CCFF00] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
