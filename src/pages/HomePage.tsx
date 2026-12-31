import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  COMPANY_DETAILS,
  CORE_SERVICES,
  CASE_STUDIES,
} from '../data/gizenData';
import { CaseStudyItem } from '../types';
import { WelcomeInteractiveHero } from '../components/WelcomeInteractiveHero';
import { ServiceVisual } from '../components/ServiceVisuals';
import { CaseStudyPreview } from '../components/CaseStudyPreviews';
import { DeliveryModelsSection } from '../components/DeliveryModelsSection';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';
import { Reveal } from '../components/Reveal';
import { SEO } from '../components/SEO';
import { SectionHeading, CaseStudyCard } from '../components/ui';
import { ArrowRight } from 'lucide-react';

const HOMEPAGE_PROBLEMS = [
  {
    number: '01',
    title: 'Administrasi dan Input Data Berulang',
    description:
      'Tim menghabiskan waktu untuk menyalin data, merangkum dokumen, dan memperbarui spreadsheet secara manual.',
    links: [
      {
        label: 'Otomasi Alur Kerja',
        to: '/solutions#ai-automation-integration',
      },
    ],
  },
  {
    number: '02',
    title: 'Prospek Terlambat Ditindaklanjuti',
    description:
      'Pertanyaan calon pelanggan tersebar di berbagai kanal sehingga tindak lanjut mudah terlewat.',
    links: [
      {
        label: 'CRM & Lead Management',
        to: '/solutions#crm-customer-relationship-solutions',
      },
    ],
  },
  {
    number: '03',
    title: 'Website Belum Menghasilkan Prospek',
    description:
      'Calon pelanggan kesulitan memahami layanan atau menghubungi bisnis Anda melalui website.',
    links: [
      {
        label: 'Pembuatan Website',
        to: '/solutions#website-web-app-development',
      },
    ],
  },
  {
    number: '04',
    title: 'Materi Promosi dan Hasil AI Belum Konsisten',
    description:
      'Tim memerlukan materi promosi dan hasil kerja AI yang sesuai dengan identitas merek serta SOP.',
    links: [
      {
        label: 'Desain Promosi',
        to: '/solutions#ad-design-promotional-materials',
      },
      {
        label: 'Asisten AI',
        to: '/solutions#ai-skill-customization',
      },
    ],
  },
] as const;

const COST_SEPARATION_POINTS = [
  {
    number: '01',
    title: 'Biaya Jasa Gizen Labs',
    note: 'Sesuai ruang lingkup pekerjaan',
    desc: 'Biaya konsultasi, pembuatan website, otomasi, asisten AI, atau desain materi promosi mengikuti ruang lingkup yang disepakati bersama.',
  },
  {
    number: '02',
    title: 'Langganan Aplikasi dan API',
    note: 'Akun milik bisnis Anda',
    desc: 'Biaya platform pihak ketiga dan pemakaian API mengikuti paket serta ketentuan masing-masing penyedia layanan.',
  },
  {
    number: '03',
    title: 'Domain, Hosting, dan Iklan',
    note: 'Terpisah dari biaya jasa',
    desc: 'Biaya domain, hosting, lisensi aset stok, maupun anggaran iklan mandiri tetap terpisah dari biaya jasa Gizen Labs.',
  },
] as const;

export const HomePage: React.FC = () => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyItem | null>(null);

  // Homepage shows 1 featured case study + 2 additional = 3 max
  const featuredCaseStudy = CASE_STUDIES[0];
  const secondaryCaseStudies = CASE_STUDIES.slice(1, 3);

  return (
    <div className="min-h-screen bg-bg-main text-ink">
      <SEO
        title="Gizen Labs | Website, Otomasi & Asisten AI untuk Bisnis"
        description="Gizen Labs membantu pemilik usaha membangun website, merapikan alur kerja, menyiapkan materi promosi, dan menerapkan asisten AI sesuai kebutuhan operasional tim."
        keywords="Pembuatan Website, Aplikasi Web, Kustomisasi Skill AI, Asisten AI, AI Consulting, Workflow Automation, Desain Iklan, Materi Promosi, CRM & Lead Management, Gizen Labs"
        path="/"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ProfessionalService',
          name: 'Gizen Labs',
          url: 'https://gizen.web.id/',
          logo: 'https://gizen.web.id/logo.png',
          slogan: COMPANY_DETAILS.tagline,
          description: COMPANY_DETAILS.positioning,
          telephone: '+6282337729193',
          email: COMPANY_DETAILS.email,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Pucanganom, Kebonsari',
            addressLocality: 'Madiun',
            addressRegion: 'Jawa Timur',
            addressCountry: 'ID',
          },
        }}
      />

      {/* 1. Hero — Dipertahankan sesuai arah desain yang disepakati */}
      <WelcomeInteractiveHero />

      {/* 2. Masalah Bisnis — Sticky Editorial Intro + 4 Ruled Operational Problems */}
      <section className="py-16 sm:py-24 bg-surface-white border-b border-border-base">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
              <SectionHeading
                kicker="Masalah Bisnis"
                title="Masalah Operasional yang Bisa Kami Bantu"
                description="Setiap bisnis memiliki pekerjaan berulang yang bisa dirapikan secara bertahap. Kami memetakan hambatan harian tim agar solusi digital yang dibangun benar-benar terpakai."
              />
              <div className="mt-6">
                <Link
                  to="/konsultasi-proyek"
                  className="group inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-navy hover:text-teal-dark transition-colors"
                >
                  <span>Ceritakan Kendala Tim</span>
                  <ArrowRight className="w-4 h-4 text-teal-dark transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-7 border-t border-border-base divide-y divide-border-base">
              {HOMEPAGE_PROBLEMS.map((problem, index) => (
                <Reveal key={problem.number} delay={index * 45}>
                  <div className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-start">
                    <div className="sm:col-span-1 pt-1">
                      <span className="font-mono text-xs font-semibold text-teal-dark tabular-nums">
                        {problem.number}
                      </span>
                    </div>

                    <div className="sm:col-span-7 space-y-2">
                      <h3 className="font-heading text-lg sm:text-[1.15rem] font-bold text-ink leading-snug">
                        {problem.title}
                      </h3>
                      <p className="text-[15px] text-ink-muted leading-relaxed">
                        {problem.description}
                      </p>
                    </div>

                    <div className="sm:col-span-4 flex flex-wrap sm:flex-col sm:items-end gap-x-4 gap-y-2 sm:pt-1">
                      {problem.links.map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          className="group inline-flex items-center gap-1.5 min-h-[36px] text-[13px] font-semibold text-teal-dark hover:text-navy whitespace-nowrap transition-colors"
                        >
                          <span>{link.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Solusi Unggulan — All 6 Services in Alternating Open Horizontal Rows */}
      <section className="py-16 sm:py-24 bg-bg-main border-b border-border-base">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              kicker="Layanan Utama"
              title="Solusi Digital untuk Operasional Bisnis"
              description="Pilih layanan yang sesuai dengan kebutuhan tim, mulai dari website hingga otomasi dan asisten AI."
              className="mb-10 sm:mb-12"
              action={
                <Link
                  to="/solutions"
                  className="group inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-navy hover:text-teal-dark whitespace-nowrap transition-colors"
                >
                  <span>Semua Layanan &amp; Rincian</span>
                  <ArrowRight className="w-4 h-4 text-teal-dark transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              }
            />
          </Reveal>

          {/* All 6 Services in Alternating Open Horizontal Rows */}
          <div className="border-t border-border-base divide-y divide-border-base">
            {CORE_SERVICES.map((service, index) => {
              const visualOnLeft = index % 2 === 1;
              return (
                <Reveal key={service.id} delay={40}>
                  <article className="group py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    <div
                      className={`lg:col-span-5 space-y-4 ${
                        visualOnLeft ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-semibold text-teal-dark tabular-nums">
                          {service.number}
                        </span>
                        <span aria-hidden="true" className="text-border-base">
                          ·
                        </span>
                        <span className="text-ink-muted font-medium">
                          {service.subtitle}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-ink group-hover:text-teal-dark leading-snug transition-colors">
                        {service.title}
                      </h3>

                      <p className="text-[15px] text-ink-muted leading-relaxed max-w-md">
                        {service.shortDescription}
                      </p>

                      <div className="pt-1">
                        <Link
                          to={`/solutions#${service.id}`}
                          className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-navy group-hover:text-teal-dark transition-colors"
                        >
                          <span>Detail Layanan</span>
                          <ArrowRight className="w-4 h-4 text-teal-dark transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-7 ${
                        visualOnLeft ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <ServiceVisual serviceId={service.id} />
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Studi Kasus (Before Cara Kerja) — 1 Featured + 2 Additional = 3 Max */}
      <section className="py-16 sm:py-24 bg-surface-white border-b border-border-base">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              kicker="Studi Kasus"
              title="Studi Kasus & Contoh Solusi"
              description="Pelajari tantangan bisnis, pendekatan solusi, dan contoh hasil kerja yang menggambarkan cara kerja Gizen Labs."
              className="mb-10 sm:mb-12"
              action={
                <Link
                  to="/case-studies"
                  className="group inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-navy hover:text-teal-dark whitespace-nowrap transition-colors"
                >
                  <span>Lihat Semua Studi Kasus</span>
                  <ArrowRight className="w-4 h-4 text-teal-dark transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              }
            />
          </Reveal>

          <div className="space-y-6 sm:space-y-8">
            {/* 1 Featured Case Study */}
            {featuredCaseStudy && (
              <Reveal>
                <CaseStudyCard
                  study={featuredCaseStudy}
                  featured
                  showChallengeSolution
                  preview={<CaseStudyPreview projectId={featuredCaseStudy.id} />}
                  onSelect={setSelectedCaseStudy}
                />
              </Reveal>
            )}

            {/* 2 Compact Additional Case Studies */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {secondaryCaseStudies.map((project, index) => (
                <Reveal key={project.id} delay={index * 60}>
                  <CaseStudyCard
                    study={project}
                    preview={<CaseStudyPreview projectId={project.id} />}
                    onSelect={setSelectedCaseStudy}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Cara Kerja — Editorial Consultation Photo + 3 Main Stages */}
      <section className="py-16 sm:py-24 bg-bg-secondary border-b border-border-base">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12 sm:mb-14">
            <Reveal className="lg:col-span-7">
              <SectionHeading
                kicker="Alur Kerja"
                title="Cara Kami Bekerja"
                description="Tiga tahap fleksibel yang dapat disesuaikan dengan kesiapan dan skala operasional bisnis Anda."
              />
              <div className="mt-6">
                <Link
                  to="/how-we-work"
                  className="group inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-navy hover:text-teal-dark whitespace-nowrap transition-colors"
                >
                  <span>Selengkapnya di Cara Kerja</span>
                  <ArrowRight className="w-4 h-4 text-teal-dark transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={60} className="lg:col-span-5">
              <div className="rounded-[var(--radius-panel)] overflow-hidden border border-border-base bg-surface-white shadow-[var(--shadow-card)] aspect-[3/2]">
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
            </Reveal>
          </div>

          <DeliveryModelsSection compact />
        </div>
      </section>

      {/* 6. Biaya yang Transparan — Compact 3-Column Ruled Layout */}
      <section
        id="biaya-transparan"
        className="py-16 sm:py-22 bg-bg-main scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              kicker="Transparansi Biaya"
              title="Biaya yang Transparan"
              description="Pemisahan komponen biaya sejak awal agar pemilik bisnis memahami apa saja yang dibayarkan."
              className="mb-10 sm:mb-12"
              action={
                <Link
                  to="/faq"
                  className="group inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-navy hover:text-teal-dark whitespace-nowrap transition-colors"
                >
                  <span>Rincian Lengkap di FAQ</span>
                  <ArrowRight className="w-4 h-4 text-teal-dark transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              }
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {COST_SEPARATION_POINTS.map((point, index) => (
              <Reveal key={point.title} delay={index * 50}>
                <div className="pt-5 border-t border-border-base flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold text-teal-dark">
                      {point.note}
                    </span>
                    <span className="font-mono text-xs font-semibold text-ink-muted tabular-nums">
                      {point.number}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-ink leading-snug">
                    {point.title}
                  </h3>
                  <p className="text-[15px] text-ink-muted leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA Konsultasi Akhir */}
      <ConsultationCtaBanner
        headline="Diskusikan Kebutuhan Bisnis Anda"
        description="Ceritakan kebutuhan website, otomasi, atau asisten AI untuk tim Anda. Kami bantu menentukan langkah awal yang sesuai."
      />

      <CaseStudyModal
        project={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />
    </div>
  );
};
