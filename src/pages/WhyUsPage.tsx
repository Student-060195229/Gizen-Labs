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
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-24 sm:pt-28">
      <SEO
        title="Why Gizen Labs — Business-First & Tool-Agnostic AI Partner"
        description="Enam alasan bekerja sama dengan Gizen Labs: pendekatan business-first, implementasi praktis, pemilihan tools fleksibel (tool-agnostic), transparansi biaya, delivery terstruktur, dan opsi Managed Services."
        keywords="Why Gizen Labs, Tool-Agnostic AI Consultant, Transparent AI Implementation Pricing, Business-First AI"
        path="/why-us"
      />

      <PageHeader
        kicker="Why Gizen Labs · Value Pillars"
        title="Berangkat dari Masalah Bisnis, Bebas Keterikatan Vendor."
        description="Kami mengutamakan kejelasan ruang lingkup, solusi yang mudah dioperasikan oleh tim Anda, serta pemisahan biaya yang transparan antara jasa profesional dan langganan platform pihak ketiga."
      />

      {/* 6 Why Us Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-white p-7 rounded-2xl border border-[#D8E6E8] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-[#EFF5F6] flex items-center justify-center text-[#0F3D4E]">
                    <IconRenderer name={pillar.icon} className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-[#0D7476] tabular-nums">
                    {pillar.number}.
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#0D7476] mb-1">
                  {pillar.highlight}
                </p>
                <h2 className="font-heading text-xl font-extrabold text-[#0F3D4E] mb-2.5">
                  {pillar.title}
                </h2>
                <p className="text-sm text-[#4F5B66] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
              <div className="pt-4 mt-6 border-t border-[#D8E6E8]/70 flex items-center gap-2 text-xs font-semibold text-[#18A67E]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Prinsip Kerja Gizen Labs</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Commercial & Subscription Transparency */}
      <section className="py-16 bg-white border-y border-[#D8E6E8] mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#0D7476] mb-2">
              Cost &amp; Ownership Clarity
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0F3D4E] tracking-tight mb-3">
              Struktur Biaya &amp; Kepemilikan yang Terbuka Sejak Awal.
            </h2>
            <p className="text-sm text-[#4F5B66] leading-relaxed">
              Setiap komponen biaya dibedakan dengan tegas agar pemilik bisnis mengetahui alokasi investasi teknologi dan jasa secara jelas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {THIRD_PARTY_COST_POLICY.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8]"
              >
                <p className="text-xs font-semibold text-[#0D7476] mb-1">
                  Dibayarkan ke: {item.paidTo}
                </p>
                <h3 className="font-heading text-base font-bold text-[#0F3D4E] mb-2">
                  {item.label}
                </h3>
                <p className="text-xs text-[#4F5B66] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flexible Engagement Modes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#0D7476] mb-2">
            Hybrid Engagement Models
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0F3D4E] tracking-tight">
            Mulai dari Konsultasi Hingga Pendampingan Berkelanjutan.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DELIVERY_MODELS.map((model) => (
            <div
              key={model.id}
              className="bg-white rounded-2xl border border-[#D8E6E8] p-7"
            >
              <span className="font-mono text-xs font-bold text-[#0D7476] block mb-2">
                Model {model.code} · {model.subtitle}
              </span>
              <h3 className="font-heading text-xl font-extrabold text-[#0F3D4E] mb-2">
                {model.name}
              </h3>
              <p className="text-xs text-[#4F5B66] leading-relaxed mb-4">
                {model.description}
              </p>
              <p className="text-xs font-semibold text-[#0F3D4E] pt-3 border-t border-[#D8E6E8]/70">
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
