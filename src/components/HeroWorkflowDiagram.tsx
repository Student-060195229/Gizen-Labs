import React from 'react';
import { FileText, Sparkles, Database, BellRing } from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Formulir Masuk',
    description: 'Permintaan pelanggan diterima.',
    icon: FileText,
    highlight: false,
  },
  {
    number: '02',
    title: 'Ringkasan AI',
    description: 'Kebutuhan pelanggan dirangkum.',
    icon: Sparkles,
    highlight: true,
  },
  {
    number: '03',
    title: 'Pencatatan CRM',
    description: 'Prospek masuk ke daftar tim.',
    icon: Database,
    highlight: false,
  },
  {
    number: '04',
    title: 'Tindak Lanjut Tim',
    description: 'Pengingat disiapkan.',
    icon: BellRing,
    highlight: false,
  },
] as const;

export const HeroWorkflowDiagram: React.FC = () => {
  return (
    <figure
      aria-label="Contoh alur kerja otomatisasi permintaan pelanggan dalam 4 tahap"
      className="rounded-[var(--radius-panel)] bg-navy-secondary border border-white/12 p-5 sm:p-7"
    >
      <figcaption className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
        <span className="text-xs font-semibold text-white tracking-wide">
          Contoh alur kerja
        </span>
        <span className="font-mono text-[11px] text-teal tabular-nums">
          4 tahap
        </span>
      </figcaption>

      <ol className="relative space-y-3 sm:space-y-3.5">
        {WORKFLOW_STEPS.map((step, index) => {
          const Icon = step.icon;
          const isLast = index === WORKFLOW_STEPS.length - 1;

          return (
            <li key={step.number} className="relative flex items-start gap-3.5 sm:gap-4">
              {/* Vertical connector line between nodes */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute left-[19px] top-10 bottom-[-14px] w-px bg-teal/35"
                />
              )}

              {/* Step Icon Node */}
              <div
                className={`relative z-10 w-10 h-10 rounded-[var(--radius-control)] flex items-center justify-center shrink-0 border ${
                  step.highlight
                    ? 'bg-teal text-navy border-teal'
                    : 'bg-navy text-teal border-white/15'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
              </div>

              {/* Step Content */}
              <div
                className={`flex-1 min-w-0 rounded-[var(--radius-control)] px-3.5 py-2.5 sm:px-4 sm:py-3 border transition-colors ${
                  step.highlight
                    ? 'bg-navy border-teal/40'
                    : 'bg-navy/60 border-white/10'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm sm:text-[15px] font-bold text-white leading-snug">
                    {step.title}
                  </p>
                  <span className="font-mono text-[11px] text-teal/90 tabular-nums shrink-0">
                    {step.number}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-ink-on-dark leading-relaxed mt-0.5">
                  {step.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </figure>
  );
};
