import React from 'react';
import {
  WHY_US_PILLARS,
  THIRD_PARTY_COST_POLICY,
  DELIVERY_MODELS,
} from '../data/gizenData';
import { PageHeader } from '../components/PageHeader';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';
import { IconRenderer } from '../components/IconRenderer';
import { SEO } from '../components/SEO';
import { CheckCircle2 } from 'lucide-react';

export const WhyUsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg-main text-ink pt-24 sm:pt-28">
      <SEO
        title="Mengapa Gizen Labs | Mitra Praktis & Independen"
        description="Enam pilar kerja Gizen Labs: fokus masalah bisnis, implementasi praktis, bebas keterikatan vendor, pemisahan biaya jelas, alur terstruktur, dan pendampingan berkelanjutan."
        keywords="Mengapa Gizen Labs, AI Consulting, Transparansi Biaya, Managed Services"
        path="/why-us"
      />

      <PageHeader
        kicker="Mengapa Gizen Labs"
        title="Berangkat dari Kebutuhan Bisnis, Bebas Keterikatan Vendor."
        description="Kami mengutamakan kejelasan ruang lingkup kerja, solusi yang mudah dioperasikan tim Anda, serta pemisahan biaya yang transparan dari langganan platform pihak ketiga."
      />

      {/* 6 Pilar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-surface-white p-7 rounded-[var(--radius-card)] border border-border-base flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-10 h-10 rounded-[var(--radius-control)] bg-bg-secondary flex items-center justify-center text-navy">
                    <IconRenderer name={pillar.icon} className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-teal-dark tabular-nums">
                    {pillar.number}.
                  </span>
                </div>
                <p className="text-xs font-semibold text-teal-dark mb-1">
                  {pillar.highlight}
                </p>
                <h2 className="font-heading text-xl font-bold text-ink mb-2.5">
                  {pillar.title}
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>
              <div className="pt-4 mt-6 border-t border-border-base flex items-center gap-2 text-xs font-semibold text-teal-dark">
                <CheckCircle2 className="w-4 h-4" />
                <span>Prinsip Kerja Gizen Labs</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Transparansi Biaya & Kepemilikan */}
      <section className="py-16 bg-surface-white border-y border-border-base mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-teal-dark mb-2">
              Kejelasan Biaya &amp; Kepemilikan
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink tracking-tight mb-3">
              Struktur Biaya &amp; Kepemilikan yang Transparan Sejak Awal.
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Setiap komponen biaya dibedakan dengan tegas agar pemilik bisnis mengetahui alokasi jasa dan langganan aplikasi secara jelas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {THIRD_PARTY_COST_POLICY.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-[var(--radius-card)] bg-bg-main border border-border-base"
              >
                <p className="text-xs font-semibold text-teal-dark mb-1">
                  Dibayarkan ke: {item.paidTo}
                </p>
                <h3 className="font-heading text-base font-bold text-ink mb-2">
                  {item.label}
                </h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skema Kerja Sama */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-teal-dark mb-2">
            Skema Kerja Sama Fleksibel
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Dari Konsultasi Satu Kali hingga Pendampingan Rutin.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DELIVERY_MODELS.map((model) => (
            <div
              key={model.id}
              className="bg-surface-white rounded-[var(--radius-card)] border border-border-base p-7"
            >
              <span className="font-mono text-xs font-semibold text-teal-dark block mb-2">
                {model.subtitle}
              </span>
              <h3 className="font-heading text-xl font-bold text-ink mb-2">
                {model.name}
              </h3>
              <p className="text-xs text-ink-muted leading-relaxed mb-4">
                {model.description}
              </p>
              <p className="text-xs font-semibold text-navy pt-3 border-t border-border-base">
                {model.engagementBasis}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ConsultationCtaBanner />
    </div>
  );
};
