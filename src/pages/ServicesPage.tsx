import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CORE_SERVICES, SUPPORTING_SERVICES } from '../data/gizenData';
import { CoreServiceItem } from '../types';
import { PageHeader } from '../components/PageHeader';
import { ServiceVisual } from '../components/ServiceVisuals';
import { SEO } from '../components/SEO';
import { formatDeliveryMode } from '../utils/labels';
import { ArrowUpRight, ArrowRight, Check, ChevronDown } from 'lucide-react';

const CATEGORY_FILTER_LABELS: Record<string, string> = {
  'website-web-app-development': 'Website & Aplikasi Web',
  'ai-skill-customization': 'Skill & Asisten AI',
  'ai-consulting-business-strategy': 'Konsultasi AI',
  'ai-automation-integration': 'Otomasi',
  'ad-design-promotional-materials': 'Desain Iklan',
  'crm-customer-relationship-solutions': 'CRM & Prospek',
};

interface ServicePresentationConfig {
  displayTitle: string;
  displayDescription: string;
  mainBenefit: string;
  scopeOverride?: string[];
  hasCollapsibleDetails?: boolean;
}

const SERVICE_PRESENTATION: Record<string, ServicePresentationConfig> = {
  'website-web-app-development': {
    displayTitle: 'Website & Aplikasi Web untuk Bisnis',
    displayDescription:
      'Bangun website bisnis, landing page, atau aplikasi internal yang membantu pelanggan dan tim Anda menjalankan aktivitas sehari-hari.',
    mainBenefit:
      'Membuat calon pelanggan cepat memahami layanan bisnis Anda dan langsung terhubung ke formulir atau WhatsApp.',
    scopeOverride: [
      'Website bisnis',
      'Landing page',
      'Aplikasi web internal',
      'Dashboard operasional',
      'Formulir dan integrasi WhatsApp',
      'Pemeliharaan berkala sesuai kesepakatan',
    ],
    hasCollapsibleDetails: true,
  },
  'ai-skill-customization': {
    displayTitle: 'Asisten AI Sesuai SOP Tim',
    displayDescription:
      'Siapkan asisten AI yang membantu tim menyusun jawaban, merangkum dokumen, dan menyiapkan draf pekerjaan sesuai panduan bisnis.',
    mainBenefit:
      'Mengurangi waktu menyunting hasil AI yang terlalu umum karena aturan SOP dan gaya bahasa sudah terpasang.',
    hasCollapsibleDetails: true,
  },
  'ai-consulting-business-strategy': {
    displayTitle: 'Konsultasi & Strategi AI Bisnis',
    displayDescription:
      'Kami membantu memetakan kebutuhan, memilih alat yang sesuai, dan menyusun prioritas penerapan AI secara bertahap.',
    mainBenefit:
      'Menghindari pembelian software yang tidak terpakai dengan memulai dari hambatan operasional yang paling berdampak.',
  },
  'ai-automation-integration': {
    displayTitle: 'Otomasi Alur Kerja & Integrasi AI',
    displayDescription:
      'Hubungkan formulir, spreadsheet, email, dan aplikasi bisnis agar pekerjaan berulang lebih mudah dikelola.',
    mainBenefit:
      'Mengurangi salin-tempel manual antar aplikasi sehingga data masuk langsung tercatat dan tim mendapat pengingat.',
  },
  'ad-design-promotional-materials': {
    displayTitle: 'Desain Iklan & Materi Promosi',
    displayDescription:
      'Siapkan materi promosi yang konsisten untuk kebutuhan media sosial, katalog, landing page, dan kanal bisnis.',
    mainBenefit:
      'Menjaga kerapian identitas visual di berbagai kanal promosi lengkap dengan template yang mudah diedit ulang tim.',
  },
  'crm-customer-relationship-solutions': {
    displayTitle: 'CRM & Pengelolaan Prospek',
    displayDescription:
      'Rapikan pencatatan calon pelanggan, pantau tahapan penjualan, dan siapkan pengingat tindak lanjut untuk tim.',
    mainBenefit:
      'Mencegah calon pembeli terlambat dihubungi karena seluruh riwayat pertanyaan dan status penawaran tercatat rapi.',
  },
};

interface ServiceSectionProps {
  service: CoreServiceItem;
  layout:
    | 'flagship-text-left'
    | 'flagship-visual-left'
    | 'document-split'
    | 'process-wide'
    | 'gallery-left'
    | 'pipeline-wide';
}

const ServiceDetailDrawer: React.FC<{ service: CoreServiceItem }> = ({ service }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-5 pt-4 border-t border-border-base">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full min-h-[42px] flex items-center justify-between gap-3 text-left text-xs font-semibold text-navy hover:text-teal-dark cursor-pointer transition-colors"
      >
        <span>Rincian Kebutuhan, Skema Kerja &amp; Ketentuan Akun</span>
        <ChevronDown
          className={`w-4 h-4 text-teal-dark shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <div className="accordion-panel" data-open={open ? 'true' : 'false'}>
        <div className="accordion-inner">
          <div className="pt-3 space-y-4 text-[13px] text-ink-muted leading-relaxed">
            <div>
              <p className="text-xs font-semibold text-navy mb-1.5">
                Kendala yang Sering Ditemui
              </p>
              <ul className="space-y-1.5">
                {service.customerProblems.map((prob) => (
                  <li key={prob} className="flex items-start gap-2">
                    <span className="text-teal-dark font-bold" aria-hidden="true">
                      ·
                    </span>
                    <span>{prob}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold text-navy mb-1">
                Skema Layanan Tersedia
              </p>
              <p>{service.deliveryModes.map(formatDeliveryMode).join(' · ')}</p>
            </div>

            {service.commercialNote && (
              <div className="rounded-[var(--radius-control)] border border-border-base bg-bg-main p-3.5 text-xs text-ink-muted">
                {service.commercialNote}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ServiceScopeAndDeliverables: React.FC<{
  capabilities: string[];
  deliverables: string[];
  columns?: boolean;
}> = ({ capabilities, deliverables, columns = false }) => (
  <div
    className={
      columns
        ? 'grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-6 border-t border-border-base'
        : 'space-y-6 pt-5 border-t border-border-base'
    }
  >
    <div>
      <h3 className="text-xs font-bold tracking-wide text-navy mb-3">
        Cakupan Pekerjaan
      </h3>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[13px] text-ink">
        {capabilities.map((cap) => (
          <li key={cap} className="flex items-start gap-2 leading-snug">
            <span className="text-teal-dark font-bold shrink-0" aria-hidden="true">
              ·
            </span>
            <span>{cap}</span>
          </li>
        ))}
      </ul>
    </div>

    <div>
      <h3 className="text-xs font-bold tracking-wide text-navy mb-3">
        Hasil Kerja
      </h3>
      <ul className="space-y-2 text-[13px] text-ink font-medium">
        {deliverables.map((del) => (
          <li key={del} className="flex items-start gap-2">
            <Check className="w-4 h-4 text-teal-dark shrink-0 mt-0.5" aria-hidden="true" />
            <span className="leading-snug">{del}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const ServiceShowcaseBlock: React.FC<ServiceSectionProps> = ({ service, layout }) => {
  const presentation = SERVICE_PRESENTATION[service.id];
  const displayTitle = presentation?.displayTitle ?? service.title;
  const displayDescription = presentation?.displayDescription ?? service.shortDescription;
  const mainBenefit = presentation?.mainBenefit ?? service.solutionApproach;
  const scopeList = presentation?.scopeOverride ?? service.capabilities;
  const consultLink = `/konsultasi-proyek?solution=${encodeURIComponent(service.title)}`;

  const isWideStacked = layout === 'process-wide' || layout === 'pipeline-wide';
  const visualFirst = layout === 'flagship-visual-left' || layout === 'gallery-left';

  const bandBackground =
    layout === 'flagship-visual-left' || layout === 'gallery-left'
      ? 'bg-surface-white border-y border-border-base'
      : layout === 'process-wide'
        ? 'bg-bg-secondary border-y border-border-base'
        : 'bg-bg-main';

  const headerMeta = (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mb-2.5">
      <span className="inline-flex items-center gap-2 whitespace-nowrap">
        <span className="font-mono font-semibold text-teal-dark tabular-nums">
          {service.number}
        </span>
        <span className="text-ink-muted/50" aria-hidden="true">
          ·
        </span>
        <span className="font-semibold text-teal-dark">
          {layout.startsWith('flagship') ? 'Layanan Unggulan' : service.subtitle}
        </span>
      </span>
      {displayTitle !== service.title && (
        <span className="inline-flex items-center gap-2 text-ink-muted">
          <span className="text-ink-muted/50 hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span>{service.title}</span>
        </span>
      )}
    </div>
  );

  const ctaButton = (
    <Link
      to={consultLink}
      className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[var(--radius-control)] bg-navy hover:bg-teal-dark text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
    >
      <span>Konsultasi Layanan Ini</span>
      <ArrowUpRight className="w-4 h-4 text-teal transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );

  if (isWideStacked) {
    return (
      <section id={service.id} className={`scroll-mt-24 py-12 sm:py-16 ${bandBackground}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              {headerMeta}
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink tracking-tight leading-snug">
                {displayTitle}
              </h2>
              <p className="mt-2.5 text-[15px] text-ink-muted leading-relaxed">
                {displayDescription}
              </p>
              <p className="mt-2.5 text-[13px] text-ink font-medium leading-relaxed">
                <span className="text-teal-dark font-semibold">Manfaat utama: </span>
                {mainBenefit}
              </p>
            </div>
            <div>{ctaButton}</div>
          </div>

          <ServiceVisual serviceId={service.id} variant="solutions" />

          <ServiceScopeAndDeliverables
            capabilities={scopeList}
            deliverables={service.deliverables}
            columns
          />

          {service.commercialNote && (
            <p className="text-xs text-ink-muted pt-3 border-t border-border-base/80 max-w-3xl">
              {service.commercialNote}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section id={service.id} className={`scroll-mt-24 py-12 sm:py-16 ${bandBackground}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div
            className={`lg:col-span-5 space-y-5 ${
              visualFirst ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <div>
              {headerMeta}
              <h2
                className={`font-heading font-extrabold text-ink tracking-tight leading-snug ${
                  layout.startsWith('flagship')
                    ? 'text-2xl sm:text-[2rem]'
                    : 'text-2xl sm:text-3xl'
                }`}
              >
                {displayTitle}
              </h2>
              <p className="mt-3 text-[15px] text-ink-muted leading-relaxed">
                {displayDescription}
              </p>
              <p className="mt-3 text-[13px] text-ink font-medium leading-relaxed">
                <span className="text-teal-dark font-semibold">Manfaat utama: </span>
                {mainBenefit}
              </p>
            </div>

            <div>{ctaButton}</div>

            <ServiceScopeAndDeliverables
              capabilities={scopeList}
              deliverables={service.deliverables}
            />

            {presentation?.hasCollapsibleDetails && (
              <ServiceDetailDrawer service={service} />
            )}

            {!presentation?.hasCollapsibleDetails && service.commercialNote && (
              <p className="text-xs text-ink-muted pt-3 border-t border-border-base">
                {service.commercialNote}
              </p>
            )}
          </div>

          <div
            className={`lg:col-span-7 ${
              visualFirst ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <ServiceVisual serviceId={service.id} variant="solutions" />
          </div>
        </div>
      </div>
    </section>
  );
};

const LAYOUT_BY_SERVICE_ID: Record<string, ServiceSectionProps['layout']> = {
  'website-web-app-development': 'flagship-text-left',
  'ai-skill-customization': 'flagship-visual-left',
  'ai-consulting-business-strategy': 'document-split',
  'ai-automation-integration': 'process-wide',
  'ad-design-promotional-materials': 'gallery-left',
  'crm-customer-relationship-solutions': 'pipeline-wide',
};

export const ServicesPage: React.FC = () => {
  const location = useLocation();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  useEffect(() => {
    const hashId = location.hash.replace('#', '').trim();
    if (!hashId) return;

    const isCoreServiceHash = CORE_SERVICES.some((s) => s.id === hashId);
    if (isCoreServiceHash && selectedFilter !== 'all') {
      setSelectedFilter('all');
    }

    const timer = window.setTimeout(() => {
      const target = document.getElementById(hashId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);

    return () => window.clearTimeout(timer);
  }, [location.hash]);

  const isFiltered = selectedFilter !== 'all';
  const flagshipServices = CORE_SERVICES.slice(0, 2);
  const secondaryCoreServices = CORE_SERVICES.slice(2);
  const filteredServices = CORE_SERVICES.filter((s) => s.id === selectedFilter);

  return (
    <div className="min-h-screen bg-bg-main text-ink pt-24 sm:pt-28 pb-16">
      <SEO
        title="Solusi Digital & AI | Website, Asisten AI, Otomasi, Desain & CRM | Gizen Labs"
        description="Temukan layanan website, otomasi, asisten AI, desain promosi, dan CRM yang disesuaikan dengan kebutuhan operasional bisnis Anda."
        keywords="Pembuatan Website, Aplikasi Web, Kustomisasi Skill AI, Asisten AI, AI Consulting, Workflow Automation, Desain Iklan, Materi Promosi, CRM & Lead Management, Gizen Labs"
        path="/solutions"
      />

      <PageHeader
        kicker="Solusi Digital & AI"
        title="Solusi Digital untuk Operasional & Promosi Bisnis"
        description="Temukan layanan website, otomasi, asisten AI, desain promosi, dan CRM yang disesuaikan dengan kebutuhan operasional bisnis Anda."
      />

      {/* Navigasi Kategori: membungkus rapi pada layar kecil agar semua pilihan langsung terlihat */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 sm:mb-6">
        <div className="pb-4 border-b border-border-base flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <span className="font-semibold text-navy">Pilih Kategori Layanan</span>
            <span>
              Menampilkan{' '}
              <strong className="text-ink tabular-nums">
                {isFiltered ? filteredServices.length : CORE_SERVICES.length}
              </strong>{' '}
              dari {CORE_SERVICES.length} solusi inti
            </span>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter kategori solusi layanan"
          >
            <button
              type="button"
              onClick={() => setSelectedFilter('all')}
              aria-pressed={selectedFilter === 'all'}
              className={`min-h-[40px] px-4 py-2 rounded-[var(--radius-control)] text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                selectedFilter === 'all'
                  ? 'bg-navy text-white border-navy'
                  : 'bg-surface-white text-ink-muted border-border-base hover:border-teal-dark hover:text-ink'
              }`}
            >
              Semua ({CORE_SERVICES.length})
            </button>

            {CORE_SERVICES.map((service) => {
              const active = selectedFilter === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedFilter(service.id)}
                  aria-pressed={active}
                  className={`min-h-[40px] px-4 py-2 rounded-[var(--radius-control)] text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                    active
                      ? 'bg-navy text-white border-navy'
                      : 'bg-surface-white text-ink-muted border-border-base hover:border-teal-dark hover:text-ink'
                  }`}
                >
                  {CATEGORY_FILTER_LABELS[service.id] || service.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enam Layanan Utama dengan Variasi Komposisi */}
      <div key={selectedFilter} className="filter-fade">
        {isFiltered ? (
          filteredServices.map((service) => (
            <ServiceShowcaseBlock
              key={service.id}
              service={service}
              layout={LAYOUT_BY_SERVICE_ID[service.id] ?? 'document-split'}
            />
          ))
        ) : (
          <>
            {flagshipServices.map((service) => (
              <ServiceShowcaseBlock
                key={service.id}
                service={service}
                layout={LAYOUT_BY_SERVICE_ID[service.id] ?? 'flagship-text-left'}
              />
            ))}

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-2 border-t border-border-base">
              <p className="text-xs font-semibold text-teal-dark mb-1">
                Layanan Inti Lainnya
              </p>
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-ink">
                Konsultasi Strategi, Otomasi Alur Kerja, Desain Promosi &amp; CRM
              </h2>
            </section>

            {secondaryCoreServices.map((service) => (
              <ServiceShowcaseBlock
                key={service.id}
                service={service}
                layout={LAYOUT_BY_SERVICE_ID[service.id] ?? 'document-split'}
              />
            ))}
          </>
        )}
      </div>

      {/* Layanan Pendukung */}
      <section
        id="supporting-services"
        className="bg-surface-white border-t border-border-base py-14 sm:py-16 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold text-teal-dark mb-1.5">
              Layanan Pendukung
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
              Pendampingan Tambahan Sesuai Kebutuhan Tim
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SUPPORTING_SERVICES.map((item, idx) => (
              <div
                key={item.id}
                className="pt-5 border-t border-border-base flex flex-col gap-2.5"
              >
                <span className="font-mono text-xs font-semibold text-teal-dark tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-heading text-lg font-bold text-ink leading-snug">
                  {item.title}
                </h3>
                <p className="text-[14px] text-ink-muted leading-relaxed">
                  {item.description}
                </p>
                <p className="text-xs text-teal-dark font-medium leading-relaxed mt-auto pt-1">
                  {item.whenRelevant}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigasi Langkah Selanjutnya + Foto Ruang Kerja Nyata (CC0 Wikimedia Commons, tanpa manusia) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 mt-4 border-t border-border-base">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-4 rounded-[var(--radius-card)] overflow-hidden border border-border-base bg-surface-white aspect-[3/2]">
            <img
              src="/images/workspace-desk-neat.jpg"
              width={1280}
              height={853}
              alt="Meja kerja rapi dengan laptop, monitor, lampu meja, dan tanaman di ruang kantor terang"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 items-start">
            <div>
              <p className="text-xs font-semibold text-teal-dark mb-1.5">Tahapan Kerja</p>
              <p className="text-[13px] text-ink-muted mb-3 leading-relaxed">
                Pelajari alur konsultasi, implementasi, dan pendampingan rutin dari awal hingga serah terima.
              </p>
              <Link
                to="/how-we-work"
                className="group inline-flex items-center gap-1.5 min-h-[40px] text-xs font-bold text-navy hover:text-teal-dark"
              >
                <span>Lihat Cara Kerja</span>
                <ArrowRight className="w-3.5 h-3.5 text-teal-dark transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
            </div>

            <div>
              <p className="text-xs font-semibold text-teal-dark mb-1.5">
                Transparansi Biaya
              </p>
              <p className="text-[13px] text-ink-muted mb-3 leading-relaxed">
                Pahami pemisahan biaya jasa dari biaya langganan aplikasi pihak ketiga, domain, dan hosting.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
                <Link
                  to="/#biaya-transparan"
                  className="inline-flex items-center gap-1 min-h-[40px] text-navy hover:text-teal-dark"
                >
                  <span>Ringkasan Biaya</span>
                  <ArrowRight className="w-3.5 h-3.5 text-teal-dark" />
                </Link>
                <Link to="/faq" className="min-h-[40px] inline-flex items-center text-teal-dark hover:text-navy">
                  Lihat FAQ
                </Link>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-teal-dark mb-1.5">Siap Diskusi?</p>
              <p className="text-[13px] text-ink-muted mb-3 leading-relaxed">
                Ceritakan hambatan harian tim agar kami bantu menentukan solusi yang paling relevan.
              </p>
              <Link
                to="/konsultasi-proyek"
                className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[var(--radius-control)] bg-navy hover:bg-teal-dark text-white text-xs font-semibold whitespace-nowrap transition-colors"
              >
                <span>Jadwalkan Konsultasi</span>
                <ArrowUpRight className="w-4 h-4 text-teal transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
