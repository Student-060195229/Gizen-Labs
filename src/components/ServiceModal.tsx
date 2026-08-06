import React, { useEffect } from 'react';
import { ServiceItem } from '../types';
import { IconRenderer } from './IconRenderer';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onOpenContact: (subject?: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onOpenContact }) => {
  useEffect(() => {
    if (!service) return;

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
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title-service"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#E6EEF1] my-8 animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Banner */}
        <div className="bg-[#0F3D4E] p-8 sm:p-10 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Tutup dialog rincian layanan"
          >
            <IconRenderer name="X" className="w-6 h-6" />
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#1FA6A6]/20 text-[#79B8B2] font-mono text-xs mb-4 uppercase font-bold">
            <IconRenderer name={service.icon} className="w-4 h-4" />
            <span>Solusi Rekayasa Gizen Labs</span>
          </div>

          <h2 id="modal-title-service" className="text-2xl sm:text-4xl font-extrabold tracking-tight font-heading mb-3">
            {service.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#E6EEF1]/80 leading-relaxed max-w-2xl font-sans">
            {service.shortDescription}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-8 sm:p-10 space-y-8 max-h-[70vh] overflow-y-auto">
          
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#0D7476] mb-3 font-bold">
              // Ruang Lingkup & Kapabilitas
            </h3>
            <p className="text-xs sm:text-sm text-[#1D1F23]/85 leading-relaxed font-sans mb-4">
              {service.fullDescription}
            </p>

            <div className="space-y-2 mt-4">
              {service.capabilities.map((cap, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] flex items-center gap-3">
                  <IconRenderer name="CheckCircle2" className="w-4 h-4 text-[#0D7476] shrink-0" />
                  <span className="text-xs font-semibold text-[#0F3D4E]">{cap}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#0D7476] mb-3 font-bold">
              // Teknologi & Infrastruktur
            </h3>
            <div className="flex flex-wrap gap-2">
              {service.techStack.map((tech) => (
                <span key={tech} className="px-3 py-1.5 rounded-lg bg-[#E6EEF1] text-[#0F3D4E] font-mono text-xs font-bold border border-white">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#0D7476] mb-3 font-bold">
              // Manfaat Bagi Usaha / Instansi
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.keyBenefits.map((benefit, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#E6EEF1]/40 border border-[#79B8B2]/30 flex items-start gap-2.5">
                  <IconRenderer name="Award" className="w-4 h-4 text-[#0D7476] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#0F3D4E] font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-6 border-t border-[#E6EEF1] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono text-gray-600 uppercase block font-bold">Target Kinerja Pengerjaan</span>
              <span className="text-base font-extrabold text-[#0F3D4E] font-mono">{service.metrics}</span>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenContact(`Architecture Consultation: ${service.title}`);
              }}
              className="min-h-[48px] px-6 py-3 rounded-full bg-[#0F3D4E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1FA6A6] transition-colors cursor-pointer w-full sm:w-auto text-center shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
            >
              <span>Konsultasikan Layanan Ini</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
