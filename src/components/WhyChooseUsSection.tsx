import React from 'react';
import { WHY_US_PILLARS } from '../data/gizenData';
import { IconRenderer } from './IconRenderer';

interface WhyChooseUsProps {
  onOpenContact: (subject?: string) => void;
}

export const WhyChooseUsSection: React.FC<WhyChooseUsProps> = ({ onOpenContact }) => {
  return (
    <section id="why-us" className="py-24 bg-[#F6F7F8] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0F3D4E]/10 text-[#0F3D4E] font-mono text-xs font-bold uppercase tracking-widest mb-4">
            <IconRenderer name="Award" className="w-4 h-4 text-[#1FA6A6]" />
            <span>Why Gizen Systems</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0F3D4E] tracking-tight leading-tight mb-6 font-heading">
            Built Different. Engineered for Institutional Trust.
          </h2>
          <p className="text-base sm:text-lg text-[#1D1F23]/80 leading-relaxed font-sans">
            Here is why leading enterprises, SMBs, startups, and government organizations choose Gizen Labs as their primary software technology partner.
          </p>
        </div>

        {/* 6 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {WHY_US_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="p-8 rounded-3xl bg-white border border-[#E6EEF1] shadow-sm hover:shadow-lg hover:border-[#1FA6A6] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#E6EEF1] text-[#0F3D4E] flex items-center justify-center mb-6 group-hover:bg-[#0F3D4E] group-hover:text-[#1FA6A6] transition-colors duration-300">
                  <IconRenderer name={pillar.icon} className="w-6 h-6" />
                </div>

                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#1FA6A6] block mb-2">
                  {pillar.highlight}
                </span>

                <h3 className="text-xl font-bold text-[#0F3D4E] mb-3 font-heading">
                  {pillar.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#1D1F23]/75 leading-relaxed font-sans">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E6EEF1] flex items-center gap-2 text-xs font-mono font-bold text-[#0F3D4E]">
                <IconRenderer name="CheckCircle2" className="w-4 h-4 text-[#1FA6A6]" />
                <span>Guaranteed Standard</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#E6EEF1]/60 border border-[#79B8B2]/40 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#0F3D4E] font-heading mb-1">
              Ready to Upgrade Your Technology Infrastructure?
            </h3>
            <p className="text-xs sm:text-sm text-[#1D1F23]/80">
              Schedule a confidential technical audit with our senior software architects.
            </p>
          </div>
          <button
            onClick={() => onOpenContact('Technical Advisory Session')}
            className="px-8 py-4 rounded-full bg-[#0F3D4E] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1FA6A6] transition-all cursor-pointer shrink-0 shadow-md"
          >
            Schedule Advisory Call
          </button>
        </div>

      </div>
    </section>
  );
};
