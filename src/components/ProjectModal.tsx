import React from 'react';
import { PortfolioProject } from '../types';
import { IconRenderer } from './IconRenderer';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onOpenContact: (subject?: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOpenContact }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#E6EEF1] my-8 animate-scaleUp max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Banner */}
        <div className="relative h-64 sm:h-72 bg-[#0F3D4E] shrink-0">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F3D4E] via-[#0F3D4E]/60 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
            aria-label="Close modal"
          >
            <IconRenderer name="X" className="w-5 h-5" />
          </button>

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-[#1FA6A6] text-[#0F3D4E] font-mono text-[10px] font-extrabold uppercase">
                {project.clientType}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/20 text-white font-mono text-[10px] font-bold uppercase">
                {project.category}
              </span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-extrabold font-heading tracking-tight leading-tight">
              {project.title}
            </h3>
            <span className="text-xs font-mono text-[#79B8B2] mt-1 block">Client Partner: {project.client}</span>
          </div>
        </div>

        {/* Modal Scroll Body */}
        <div className="p-8 sm:p-10 overflow-y-auto space-y-8 flex-1">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#F6F7F8] border border-[#E6EEF1]">
              <span className="text-xs font-mono font-bold uppercase text-amber-600 block mb-2">
                // Operational Challenge
              </span>
              <p className="text-xs sm:text-sm text-[#1D1F23]/80 leading-relaxed font-sans">
                {project.challenge}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#E6EEF1]/50 border border-[#1FA6A6]/30">
              <span className="text-xs font-mono font-bold uppercase text-[#0F3D4E] block mb-2">
                // Gizen Systems Engineering Solution
              </span>
              <p className="text-xs sm:text-sm text-[#0F3D4E] leading-relaxed font-sans">
                {project.solution}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#79B8B2] mb-4 font-bold">
              // Production Results & ROI Metrics
            </h4>
            <div className="space-y-3">
              {project.results.map((res, i) => (
                <div key={i} className="p-4 rounded-xl bg-white border border-[#E6EEF1] flex items-center gap-3 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-[#1FA6A6]/20 text-[#1FA6A6] flex items-center justify-center shrink-0">
                    <IconRenderer name="TrendingUp" className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#0F3D4E]">{res}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#79B8B2] mb-3 font-bold">
              // Deployed Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="px-3 py-1.5 rounded-lg bg-[#0F3D4E] text-[#1FA6A6] font-mono text-xs font-bold">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-[#E6EEF1] flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F6F7F8] p-6 rounded-2xl">
            <div>
              <h4 className="font-bold text-[#0F3D4E] text-sm font-heading">Build a Similar Infrastructure</h4>
              <p className="text-xs text-[#1D1F23]/60">Consult our senior software architects regarding your project requirements.</p>
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenContact(`Project Scope Inquiry: ${project.title}`);
              }}
              className="px-6 py-3 rounded-full bg-[#0F3D4E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1FA6A6] transition-colors cursor-pointer shrink-0 shadow-md"
            >
              Request Architecture Proposal
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
