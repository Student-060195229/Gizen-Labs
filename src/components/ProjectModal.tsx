import React, { useEffect } from 'react';
import { PortfolioProject } from '../types';
import { IconRenderer } from './IconRenderer';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onOpenContact: (subject?: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOpenContact }) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title-project"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#E6EEF1] my-8 animate-scaleUp max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Banner */}
        <div className="relative h-64 sm:h-72 bg-[#0F3D4E] shrink-0">
          <img
            src={project.imageUrl}
            alt={project.title}
            width={800}
            height={450}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F3D4E] via-[#0F3D4E]/60 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors cursor-pointer z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Tutup dialog rincian proyek"
          >
            <IconRenderer name="X" className="w-6 h-6" />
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
            <h2 id="modal-title-project" className="text-2xl sm:text-4xl font-extrabold font-heading tracking-tight leading-tight">
              {project.title}
            </h2>
            <span className="text-xs font-mono text-[#79B8B2] mt-1 block">Mitra Klien: {project.client}</span>
          </div>
        </div>

        {/* Modal Scroll Body */}
        <div className="p-8 sm:p-10 overflow-y-auto space-y-8 flex-1">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#F6F7F8] border border-[#E6EEF1]">
              <span className="text-xs font-mono font-bold uppercase text-amber-700 block mb-2">
                // Tantangan Operasional
              </span>
              <p className="text-xs sm:text-sm text-[#1D1F23]/80 leading-relaxed font-sans">
                {project.challenge}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#E6EEF1]/50 border border-[#1FA6A6]/30">
              <span className="text-xs font-mono font-bold uppercase text-[#0F3D4E] block mb-2">
                // Solusi Rekayasa Gizen Labs
              </span>
              <p className="text-xs sm:text-sm text-[#0F3D4E] leading-relaxed font-sans">
                {project.solution}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#0D7476] mb-4 font-bold">
              // Hasil Pengerjaan & Metrik
            </h3>
            <div className="space-y-3">
              {project.results.map((res, i) => (
                <div key={i} className="p-4 rounded-xl bg-white border border-[#E6EEF1] flex items-center gap-3 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-[#1FA6A6]/20 text-[#0D7476] flex items-center justify-center shrink-0">
                    <IconRenderer name="TrendingUp" className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#0F3D4E]">{res}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#0D7476] mb-3 font-bold">
              // Teknologi Yang Digunakan
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="px-3 py-1.5 rounded-lg bg-[#0F3D4E] text-[#79B8B2] font-mono text-xs font-bold">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-[#E6EEF1] flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F6F7F8] p-6 rounded-2xl">
            <div>
              <h3 className="font-bold text-[#0F3D4E] text-sm font-heading">Ingin Mengembangkan Sistem Serupa?</h3>
              <p className="text-xs text-[#1D1F23]/60">Konsultasikan kebutuhan teknis aplikasi Anda dengan tim kami.</p>
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenContact(`Project Scope Inquiry: ${project.title}`);
              }}
              className="min-h-[48px] px-6 py-3 rounded-full bg-[#0F3D4E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1FA6A6] transition-colors cursor-pointer shrink-0 shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
            >
              <span>Ajukan Proposal Teknis</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
