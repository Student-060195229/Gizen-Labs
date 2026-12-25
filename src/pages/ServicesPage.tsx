import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CORE_SERVICES,
  SUPPORTING_SERVICES,
} from '../data/gizenData';
import { CoreServiceItem } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SEO } from '../components/SEO';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

const SHORT_FILTER_LABELS: Record<string, string> = {
  'website-web-app-development': 'Website & Web App',
  'ai-skill-customization': 'Skill & Asisten AI',
  'ai-consulting-business-strategy': 'AI Consulting',
  'ai-automation-integration': 'Automation',
  'ad-design-promotional-materials': 'Desain Iklan',
  'crm-customer-relationship-solutions': 'CRM & Leads',
};

interface ServiceBandProps {
  service: CoreServiceItem;
  isFlagship: boolean;
  tinted?: boolean;
}

const ServiceBand: React.FC<ServiceBandProps> = ({
  service,
  isFlagship,
  tinted = false,
}) => (
  <article
    id={service.id}
    className={`scroll-mt-24 py-8 sm:py-10 border-t border-[#D8E6E8] ${
      tinted ? 'bg-[#EFF5F6] -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8' : ''
    }`}
  >
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-[#0D7476] mb-1.5">
          {isFlagship ? 'Layanan Unggulan' : service.subtitle}
        </p>
        <h2
          className={`font-heading font-extrabold text-[#0F3D4E] tracking-tight ${
            isFlagship ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
          }`}
        >
          {service.title}
        </h2>
        <p className="text-sm text-[#4F5B66] leading-relaxed mt-2">
          {service.shortDescription}
        </p>
      </div>

      <Link
        to={`/konsultasi-proyek?solution=${encodeURIComponent(service.title)}`}
        className="group inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#0F3D4E] hover:bg-[#0D7476] active:scale-[0.99] text-white text-xs font-bold whitespace-nowrap shrink-0 transition-[background-color,transform] duration-150"
      >
        <span>Konsultasi Layanan Ini</span>
        <ArrowUpRight className="w-4 h-4 text-[#79B8B2] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </div>

    {/* Single compact 2-column grid: Scope vs Hasil Kerja + delivery note */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-[#D8E6E8]/70">
      <div className="lg:col-span-7">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D4E] mb-3">
          Cakupan Layanan
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-sm text-[#17202A]">
          {service.capabilities.map((cap) => (
            <li key={cap} className="pb-1.5 border-b border-[#D8E6E8]/60">
              {cap}
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D4E] mb-3">
            Hasil Kerja
          </h3>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#0F3D4E] font-medium">
            {service.deliverables.map((del) => (
              <li key={del} className="flex items-start gap-2">
                <span className="text-[#18A67E] font-bold leading-5" aria-hidden="true">
                  +
                </span>
                <span className="leading-5">{del}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-3 border-t border-[#D8E6E8]/60 space-y-2">
          <p className="text-xs text-[#4F5B66]">
            <strong className="text-[#0F3D4E]">Skema Layanan Tersedia:</strong>{' '}
            {service.deliveryModes.join(', ')}
          </p>
          {service.commercialNote && (
            <p className="border-l-2 border-[#0D7476] pl-3 text-xs text-[#4F5B66] leading-relaxed">
              {service.commercialNote}
            </p>
          )}
        </div>
      </div>
    </div>
  </article>
);

export const ServicesPage: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const isFiltered = selectedFilter !== 'all';
  const flagshipServices = CORE_SERVICES.slice(0, 2);
  const secondaryCoreServices = CORE_SERVICES.slice(2);
  const filteredServices = CORE_SERVICES.filter((s) => s.id === selectedFilter);

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-24 sm:pt-28 pb-16">
      <SEO
        title="Solutions | Website, Skill AI, Desain Iklan & CRM | Gizen Labs"
        description="Enam solusi inti Gizen Labs: Pembuatan Website & Aplikasi Web, Kustomisasi Skill & Asisten AI, AI Consulting & Business Strategy, Workflow Automation & AI Integration, Desain Iklan & Materi Promosi, serta CRM & Lead Management."
        keywords="Pembuatan Website, Aplikasi Web, Kustomisasi Skill AI, Asisten AI, AI Consulting, Workflow Automation, Desain Iklan, Materi Promosi, CRM & Lead Management, Gizen Labs"
        path="/solutions"
      />

      <PageHeader
        kicker="Solutions"
        title="Six Core Solutions for Business Operations & Promotion."
        description="Ringkasan cakupan kerja, Hasil Kerja, dan pemisahan transparan antara biaya jasa Gizen Labs dan biaya platform pihak ketiga."
      />

      {/* Single-Line Scrollable Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <div
          className="flex items-center gap-6 border-b border-[#D8E6E8] overflow-x-auto flex-nowrap"
          role="group"
          aria-label="Filter Solusi Utama"
        >
          <button
            type="button"
            onClick={() => setSelectedFilter('all')}
            className={`pb-3 text-xs font-bold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
              selectedFilter === 'all'
                ? 'border-[#0F3D4E] text-[#0F3D4E]'
                : 'border-transparent text-[#4F5B66] hover:text-[#0F3D4E]'
            }`}
          >
            Semua ({CORE_SERVICES.length})
          </button>

          {CORE_SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => setSelectedFilter(service.id)}
              className={`pb-3 text-xs font-bold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                selectedFilter === service.id
                  ? 'border-[#0F3D4E] text-[#0F3D4E]'
                  : 'border-transparent text-[#4F5B66] hover:text-[#0F3D4E]'
              }`}
            >
              {SHORT_FILTER_LABELS[service.id] || service.title}
            </button>
          ))}
        </div>
      </section>

      {/* Core Solutions: Compact Open Editorial Bands (2 Flagship + 4 Other Core) */}
      <section
        key={selectedFilter}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 filter-fade"
      >
        {isFiltered ? (
          filteredServices.map((service, idx) => (
            <ServiceBand
              key={service.id}
              service={service}
              isFlagship={service.id === CORE_SERVICES[0].id || service.id === CORE_SERVICES[1].id}
              tinted={idx % 2 === 1}
            />
          ))
        ) : (
          <>
            {flagshipServices.map((service, idx) => (
              <ServiceBand
                key={service.id}
                service={service}
                isFlagship={true}
                tinted={idx === 1}
              />
            ))}

            <div className="pt-10 pb-3 border-t border-[#0F3D4E]/15">
              <p className="text-xs font-semibold text-[#0D7476] mb-1">
                Solusi Inti Lainnya
              </p>
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0F3D4E]">
                Strategi, Otomatisasi, Desain Promosi &amp; CRM.
              </h2>
            </div>

            {secondaryCoreServices.map((service, idx) => (
              <ServiceBand
                key={service.id}
                service={service}
                isFlagship={false}
                tinted={idx % 2 === 1}
              />
            ))}
          </>
        )}
      </section>

      {/* Supporting Services */}
      <section
        id="supporting-services"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 mt-6 border-t border-[#D8E6E8] scroll-mt-24"
      >
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold text-[#0D7476] mb-1.5">
            Supporting Services
          </p>
          <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0F3D4E] tracking-tight">
            Layanan Pendukung Saat Dibutuhkan.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SUPPORTING_SERVICES.map((item) => (
            <div key={item.id} className="pt-4 border-t border-[#D8E6E8]">
              <h3 className="font-heading text-base font-bold text-[#0F3D4E] mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4F5B66] leading-relaxed mb-2">
                {item.description}
              </p>
              <p className="text-xs text-[#0D7476] font-medium">
                {item.whenRelevant}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Concise Next-Step Navigation Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 mt-12 border-t border-[#D8E6E8]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div>
            <p className="text-xs font-semibold text-[#0D7476] mb-1">
              Tahapan Kerja
            </p>
            <p className="text-xs sm:text-sm text-[#4F5B66] mb-2.5 leading-relaxed">
              Lihat skema Consulting, Implementation, Managed Services, dan 7 tahap kerja kami.
            </p>
            <Link
              to="/how-we-work"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F3D4E] hover:text-[#0D7476]"
            >
              <span>Lihat Cara Kerja</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0D7476]" />
            </Link>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#0D7476] mb-1">
              Biaya &amp; Pertanyaan Umum
            </p>
            <p className="text-xs sm:text-sm text-[#4F5B66] mb-2.5 leading-relaxed">
              Pelajari pemisahan biaya jasa dari langganan tools pihak ketiga serta kepemilikan akun.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
              <Link
                to="/#biaya-transparan"
                className="inline-flex items-center gap-1 text-[#0F3D4E] hover:text-[#0D7476]"
              >
                <span>Ringkasan Biaya</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0D7476]" />
              </Link>
              <Link
                to="/faq"
                className="text-[#0D7476] hover:text-[#0F3D4E]"
              >
                Lihat FAQ
              </Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#0D7476] mb-1">
              Siap Diskusi?
            </p>
            <p className="text-xs sm:text-sm text-[#4F5B66] mb-2.5 leading-relaxed">
              Ceritakan kebutuhan website, asisten AI, desain iklan, atau CRM bisnis Anda.
            </p>
            <Link
              to="/konsultasi-proyek"
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#0F3D4E] hover:bg-[#0D7476] text-white text-xs font-bold transition-colors"
            >
              <span>Jadwalkan Konsultasi</span>
              <ArrowUpRight className="w-4 h-4 text-[#79B8B2]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
