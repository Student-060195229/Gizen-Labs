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
    <div className="space-y-10">
      {/* Open architectural 3-column process diagram (no rounded card wrappers) */}
      <div className="relative">
        {/* Continuous top datum line connecting all stages on desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-[18px] left-0 right-0 h-px bg-[#161E24]/15"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 relative z-10">
          {DELIVERY_MODELS.map((model, index) => (
            <Reveal key={model.id} delay={index * 60}>
              <div className="h-full flex flex-col justify-between pt-1 lg:pt-0">
                <div>
                  {/* Stage marker sitting on the horizontal process rule */}
                  <div className="flex items-center justify-between mb-6 pb-4 border-b divider-hairline lg:border-b-0 lg:pb-0">
                    <div className="inline-flex items-center gap-3 lg:bg-light-paper lg:pr-4">
                      <span className="w-9 h-9 rounded-md bg-[#091822] text-[#55C9C0] font-mono font-semibold text-xs tabular-nums flex items-center justify-center">
                        0{index + 1}
                      </span>
                      <span className="font-mono text-[11px] text-[#0D7476] uppercase tracking-wider">
                        Tahap {model.code}
                      </span>
                    </div>

                    <div className="lg:bg-light-paper lg:pl-3 text-[#0D7476]">
                      <IconRenderer name={model.icon} className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#0F3D4E] tracking-tight mb-1">
                    {model.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#0D7476] mb-4">
                    {model.subtitle}
                  </p>

                  {!compact && (
                    <p className="text-sm text-[#4D575E] leading-relaxed mb-5 max-w-prose">
                      {model.description}
                    </p>
                  )}

                  <ul className="space-y-2.5 text-[13px] text-[#161E24] mb-6 pt-4 border-t divider-hairline">
                    {model.examples.slice(0, compact ? 3 : model.examples.length).map((ex) => (
                      <li key={ex} className="flex items-start gap-2.5">
                        <Check
                          className="w-3.5 h-3.5 text-[#0D7476] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="pt-4 border-t divider-hairline text-xs text-[#4D575E] leading-relaxed">
                  {model.engagementBasis}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <p className="text-[13px] text-[#4D575E] leading-relaxed max-w-3xl pt-2">
        <strong className="text-[#0F3D4E] font-semibold">Fleksibel sesuai tahap bisnis:</strong>{' '}
        Mulai dari sesi <strong className="font-semibold text-[#161E24]">Consulting</strong> satu kali, lanjut ke{' '}
        <strong className="font-semibold text-[#161E24]">Implementation</strong> berbasis ruang lingkup, atau pendampingan rutin lewat{' '}
        <strong className="font-semibold text-[#161E24]">Managed Services</strong>.
      </p>
    </div>
  );
};
