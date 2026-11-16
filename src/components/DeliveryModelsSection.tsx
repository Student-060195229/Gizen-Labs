import React from 'react';
import { DELIVERY_MODELS } from '../data/gizenData';
import { IconRenderer } from './IconRenderer';
import { Check, ArrowRight } from 'lucide-react';

interface DeliveryModelsSectionProps {
  compact?: boolean;
}

export const DeliveryModelsSection: React.FC<DeliveryModelsSectionProps> = ({
  compact = false,
}) => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
        {DELIVERY_MODELS.map((model, index) => (
          <div
            key={model.id}
            className="bg-white rounded-2xl border border-[#D8E6E8] p-7 flex flex-col justify-between hover:border-[#0D7476] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="font-mono text-xs font-bold text-[#0D7476] tabular-nums">
                  Model {model.code}
                </span>
                <div className="w-10 h-10 rounded-lg bg-[#EFF5F6] flex items-center justify-center text-[#0F3D4E]">
                  <IconRenderer name={model.icon} className="w-5 h-5" />
                </div>
              </div>

              <h3 className="font-heading text-xl font-extrabold text-[#0F3D4E] mb-1">
                {model.name}
              </h3>
              <p className="text-xs font-semibold text-[#0D7476] mb-3">
                {model.subtitle}
              </p>

              <p className="text-sm text-[#4F5B66] leading-relaxed mb-5">
                {model.description}
              </p>

              <div className="pt-4 border-t border-[#D8E6E8]/70 mb-5">
                <p className="text-xs font-semibold text-[#0F3D4E] mb-2.5">
                  Contoh Ruang Lingkup:
                </p>
                <ul className="space-y-2">
                  {model.examples.map((ex) => (
                    <li
                      key={ex}
                      className="flex items-start gap-2 text-xs text-[#17202A]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#18A67E] shrink-0 mt-0.5" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[#D8E6E8]/70 text-xs text-[#4F5B66] flex items-center justify-between gap-2">
              <span>{model.engagementBasis}</span>
              {!compact && index < DELIVERY_MODELS.length - 1 && (
                <ArrowRight className="w-4 h-4 text-[#9CC8C3] hidden lg:block shrink-0" />
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#EFF5F6] border border-[#D8E6E8] rounded-xl p-5 text-xs text-[#4F5B66] leading-relaxed">
        <strong className="text-[#0F3D4E]">Catatan Model Layanan Hybrid:</strong>{' '}
        Anda dapat memulai dari tahap <strong>Consulting</strong> satu kali untuk memetakan kebutuhan, melanjutkan ke <strong>Implementation</strong> berbasis scope, maupun bekerja sama secara berkelanjutan melalui <strong>Managed Services</strong> sesuai kontrak. Pengelolaan rutin (Managed Services) dipisahkan secara jelas dari konsultasi satu kali.
      </div>
    </div>
  );
};
