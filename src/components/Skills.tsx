import React, { useState } from 'react';
import { Cpu, Search, Code, Terminal, Database, Wrench, Layers, CheckCircle } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { ThemeMode } from '../types';

interface SkillsProps {
  theme: ThemeMode;
}

export const Skills: React.FC<SkillsProps> = ({ theme }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', ...skillCategories.map(c => c.category)];

  const filteredCategories = skillCategories.map(cat => {
    if (selectedCategory !== 'All' && cat.category !== selectedCategory) {
      return null;
    }

    const filteredSkills = cat.skills.filter(s =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (filteredSkills.length === 0) return null;

    return {
      ...cat,
      skills: filteredSkills
    };
  }).filter(Boolean);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Languages': return <Code className="w-4 h-4 text-[#CCFF00]" />;
      case 'Frontend': return <Layers className="w-4 h-4 text-[#CCFF00]" />;
      case 'Backend': return <Terminal className="w-4 h-4 text-[#CCFF00]" />;
      case 'Databases': return <Database className="w-4 h-4 text-[#CCFF00]" />;
      case 'Tools': return <Wrench className="w-4 h-4 text-[#CCFF00]" />;
      default: return <Cpu className="w-4 h-4 text-[#CCFF00]" />;
    }
  };

  return (
    <section id="skills" className="py-16 md:py-24 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 text-[10px] font-mono font-bold tracking-[0.2em] uppercase bg-black text-[#CCFF00] border border-[#CCFF00]/40">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-black'
          }`}>
            Skills & Expertise
          </h2>
          <p className={`text-base font-serif italic text-[#CCFF00]`}>
            Categorized technical stack across languages, web development, cloud tools, and databases.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 w-full sm:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-widest transition-all cursor-pointer border ${
                  selectedCategory === cat
                    ? 'bg-[#CCFF00] text-black border-[#CCFF00]'
                    : theme === 'dark'
                    ? 'bg-black text-white/60 border-white/20 hover:text-white hover:border-[#CCFF00]'
                    : 'bg-white text-black/60 border-black/20 hover:text-black hover:border-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              placeholder="Search skills (e.g., React)..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className={`w-full pl-9 pr-3 py-2 text-xs font-mono border transition-all focus:outline-none focus:border-[#CCFF00] ${
                theme === 'dark'
                  ? 'bg-black border-white/20 text-white placeholder-white/40'
                  : 'bg-white border-black/20 text-black placeholder-black/40'
              }`}
            />
          </div>

        </div>

        {/* Skills Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((catGroup, idx) => (
            <div
              key={idx}
              className={`p-6 border transition-all ${
                theme === 'dark'
                  ? 'bg-[#080808] border-white/10 hover:border-[#CCFF00]/50'
                  : 'bg-white border-black/10 hover:border-black'
              }`}
            >
              {/* Category Title */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 border border-[#CCFF00] bg-black text-[#CCFF00]">
                    {getCategoryIcon(catGroup!.category)}
                  </div>
                  <h3 className={`text-sm font-mono font-bold uppercase tracking-wider ${
                    theme === 'dark' ? 'text-white' : 'text-black'
                  }`}>
                    {catGroup!.category}
                  </h3>
                </div>
                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 bg-black text-[#CCFF00] border border-[#CCFF00]/40">
                  {catGroup!.skills.length} skills
                </span>
              </div>

              {/* Skills List */}
              <div className="space-y-3.5">
                {catGroup!.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="group">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className={`font-semibold flex items-center gap-1.5 ${
                        theme === 'dark' ? 'text-white/90' : 'text-black/90'
                      }`}>
                        <CheckCircle className="w-3.5 h-3.5 text-[#CCFF00]" />
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-mono uppercase font-bold px-1.5 py-0.5 border border-white/20 bg-black text-[#CCFF00]">
                        {skill.level}
                      </span>
                    </div>

                    {/* Proficiency Indicator Bar */}
                    <div className="h-1 w-full bg-black border border-white/10 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${
                          skill.level === 'Advanced'
                            ? 'bg-[#CCFF00] w-[90%]'
                            : skill.level === 'Intermediate'
                            ? 'bg-[#CCFF00]/75 w-[70%]'
                            : 'bg-[#CCFF00]/50 w-[50%]'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <p className={`text-xs font-mono ${theme === 'dark' ? 'text-white/50' : 'text-black/50'}`}>
              No skills found matching "{searchQuery}". Try a different search term!
            </p>
          </div>
        )}

      </div>
    </section>
  );
};
