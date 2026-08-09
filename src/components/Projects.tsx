import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Github, Sparkles, Search, Star, Layers, CheckCircle2, X } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { Project, ThemeMode } from '../types';

interface ProjectsProps {
  theme: ThemeMode;
}

export const Projects: React.FC<ProjectsProps> = ({ theme }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ['All', 'Web Dev', 'AI / ML', 'Tools', 'Open Source'];

  const filteredProjects = projectsData.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-16 md:py-24 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 text-[10px] font-mono font-bold tracking-[0.2em] uppercase bg-black text-[#CCFF00] border border-[#CCFF00]/40">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Portfolio Work</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-black tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-black'
          }`}>
            Projects & Software
          </h2>
          <p className={`text-base font-serif italic text-[#CCFF00]`}>
            Real-world applications spanning AI companions, algorithm visualizers, full-stack cloud platforms, and open-source dashboards.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Selector */}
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
              placeholder="Search projects or tech..."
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

        {/* Project Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className={`group flex flex-col justify-between p-6 border transition-all duration-300 hover:-translate-y-1.5 ${
                theme === 'dark'
                  ? 'bg-[#080808] border-white/10 hover:border-[#CCFF00]'
                  : 'bg-white border-black/10 hover:border-black'
              }`}
            >
              <div>
                {/* Top Badge & Category */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 bg-black text-[#CCFF00] border border-[#CCFF00]/40">
                    {project.category}
                  </span>

                  <div className="flex items-center gap-2">
                    {project.featured && (
                      <span className="flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 bg-black text-[#CCFF00] border border-[#CCFF00]">
                        <Sparkles className="w-3 h-3" />
                        Featured
                      </span>
                    )}
                    {project.stars && (
                      <span className="flex items-center gap-1 text-[11px] font-mono text-white/60">
                        <Star className="w-3 h-3 text-[#CCFF00] fill-[#CCFF00]" />
                        {project.stars}
                      </span>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h3 className={`text-lg font-bold mb-2 transition-colors group-hover:text-[#CCFF00] ${
                  theme === 'dark' ? 'text-white' : 'text-black'
                }`}>
                  {project.title}
                </h3>

                {/* Short Description */}
                <p className={`text-xs leading-relaxed mb-4 line-clamp-3 ${
                  theme === 'dark' ? 'text-white/70' : 'text-black/70'
                }`}>
                  {project.shortDescription}
                </p>

                {/* Key Features Quick List */}
                <ul className="space-y-1.5 mb-5 text-[11px]">
                  {project.keyFeatures.slice(0, 2).map((feat, fIdx) => (
                    <li key={fIdx} className={`flex items-start gap-1.5 ${
                      theme === 'dark' ? 'text-white/80' : 'text-black/80'
                    }`}>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#CCFF00] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom: Tech Stack Tags & Actions */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className={`text-[10px] font-mono px-2 py-0.5 border ${
                        theme === 'dark'
                          ? 'bg-black border-white/10 text-white/80'
                          : 'bg-[#F4F4F0] border-black/10 text-black/80'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="flex items-center justify-between pt-1">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="text-xs font-mono font-bold uppercase tracking-wider text-[#CCFF00] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>View Details</span>
                    <Layers className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Repository"
                      className={`p-2 border transition-all ${
                        theme === 'dark'
                          ? 'bg-black border-white/20 text-white hover:border-[#CCFF00] hover:text-[#CCFF00]'
                          : 'bg-white border-black/20 text-black hover:border-black'
                      }`}
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Live Demo"
                        className="p-2 bg-[#CCFF00] text-black font-bold border border-[#CCFF00] hover:bg-white transition-all"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className={`text-xs font-mono ${theme === 'dark' ? 'text-white/50' : 'text-black/50'}`}>
              No projects match your filter or search query.
            </p>
          </div>
        )}

      </div>

      {/* Detail Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div
            className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 border-2 border-[#CCFF00] shadow-2xl ${
              theme === 'dark'
                ? 'bg-[#050505] text-white'
                : 'bg-[#F4F4F0] text-black'
            }`}
          >
            {/* Modal Close Button */}
            <button
              onClick={() => setActiveModalProject(null)}
              className={`absolute top-5 right-5 p-2 border transition-colors ${
                theme === 'dark'
                  ? 'bg-black border-white/20 text-white hover:border-[#CCFF00] hover:text-[#CCFF00]'
                  : 'bg-white border-black/20 text-black hover:border-black'
              }`}
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-2 mb-5">
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 bg-black text-[#CCFF00] border border-[#CCFF00]/40">
                {activeModalProject.category}
              </span>
              <h3 className="text-2xl font-black tracking-tight pr-8">
                {activeModalProject.title}
              </h3>
            </div>

            {/* Full Description */}
            <div className="space-y-4 text-sm leading-relaxed mb-6">
              <p className={theme === 'dark' ? 'text-white/80' : 'text-black/80'}>
                {activeModalProject.fullDescription}
              </p>

              <div>
                <h4 className={`text-xs font-mono font-bold uppercase tracking-[0.2em] mb-2.5 text-[#CCFF00]`}>
                  Key Implementation Highlights
                </h4>
                <ul className="space-y-2">
                  {activeModalProject.keyFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs">
                      <CheckCircle2 className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
                      <span className={theme === 'dark' ? 'text-white/80' : 'text-black/80'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className={`text-xs font-mono font-bold uppercase tracking-wider mb-2 ${
                  theme === 'dark' ? 'text-white/50' : 'text-black/50'
                }`}>
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className={`text-xs font-mono px-2.5 py-1 border ${
                        theme === 'dark'
                          ? 'bg-black border-white/20 text-white'
                          : 'bg-white border-black/20 text-black'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Action Buttons */}
            <div className="flex items-center gap-3 pt-4 border-t border-white/10">
              <a
                href={activeModalProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase tracking-widest border border-white/20 bg-black text-white hover:border-[#CCFF00] hover:text-[#CCFF00]"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code</span>
              </a>

              {activeModalProject.liveUrl && (
                <a
                  href={activeModalProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase tracking-widest bg-[#CCFF00] text-black border border-[#CCFF00] hover:bg-white"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Live Application</span>
                </a>
              )}
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
