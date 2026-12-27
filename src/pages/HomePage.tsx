import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  COMPANY_DETAILS,
  BUSINESS_PROBLEMS,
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
import {
  ArrowRight,
  Briefcase,
  Cpu,
  Server,
} from 'lucide-react';

const COST_SEPARATION_POINTS = [
  {
    code: '01',
    icon: Briefcase,
    title: 'Biaya Jasa Gizen Labs',
    note: 'Dibayarkan ke Gizen Labs',
    desc: 'Konsultasi, pembuatan website, kustomisasi asisten AI, desain materi promosi, atau pendampingan rutin sesuai ruang lingkup yang disepakati.',
  },
  {
    code: '02',
    icon: Cpu,
    title: 'Langganan Tools & API',
    note: 'Dibayarkan ke penyedia software',
    desc: 'Biaya akun AI, CRM, Canva/Figma, otomatisasi, atau token API dibayar langsung atas nama akun bisnis Anda tanpa mark-up tersembunyi.',
  },
  {
    code: '03',
    icon: Server,
    title: 'Hosting, Domain & Iklan Mandiri',
    note: 'Terpisah dari biaya jasa',
    desc: 'Domain, hosting, lisensi aset stok, serta anggaran iklan mandiri tetap terpisah dan dimiliki penuh oleh Anda.',
  },
];

export const HomePage: React.FC = () => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyItem | null>(null);

  const featuredServices = CORE_SERVICES.slice(0, 2);
  const additionalServices = CORE_SERVICES.slice(2);

  return (
    <div className="min-h-screen bg-light-warm text-[#161E24]">
      <SEO
        title="Gizen Labs | AI & Business Solutions Partner"
        description={COMPANY_DETAILS.positioning}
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

      {/* 1. Editorial Studio Hero */}
      <WelcomeInteractiveHero />

      {/* 2. Tantangan Operasional - Sticky Intro + Open Ruled List (No Cards) */}
      <section className="py-20 sm:py-28 bg-light-paper border-b divider-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0D7476] mb-3.5">
                Tantangan Operasional
              </p>
              <h2 className="text-3xl sm:text-[34px] font-bold text-[#0F3D4E] tracking-tight leading-[1.15] text-balance mb-4">
                Hambatan yang Paling Sering Menyita Waktu Tim.
              </h2>
              <p className="text-sm sm:text-[15px] text-[#4D575E] leading-relaxed mb-7 max-w-sm">
                Kami mulai dari masalah kerja nyata: pencatatan manual, materi promosi yang tertunda, hingga chat calon pelanggan yang terlewat.
              </p>
              <Link
                to="/konsultasi-proyek"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D4E] hover:text-[#0D7476] transition-colors duration-200"
              >
                <span>Diskusikan Hambatan Anda</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Reveal>

            <div className="lg:col-span-8 border-t border-[#161E24]/10 divide-y divide-[#161E24]/10">
              {BUSINESS_PROBLEMS.map((problem, index) => (
                <Reveal key={problem.id} delay={index * 40}>
                  <Link
                    to={`/solutions#${problem.solutionId}`}
                    className="group py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start hover:bg-[#F6F5F2]/70 transition-colors duration-200 -mx-3 px-3 rounded-sm"
                  >
                    <div className="sm:col-span-1 pt-0.5">
                      <span className="font-mono text-xs text-[#0D7476] tabular-nums">
                        {problem.number}
                      </span>
                    </div>

                    <div className="sm:col-span-7 space-y-1.5">
                      <h3 className="text-lg sm:text-[19px] font-bold text-[#0F3D4E] group-hover:text-[#0D7476] leading-snug tracking-tight transition-colors duration-200">
                        {problem.title}
                      </h3>
                      <p className="text-sm text-[#4D575E] leading-relaxed max-w-xl">
                        {problem.description}
                      </p>
                    </div>

                    <div className="sm:col-span-4 sm:text-right sm:pt-1">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D7476] group-hover:text-[#0F3D4E] transition-colors duration-200">
                        <span>{problem.recommendedSolution}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Layanan Utama - 2 Dark Editorial Flagships + 4 Alternating Open Split Rows */}
      <section className="py-20 sm:py-28 bg-light-warm border-b divider-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0D7476] mb-3.5">
                  Layanan Utama
                </p>
                <h2 className="text-3xl sm:text-[38px] font-bold text-[#0F3D4E] tracking-tight leading-[1.12] mb-3 text-balance">
                  Solusi Digital &amp; AI yang Langsung Terpakai di Operasional.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#4D575E] leading-relaxed max-w-xl">
                  Dari pembuatan website hingga penataan asisten AI, setiap layanan dirancang sesuai alur kerja tim Anda tanpa mengikat pada satu vendor.{' '}
                  <Link
                    to="/about"
                    className="font-semibold text-[#0D7476] hover:text-[#0F3D4E] underline underline-offset-4 transition-colors duration-200"
                  >
                    Tentang Gizen Labs
                  </Link>
                </p>
              </div>

              <Link
                to="/solutions"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D4E] hover:text-[#0D7476] whitespace-nowrap transition-colors duration-200"
              >
                <span>Semua Layanan &amp; Rincian</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          {/* Flagship Pair: 2 Large Dark Editorial Showcases */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-16 sm:mb-20">
            {featuredServices.map((service, index) => (
              <Reveal key={service.id} delay={index * 60}>
                <article className="group h-full rounded-md surface-dark-editorial p-6 sm:p-7 flex flex-col justify-between text-white">
                  <div>
                    <div className="mb-7">
                      <ServiceVisual serviceId={service.id} />
                    </div>

                    <div className="flex items-center gap-2.5 text-xs mb-3">
                      <span className="font-mono text-[#55C9C0] tabular-nums">
                        {service.number}
                      </span>
                      <span aria-hidden="true" className="text-white/25">·</span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#B6D4D2]">
                        Layanan Utama
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-[26px] font-bold text-white group-hover:text-[#9BC4C0] mb-3 leading-snug tracking-tight transition-colors duration-200">
                      {service.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-[#C5D5D8] leading-relaxed mb-7 max-w-lg">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <Link
                      to={`/solutions#${service.id}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#55C9C0] group-hover:text-white transition-colors duration-200"
                    >
                      <span>Detail Layanan</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Remaining 4 Services: Alternating Open Editorial Split Rows (No Card Grid) */}
          <div className="border-t border-[#161E24]/10 divide-y divide-[#161E24]/10">
            {additionalServices.map((service, index) => {
              const visualOnLeft = index % 2 === 1;
              return (
                <Reveal key={service.id} delay={40}>
                  <article className="group py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                    <div
                      className={`lg:col-span-5 space-y-4 ${
                        visualOnLeft ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 text-xs">
                        <span className="font-mono text-[#0D7476] tabular-nums">
                          {service.number}
                        </span>
                        <span aria-hidden="true" className="text-[#161E24]/25">·</span>
                        <span className="text-[#4D575E] font-medium">
                          {service.subtitle}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-[26px] font-bold text-[#0F3D4E] group-hover:text-[#0D7476] leading-snug tracking-tight transition-colors duration-200 text-balance">
                        {service.title}
                      </h3>

                      <p className="text-sm sm:text-[15px] text-[#4D575E] leading-relaxed max-w-md">
                        {service.shortDescription}
                      </p>

                      <div className="pt-2">
                        <Link
                          to={`/solutions#${service.id}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D4E] group-hover:text-[#0D7476] transition-colors duration-200"
                        >
                          <span>Detail Layanan</span>
                          <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-200 group-hover:translate-x-1" />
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

      {/* 4. Proses Kerja - Open 3-Column Architectural Diagram */}
      <section className="py-20 sm:py-28 bg-light-paper border-b divider-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0D7476] mb-3.5">
                  Proses Kerja
                </p>
                <h2 className="text-3xl sm:text-[36px] font-bold text-[#0F3D4E] tracking-tight leading-[1.15] text-balance">
                  Consulting, Implementation, dan Managed Services.
                </h2>
              </div>

              <Link
                to="/how-we-work"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D4E] hover:text-[#0D7476] whitespace-nowrap transition-colors duration-200"
              >
                <span>Selengkapnya di Cara Kerja</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <DeliveryModelsSection compact={true} />
        </div>
      </section>

      {/* 5. Portofolio & Studi Kasus - Spacious Deliverable Previews */}
      <section className="py-20 sm:py-28 bg-light-warm border-b divider-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0D7476] mb-3.5">
                  Portofolio &amp; Studi Kasus
                </p>
                <h2 className="text-3xl sm:text-[36px] font-bold text-[#0F3D4E] tracking-tight leading-[1.15] mb-3 text-balance">
                  Rancangan Sistem &amp; Contoh Hasil Kerja.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#4D575E] leading-relaxed max-w-xl">
                  Setiap contoh diberi label status secara jujur: Concept Project, Solution Demonstration, atau Supporting Digital Implementation tanpa klaim klien fiktif.
                </p>
              </div>

              <Link
                to="/case-studies"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D4E] hover:text-[#0D7476] whitespace-nowrap transition-colors duration-200"
              >
                <span>Lihat Semua Studi Kasus</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 sm:gap-y-14">
            {CASE_STUDIES.map((project, index) => (
              <Reveal key={project.id} delay={(index % 2) * 60}>
                <article className="group h-full flex flex-col justify-between">
                  <div>
                    <div className="rounded-md overflow-hidden frame-editorial-light mb-5">
                      <CaseStudyPreview projectId={project.id} />
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mb-2.5">
                      <span className="font-mono text-[#0D7476] tabular-nums">
                        0{index + 1}
                      </span>
                      <span aria-hidden="true" className="text-[#161E24]/25">·</span>
                      <span className="font-semibold text-[#0D7476]">
                        {project.statusLabel}
                      </span>
                      <span aria-hidden="true" className="text-[#161E24]/25">·</span>
                      <span className="text-[#4D575E]">{project.category}</span>
                    </div>

                    <h3 className="text-xl sm:text-[22px] font-bold text-[#0F3D4E] group-hover:text-[#0D7476] mb-2 leading-snug tracking-tight transition-colors duration-200">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#4D575E] leading-relaxed mb-5 max-w-xl">
                      {project.overview}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t divider-hairline flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] text-[#5C666E] truncate">
                      {project.techUsed.slice(0, 3).join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedCaseStudy(project)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0F3D4E] group-hover:text-[#0D7476] whitespace-nowrap cursor-pointer shrink-0 transition-colors duration-200"
                    >
                      <span>Detail Studi Kasus</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0D7476] transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Transparansi Biaya - Clean 3-Column Ruled Specification Ledger */}
      <section
        id="biaya-transparan"
        className="py-20 sm:py-28 bg-light-paper scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0D7476] mb-3.5">
                  Transparansi Biaya
                </p>
                <h2 className="text-3xl sm:text-[36px] font-bold text-[#0F3D4E] tracking-tight leading-[1.15] text-balance">
                  Pemisahan Jelas Biaya Jasa &amp; Biaya Pihak Ketiga.
                </h2>
              </div>

              <Link
                to="/faq"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D4E] hover:text-[#0D7476] whitespace-nowrap transition-colors duration-200"
              >
                <span>Rincian Lengkap di FAQ</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {COST_SEPARATION_POINTS.map((point, index) => {
              const Icon = point.icon;
              return (
                <Reveal key={point.title} delay={index * 50}>
                  <div className="pt-6 border-t divider-hairline flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#0D7476] tabular-nums">
                        {point.code}
                      </span>
                      <Icon className="w-4 h-4 text-[#4D575E]" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0F3D4E] tracking-tight">
                      {point.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#0D7476]">
                      {point.note}
                    </p>
                    <p className="text-sm text-[#4D575E] leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Final CTA Banner */}
      <ConsultationCtaBanner />

      <CaseStudyModal
        project={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />
    </div>
  );
};
