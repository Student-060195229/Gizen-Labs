import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CORE_SERVICES,
  SUPPORTING_SERVICES,
} from '../data/gizenData';
import { PageHeader } from '../components/PageHeader';
import { DeliveryModelsSection } from '../components/DeliveryModelsSection';
import { TechEcosystemSection } from '../components/TechEcosystemSection';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';
import { IconRenderer } from '../components/IconRenderer';
import { SEO } from '../components/SEO';
import { CheckCircle2, ArrowUpRight, Info } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const visibleServices =
    selectedFilter === 'all'
      ? CORE_SERVICES
      : CORE_SERVICES.filter((s) => s.id === selectedFilter);

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-24 sm:pt-28">
      <SEO
        title="Solutions | Pembuatan Website, Kustomisasi Skill AI, Marketing & CRM | Gizen Labs"
        description="Enam solusi inti Gizen Labs: Pembuatan Website & Aplikasi Web, Kustomisasi Skill & Asisten AI, AI Consulting & Business Strategy, Workflow Automation & AI Integration, Digital Marketing & Advertising Management, serta Customer Relationship Management (CRM) Solutions."
        keywords="Pembuatan Website, Aplikasi Web, Kustomisasi Skill AI, Asisten AI, AI Consulting, Workflow Automation, Digital Marketing, CRM Solutions, Gizen Labs"
        path="/solutions"
      />

      <PageHeader
        kicker="Solutions · Website, AI, Marketing & CRM"
        title="Six Core Solutions to Power Business Operations & Growth."
        description="Setiap layanan dirancang berangkat dari masalah bisnis aktual, lengkap dengan cakupan pekerjaan, Hasil Kerja nyata, dan pemisahan transparan antara biaya jasa Gizen Labs dan biaya platform pihak ketiga."
      />

      {/* Interactive Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter Solusi Utama"
        >
          <button
            type="button"
            onClick={() => setSelectedFilter('all')}
            className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              selectedFilter === 'all'
                ? 'bg-[#0F3D4E] text-white'
                : 'bg-white text-[#4F5B66] border border-[#D8E6E8] hover:text-[#0F3D4E]'
            }`}
          >
            Semua Solusi ({CORE_SERVICES.length})
          </button>

          {CORE_SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => setSelectedFilter(service.id)}
              className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                selectedFilter === service.id
                  ? 'bg-[#0F3D4E] text-white'
                  : 'bg-white text-[#4F5B66] border border-[#D8E6E8] hover:text-[#0F3D4E]'
              }`}
            >
              {service.number}. {service.title}
            </button>
          ))}
        </div>
      </section>

      {/* Core Solutions: Hierarchical Editorial Alternating Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 mb-20">
        {visibleServices.map((service, index) => {
          const isHighlightBand = index % 2 === 0;
          return (
            <article
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 rounded-2xl border p-7 sm:p-10 lg:p-12 ${
                isHighlightBand
                  ? 'bg-white border-[#D8E6E8]'
                  : 'bg-[#EFF5F6] border-[#D8E6E8]'
              }`}
            >
              {/* Top Header Row */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#D8E6E8]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0F3D4E] text-white flex items-center justify-center shrink-0">
                    <IconRenderer name={service.icon} className="w-6 h-6 text-[#79B8B2]" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0D7476] mb-1">
                      <span className="font-mono tabular-nums">Solution {service.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.subtitle}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.deliveryModes.join(' / ')}</span>
                    </div>
                    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0F3D4E]">
                      {service.title}
                    </h2>
                  </div>
                </div>

                <Link
                  to={`/konsultasi-proyek?solution=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0F3D4E] hover:bg-[#0D7476] text-white text-xs font-bold whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Konsultasi Layanan Ini</span>
                  <ArrowUpRight className="w-4 h-4 text-[#79B8B2]" />
                </Link>
              </div>

              {/* Description & Problem -> Solution Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
                <div className="lg:col-span-6 space-y-5">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                      Service Description
                    </h3>
                    <p className="text-sm text-[#4F5B66] leading-relaxed">
                      {service.fullDescription}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                      Customer Problems Solved
                    </h3>
                    <ul className="space-y-2">
                      {service.customerProblems.map((prob) => (
                        <li
                          key={prob}
                          className="flex items-start gap-2.5 text-sm text-[#4F5B66]"
                        >
                          <span className="font-mono text-xs font-bold text-[#0D7476] mt-0.5">
                            •
                          </span>
                          <span>{prob}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div className="p-5 rounded-xl bg-white border border-[#D8E6E8]">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                      Solution &amp; Delivery Approach
                    </h3>
                    <p className="text-sm text-[#17202A] leading-relaxed mb-3">
                      {service.solutionApproach}
                    </p>
                    <p className="text-xs text-[#4F5B66]">
                      <strong>Skema Layanan Tersedia:</strong>{' '}
                      {service.deliveryModes.join(', ')}
                    </p>
                  </div>

                  {service.commercialNote && (
                    <div className="p-4 rounded-xl bg-[#0F3D4E] text-white flex items-start gap-3 text-xs leading-relaxed">
                      <Info className="w-4 h-4 text-[#79B8B2] shrink-0 mt-0.5" />
                      <p>{service.commercialNote}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Capabilities & Deliverables Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-[#D8E6E8]">
                <div className="lg:col-span-7">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D4E] mb-3">
                    Scope of Capabilities
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="flex items-center gap-2.5 p-3 rounded-lg bg-white border border-[#D8E6E8] text-xs font-medium text-[#17202A]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0D7476] shrink-0" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D4E] mb-3">
                    Hasil Kerja
                  </h3>
                  <div className="p-5 rounded-xl bg-white border border-[#D8E6E8]">
                    <ul className="space-y-2.5">
                      {service.deliverables.map((del) => (
                        <li
                          key={del}
                          className="flex items-start gap-2.5 text-xs font-semibold text-[#0F3D4E]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#18A67E] shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Hybrid Delivery Models */}
      <section className="py-20 bg-white border-t border-[#D8E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#0D7476] mb-2">
              Hybrid Delivery Model
            </p>
            <h2 className="font-heading text-3xl font-extrabold text-[#0F3D4E] tracking-tight mb-3">
              Choose an Engagement Model Aligned with Your Business.
            </h2>
            <p className="text-sm text-[#4F5B66] leading-relaxed">
              Gizen Labs menerapkan skema layanan fleksibel: Consulting satu kali, Implementation berbasis ruang lingkup kerja, atau Managed Services secara berkelanjutan.
            </p>
          </div>
          <DeliveryModelsSection />
        </div>
      </section>

      {/* Supporting Services (Explicitly Secondary) */}
      <section
        id="supporting-services"
        className="py-20 bg-[#F7FAFB] border-t border-[#D8E6E8] scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold text-[#0D7476] mb-2">
              Supporting Services
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0F3D4E] tracking-tight mb-3">
              Supporting Services When Your System Needs Them.
            </h2>
            <p className="text-sm text-[#4F5B66] leading-relaxed">
              Selain enam solusi inti di atas, kami menyediakan layanan pendukung berikut apabila hasil Business Assessment menunjukkan relevansinya dengan tujuan bisnis Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SUPPORTING_SERVICES.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-[#D8E6E8] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-[#EFF5F6] flex items-center justify-center text-[#0F3D4E] mb-4">
                    <IconRenderer name={item.icon} className="w-4 h-4" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#0F3D4E] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#4F5B66] leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>
                <p className="pt-3 border-t border-[#D8E6E8]/70 text-[11px] text-[#0D7476] font-medium">
                  {item.whenRelevant}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tool-Agnostic Tech & Cost Separation Policy */}
      <TechEcosystemSection showCostPolicy={true} />

      <ConsultationCtaBanner />
    </div>
  );
};
