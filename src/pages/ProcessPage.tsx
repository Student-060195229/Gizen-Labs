import React from 'react';
import { PROCESS_STEPS } from '../data/gizenData';
import { PageHeader } from '../components/PageHeader';
import { DeliveryModelsSection } from '../components/DeliveryModelsSection';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';
import { IconRenderer } from '../components/IconRenderer';
import { SEO } from '../components/SEO';
import { Check, FileText } from 'lucide-react';

export const ProcessPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg-main text-ink pt-24 sm:pt-28">
      <SEO
        title="Cara Kerja | Konsultasi, Implementasi & Pendampingan | Gizen Labs"
        description="Pelajari alur kerja Gizen Labs melalui tiga tahap utama—Konsultasi, Implementasi, dan Pendampingan—beserta rincian tujuh langkah pelaksanaan proyek."
        keywords="Cara Kerja, Konsultasi, Implementasi, Pendampingan, AI Consulting, Workflow Automation, Gizen Labs"
        path="/how-we-work"
      />

      <PageHeader
        kicker="Cara Kerja"
        title="Alur Kerja Jelas dari Konsultasi hingga Pendampingan."
        description="Setiap kerja sama disusun dalam tiga tahap utama yang mudah dipahami—Konsultasi, Implementasi, dan Pendampingan—agar ruang lingkup, biaya, serta hasilnya transparan."
      />

      {/* 3 Tahap Utama: horizontal di desktop, vertikal di mobile */}
      <section className="py-14 sm:py-16 bg-bg-secondary border-y border-border-base mb-16 sm:mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-teal-dark mb-2">
              Tiga Tahap Utama
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink tracking-tight mb-3">
              Konsultasi, Implementasi, dan Pendampingan
            </h2>
            <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
              Pilih tahap kerja sama sesuai kesiapan bisnis Anda—mulai dari sesi konsultasi satu kali, pengerjaan berbasis ruang lingkup, hingga pendampingan rutin.
            </p>
          </div>
          <DeliveryModelsSection compact={false} />
        </div>
      </section>

      {/* Rincian 7 Langkah Pelaksanaan */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold text-teal-dark mb-2">
            Rincian Pelaksanaan
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink tracking-tight mb-2">
            Tujuh Langkah Kerja Terstruktur
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            Panduan lengkap bagaimana proyek berjalan dari diskusi awal sampai serah terima akses penuh kepada tim Anda.
          </p>
        </div>

        <div className="space-y-4 sm:space-y-5">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-surface-white rounded-[var(--radius-panel)] border border-border-base p-5 sm:p-7"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-start">
                <div className="md:col-span-8 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-[var(--radius-control)] bg-navy text-teal flex items-center justify-center shrink-0">
                    <IconRenderer name={step.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-teal-dark mb-1">
                      <span className="font-mono tabular-nums">{step.number}</span>
                      <span className="text-ink-muted/60" aria-hidden="true">
                        ·
                      </span>
                      <span>{step.stage}</span>
                    </div>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-ink mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-4 bg-bg-main p-4 rounded-[var(--radius-card)] border border-border-base">
                  <div className="text-xs font-bold text-navy mb-2.5 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-teal-dark" />
                    <span>Hasil Kerja</span>
                  </div>
                  <ul className="space-y-2">
                    {step.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-start gap-2 text-xs text-ink"
                      >
                        <Check className="w-3.5 h-3.5 text-teal-dark shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ConsultationCtaBanner
        headline="Ingin Memulai dari Tahap Konsultasi?"
        description="Ceritakan kebutuhan operasional bisnis Anda. Kami bantu memetakan prioritas yang paling relevan sebelum Anda menentukan ruang lingkup kerja."
      />
    </div>
  );
};
