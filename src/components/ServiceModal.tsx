import React from 'react';
import { ServiceItem } from '../types';
import { IconRenderer } from './IconRenderer';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onOpenContact: (subject?: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onOpenContact }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#E6EEF1] my-8 animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Banner */}
        <div className="bg-[#0F3D4E] p-8 sm:p-10 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <IconRenderer name="X" className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#1FA6A6]/20 text-[#1FA6A6] font-mono text-xs mb-4 uppercase font-bold">
            <IconRenderer name={service.icon} className="w-4 h-4" />
            <span>Gizen Engineering Solution</span>
          </div>

          <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-heading mb-3">
            {service.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#E6EEF1]/80 leading-relaxed max-w-2xl font-sans">
            {service.shortDescription}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-8 sm:p-10 space-y-8 max-h-[70vh] overflow-y-auto">
          
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#79B8B2] mb-3 font-bold">
              // Architectural Scope & Capabilities
            </h4>
            <p className="text-xs sm:text-sm text-[#1D1F23]/85 leading-relaxed font-sans mb-4">
              {service.fullDescription}
            </p>

            <div className="space-y-2 mt-4">
              {service.capabilities.map((cap, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] flex items-center gap-3">
                  <IconRenderer name="CheckCircle2" className="w-4 h-4 text-[#1FA6A6] shrink-0" />
                  <span className="text-xs font-semibold text-[#0F3D4E]">{cap}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#79B8B2] mb-3 font-bold">
              // Technical Stack & Infrastructure
            </h4>
            <div className="flex flex-wrap gap-2">
              {service.techStack.map((tech) => (
                <span key={tech} className="px-3 py-1.5 rounded-lg bg-[#E6EEF1] text-[#0F3D4E] font-mono text-xs font-bold border border-white">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#79B8B2] mb-3 font-bold">
              // Institutional Value Impact
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.keyBenefits.map((benefit, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#E6EEF1]/40 border border-[#79B8B2]/30 flex items-start gap-2.5">
                  <IconRenderer name="Award" className="w-4 h-4 text-[#1FA6A6] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#0F3D4E] font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-6 border-t border-[#E6EEF1] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono text-gray-500 uppercase block">Expected Performance Metric</span>
              <span className="text-base font-extrabold text-[#0F3D4E] font-mono">{service.metrics}</span>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenContact(`Architecture Consultation: ${service.title}`);
              }}
              className="px-6 py-3 rounded-full bg-[#0F3D4E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1FA6A6] transition-colors cursor-pointer w-full sm:w-auto text-center shadow-md"
            >
              Consult On This Architecture
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
