import React from 'react';
import { Check } from 'lucide-react';
import { DELIVERY_MODELS } from '../data/gizenData';
import { IconRenderer } from './IconRenderer';
import { Reveal } from './Reveal';
import { formatDeliveryMode } from '../utils/labels';

interface DeliveryModelsSectionProps {
  compact?: boolean;
}

const COMPACT_STAGE_COPY: Record<
  string,
  { title: string; englishLabel: string; description: string; outcome: string }
> = {
  consulting: {
    title: 'Konsultasi',
    englishLabel: 'Consulting',
    description:
      'Kami memetakan kebutuhan bisnis, hambatan operasional, dan prioritas tim.',
    outcome: 'Ringkasan kebutuhan dan rekomendasi awal.',
  },
  implementation: {
    title: 'Implementasi',
    englishLabel: 'Implementation',
    description:
      'Kami membangun dan menghubungkan solusi sesuai ruang lingkup yang disepakati.',
    outcome: 'Website, otomasi, asisten AI, atau sistem pendukung sesuai kebutuhan.',
  },
  'managed-services': {
    title: 'Pendampingan',
    englishLabel: 'Managed Services',
    description:
      'Kami membantu pengelolaan dan penyempurnaan solusi sesuai bentuk kerja sama.',
    outcome: 'Pendampingan dan perbaikan berkala sesuai kesepakatan.',
  },
};

export const DeliveryModelsSection: React.FC<DeliveryModelsSectionProps> = ({
  compact = false,
}) => {
  return (
    <div className="space-y-8">
      <div className="relative">
        {/* Continuous top horizontal datum line on desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-[18px] left-0 right-0 h-px bg-border-base"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 relative z-10">
          {DELIVERY_MODELS.map((model, index) => {
            const compactCopy = COMPACT_STAGE_COPY[model.id];
            const displayTitle = compact && compactCopy
              ? compactCopy.title
              : formatDeliveryMode(model.name as 'Consulting' | 'Implementation' | 'Managed Services');

            return (
              <Reveal key={model.id} delay={index * 60}>
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5 pb-3 border-b border-border-base lg:border-b-0 lg:pb-0">
                      <div className="inline-flex items-center gap-3 lg:bg-bg-secondary lg:pr-4">
                        <span className="w-9 h-9 rounded-[var(--radius-control)] bg-navy text-teal font-mono font-semibold text-xs tabular-nums flex items-center justify-center shrink-0">
                          0{index + 1}
                        </span>
                        <span className="text-xs font-semibold text-teal-dark">
                          Tahap {index + 1}
                        </span>
                      </div>

                      {!compact && (
                        <div className="lg:bg-bg-secondary lg:pl-3 text-teal-dark">
                          <IconRenderer name={model.icon} className="w-4 h-4" />
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-2.5">
                      <h3 className="font-heading text-xl font-bold text-ink tracking-tight">
                        {displayTitle}
                      </h3>
                      <span className="text-xs font-medium text-ink-muted">
                        ({compact && compactCopy ? compactCopy.englishLabel : model.name})
                      </span>
                    </div>

                    {compact && compactCopy ? (
                      <p className="text-[15px] text-ink-muted leading-relaxed mb-5 max-w-prose">
                        {compactCopy.description}
                      </p>
                    ) : (
                      <>
                        <p className="text-xs font-semibold text-teal-dark mb-3">
                          {model.subtitle}
                        </p>
                        <p className="text-sm text-ink-muted leading-relaxed mb-5 max-w-prose">
                          {model.description}
                        </p>
                        <ul className="space-y-2.5 text-[13px] text-ink mb-6 pt-4 border-t border-border-base">
                          {model.examples.map((ex) => (
                            <li key={ex} className="flex items-start gap-2.5">
                              <Check
                                className="w-3.5 h-3.5 text-teal-dark shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <span className="leading-snug">{ex}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>

                  <div className="pt-4 border-t border-border-base lg:min-h-[78px]">
                    <p className="text-xs font-semibold text-ink mb-1">
                      {compact ? 'Hasil tahap ini' : 'Skema kerja sama'}
                    </p>
                    <p className="text-[13px] text-ink-muted leading-relaxed">
                      {compact && compactCopy ? compactCopy.outcome : model.engagementBasis}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {!compact && (
        <p className="text-[13px] text-ink-muted leading-relaxed max-w-3xl pt-2">
          <strong className="text-ink font-semibold">Fleksibel sesuai tahap bisnis:</strong>{' '}
          Mulai dari sesi <strong className="font-semibold text-ink">Konsultasi (Consulting)</strong> satu kali, lanjut ke{' '}
          <strong className="font-semibold text-ink">Implementasi (Implementation)</strong> berbasis ruang lingkup, atau pendampingan rutin lewat{' '}
          <strong className="font-semibold text-ink">Pendampingan (Managed Services)</strong>.
        </p>
      )}
    </div>
  );
};
