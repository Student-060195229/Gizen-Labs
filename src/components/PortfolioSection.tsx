import React, { useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data/gizenData';
import { PortfolioProject } from '../types';
import { IconRenderer } from './IconRenderer';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
  onOpenContact: (subject?: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onSelectProject, onOpenContact }) => {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = ['All', 'Enterprise', 'Small & Medium Business', 'Startup', 'Government', 'Organization'];

  const filteredProjects = activeFilter === 'All'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter((p) => p.clientType === activeFilter);

  return (
    <section id="portfolio" className="py-24 bg-[#F6F7F8] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0F3D4E]/10 text-[#0F3D4E] font-mono text-xs font-bold uppercase tracking-widest mb-4">
              <IconRenderer name="Layers" className="w-4 h-4 text-[#1FA6A6]" />
              <span>Proven Case Studies</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0F3D4E] tracking-tight leading-tight font-heading">
              Engineering Value. Measured in Production.
            </h2>
          </div>
          <p className="text-sm text-[#1D1F23]/75 max-w-md mt-4 md:mt-0 font-sans">
            Explore how Gizen Systems modernizes complex workflows, eliminates technical debt, and accelerates business growth.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-12 border-b border-[#E6EEF1] pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeFilter === cat
                  ? 'bg-[#0F3D4E] text-white shadow-sm'
                  : 'bg-white text-[#1D1F23]/70 hover:bg-[#E6EEF1] border border-[#E6EEF1]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-3xl border border-[#E6EEF1] shadow-sm hover:shadow-xl hover:border-[#1FA6A6] transition-all duration-300 overflow-hidden flex flex-col group"
            >
              {/* Image & Overlay */}
              <div className="relative h-60 overflow-hidden bg-[#0F3D4E]">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  width={600}
                  height={350}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F3D4E] via-[#0F3D4E]/40 to-transparent" />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#0F3D4E]/80 backdrop-blur-md text-[#1FA6A6] font-mono text-[10px] font-bold uppercase border border-white/10">
                    {project.clientType}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/90 text-[#0F3D4E] font-mono text-[10px] font-bold uppercase">
                    {project.category}
                  </span>
                </div>

                <div className="absolute bottom-4 right-4 bg-[#1FA6A6] text-[#0F3D4E] font-mono text-xs font-extrabold px-3 py-1.5 rounded-lg shadow-md">
                  {project.metricsHighlight}
                </div>
              </div>

              {/* Content Body */}
              <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-xs font-mono font-bold text-[#79B8B2] uppercase tracking-wider block mb-1">
                    Client: {project.client}
                  </span>
                  <h3 className="text-xl font-bold text-[#0F3D4E] group-hover:text-[#1FA6A6] transition-colors font-heading mb-3">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#1D1F23]/80 leading-relaxed font-sans mb-4">
                    {project.description}
                  </p>

                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#F6F7F8] text-[#0F3D4E] font-mono text-[10px] font-semibold border border-[#E6EEF1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Bar */}
                <div className="pt-4 border-t border-[#E6EEF1] flex items-center justify-between">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="text-xs font-bold text-[#0F3D4E] hover:text-[#1FA6A6] transition-colors flex items-center gap-1.5 cursor-pointer font-mono uppercase tracking-wider"
                  >
                    <span>Read Full Case Study</span>
                    <IconRenderer name="ArrowRight" className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => onOpenContact(`Similar Project Scope: ${project.title}`)}
                    className="text-xs text-[#1FA6A6] hover:underline font-mono font-bold cursor-pointer"
                  >
                    Build Similar System →
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
