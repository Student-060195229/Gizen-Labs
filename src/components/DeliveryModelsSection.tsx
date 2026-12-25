import React from 'react';
import { DELIVERY_MODELS } from '../data/gizenData';

interface DeliveryModelsSectionProps {
  compact?: boolean;
}

export const DeliveryModelsSection: React.FC<DeliveryModelsSectionProps> = ({
  compact = false,
}) => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 border-t border-[#D8E6E8] pt-8">
        {DELIVERY_MODELS.map((model, index) => (
          <div
            key={model.id}
            className={`flex flex-col justify-between ${
              index > 0 ? 'lg:border-l lg:border-[#D8E6E8] lg:pl-8' : ''
            } ${compact ? 'pb-2' : 'pb-4'}`}
          >
            <div>
              <p className="font-mono text-xs font-semibold text-[#0D7476] mb-3 tabular-nums">
                Model {model.code}
              </p>

              <h3 className="font-heading text-xl font-extrabold text-[#0F3D4E] mb-1">
                {model.name}
              </h3>
              <p className="text-xs font-medium text-[#0D7476] mb-4">
                {model.subtitle}
              </p>

              <p className="text-sm text-[#4F5B66] leading-relaxed mb-5">
                {model.description}
              </p>

              <div className="pt-4 border-t border-[#D8E6E8]/70 mb-5">
                <p className="text-xs font-bold text-[#0F3D4E] mb-2.5">
                  Contoh Cakupan Pekerjaan
                </p>
                <ul className="space-y-1.5 text-xs text-[#17202A]">
                  {model.examples.map((ex) => (
                    <li key={ex} className="flex items-start gap-2">
                      <span className="text-[#0D7476] font-bold leading-5" aria-hidden="true">
                        /
                      </span>
                      <span className="leading-5">{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="pt-4 border-t border-[#D8E6E8]/70 text-xs text-[#4F5B66]">
              {model.engagementBasis}
            </p>
          </div>
        ))}
      </div>

      <p className="border-l-2 border-[#0D7476] pl-4 text-xs text-[#4F5B66] leading-relaxed max-w-4xl">
        <strong className="text-[#0F3D4E]">Catatan Skema Kerja Sama:</strong>{' '}
        Anda dapat memulai dari sesi <strong>Consulting</strong> satu kali, melanjutkan ke <strong>Implementation</strong> sesuai ruang lingkup proyek, atau bekerja sama rutin melalui <strong>Managed Services</strong> berbasis kontrak.
      </p>
    </div>
  );
};
