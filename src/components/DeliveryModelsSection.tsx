import React from 'react';
import { Check } from 'lucide-react';
import { DELIVERY_MODELS } from '../data/gizenData';
import { IconRenderer } from './IconRenderer';
import { Reveal } from './Reveal';

interface DeliveryModelsSectionProps {
  compact?: boolean;
}

export const DeliveryModelsSection: React.FC<DeliveryModelsSectionProps> = ({
  compact = false,
}) => {
  return (
    <div className="space-y-8">
      <div className="relative">
        {/* Elegant horizontal timeline connector on desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-gradient-to-r from-[#D8E6E8] via-[#1FA6A6]/45 to-[#D8E6E8]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 relative z-10">
          {DELIVERY_MODELS.map((model, index) => (
            <Reveal key={model.id} delay={index * 90}>
              <div className="group h-full flex flex-col justify-between rounded-2xl bg-[#F7FAFB] hover:bg-white border border-[#D8E6E8] hover:border-[#79B8B2] p-6 sm:p-7 transition-[background-color,border-color,transform,box-shadow] duration-250 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(7,21,32,0.06)]">
                <div>
                  {/* Stage Header: Numbered Node + Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <span className="w-11 h-11 rounded-xl bg-[#0F3D4E] text-[#5EEAD4] font-heading font-extrabold text-sm tabular-nums flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105">
                        0{index + 1}
                      </span>
                      <span className="text-xs font-semibold text-[#0D7476]">
                        Tahap {model.code}
                      </span>
                    </div>

                    <div className="w-9 h-9 rounded-lg bg-white border border-[#D8E6E8] flex items-center justify-center text-[#0D7476]">
                      <IconRenderer name={model.icon} className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-heading text-xl font-extrabold text-[#0F3D4E] mb-1">
                    {model.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#0D7476] mb-3.5">
                    {model.subtitle}
                  </p>

                  {!compact && (
                    <p className="text-sm text-[#4F5B66] leading-relaxed mb-4">
                      {model.description}
                    </p>
                  )}

                  <ul className="space-y-2 text-xs sm:text-[13px] text-[#17202A] mb-6 pt-4 border-t border-[#D8E6E8]/80">
                    {model.examples.slice(0, compact ? 3 : model.examples.length).map((ex) => (
                      <li key={ex} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#0D7476] shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="leading-snug">{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="pt-4 border-t border-[#D8E6E8]/80 text-xs text-[#4F5B66] leading-relaxed">
                  {model.engagementBasis}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <p className="text-xs sm:text-[13px] text-[#4F5B66] leading-relaxed max-w-3xl">
        <strong className="text-[#0F3D4E]">Fleksibel sesuai tahap bisnis:</strong>{' '}
        Mulai dari sesi <strong>Consulting</strong> satu kali, lanjut ke <strong>Implementation</strong> berbasis ruang lingkup, atau pendampingan rutin lewat <strong>Managed Services</strong>.
      </p>
    </div>
  );
};
