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
import { DeliveryModelsSection } from '../components/DeliveryModelsSection';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';
import { Reveal } from '../components/Reveal';
import { SEO } from '../components/SEO';
import {
  ArrowRight,
  Clock,
  Palette,
  MessageSquareOff,
  Globe,
  Bot,
  Briefcase,
  Cpu,
  Server,
} from 'lucide-react';

const PROBLEM_ICONS = [Clock, Palette, MessageSquareOff, Globe, Bot];

const COST_SEPARATION_POINTS = [
  {
    icon: Briefcase,
    title: 'Biaya Jasa Gizen Labs',
    note: 'Dibayarkan ke Gizen Labs',
    desc: 'Konsultasi, pembuatan website/asisten AI/desain promosi, atau pendampingan rutin sesuai ruang lingkup yang disepakati.',
  },
  {
    icon: Cpu,
    title: 'Langganan Tools & API',
    note: 'Dibayarkan ke penyedia software',
    desc: 'Biaya akun AI, CRM, Canva/Figma, otomatisasi, atau token API dibayar langsung atas nama akun bisnis Anda.',
  },
  {
    icon: Server,
    title: 'Hosting, Domain & Iklan Mandiri',
    note: 'Terpisah dari biaya jasa',
    desc: 'Domain, hosting, lisensi aset stok, serta anggaran iklan mandiri tetap terpisah dan dimiliki penuh oleh Anda.',
  },
];

// Asymmetric bento column widths for Row 2 & 3 so the layout avoids uniform grids
const BENTO_SPAN_MAP: Record<number, string> = {
  0: 'lg:col-span-7',
  1: 'lg:col-span-5',
  2: 'lg:col-span-5',
  3: 'lg:col-span-7',
};

export const HomePage: React.FC = () => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyItem | null>(null);

  const featuredServices = CORE_SERVICES.slice(0, 2);
  const additionalServices = CORE_SERVICES.slice(2);

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A]">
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

      {/* 1. Immersive AI Studio Hero */}
      <WelcomeInteractiveHero />

      {/* 2. Business Challenges - Editorial Asymmetric Rhythm */}
      <section className="py-20 sm:py-24 bg-white border-b border-[#D8E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-xs font-semibold text-[#0D7476] mb-3">
                Tantangan Operasional
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight leading-[1.12] text-balance mb-4">
                Hambatan yang Paling Sering Menyita Waktu Tim.
              </h2>
              <p className="text-sm sm:text-[15px] text-[#4F5B66] leading-relaxed mb-7">
                Fokus pada masalah nyata sehari-hari: input data manual, materi promosi tertunda, hingga chat calon pelanggan yang lupa dibalas.
              </p>
              <Link
                to="/konsultasi-proyek"
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#0F3D4E] hover:text-[#0D7476] transition-colors"
              >
                <span>Diskusikan Hambatan Anda</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Reveal>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {BUSINESS_PROBLEMS.map((problem, index) => {
                const Icon = PROBLEM_ICONS[index % PROBLEM_ICONS.length];
                const isLead = index === 0;
                return (
                  <Reveal
                    key={problem.id}
                    delay={index * 60}
                    className={isLead ? 'sm:col-span-2' : ''}
                  >
                    <Link
                      to={`/solutions#${problem.solutionId}`}
                      className={`group h-full flex flex-col justify-between rounded-2xl border border-[#D8E6E8] hover:border-[#79B8B2] p-6 sm:p-7 transition-[background-color,border-color,transform,box-shadow] duration-250 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(7,21,32,0.06)] ${
                        isLead
                          ? 'bg-gradient-to-br from-[#F7FAFB] to-[#EFF5F6]'
                          : 'bg-[#F7FAFB] hover:bg-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="w-10 h-10 rounded-xl bg-white border border-[#D8E6E8] flex items-center justify-center text-[#0D7476] transition-transform duration-200 group-hover:scale-105">
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="font-mono text-xs font-semibold text-[#4F5B66]/70 tabular-nums">
                            {problem.number}
                          </span>
                        </div>
                        <h3
                          className={`font-heading font-extrabold text-[#0F3D4E] group-hover:text-[#0D7476] mb-2 leading-snug transition-colors ${
                            isLead ? 'text-xl sm:text-2xl' : 'text-lg'
                          }`}
                        >
                          {problem.title}
                        </h3>
                        <p className="text-sm text-[#4F5B66] leading-relaxed mb-5">
                          {problem.description}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D7476] group-hover:text-[#0F3D4E] transition-colors">
                        <span>{problem.recommendedSolution}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Solutions - Bento Product Showcase */}
      <section className="py-20 sm:py-24 bg-[#F7FAFB] border-b border-[#D8E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#0D7476] mb-3">
                  Core Solutions
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight leading-[1.12] mb-3 text-balance">
                  Solusi Teknologi untuk Operasional &amp; Pertumbuhan Bisnis.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#4F5B66] leading-relaxed">
                  Dari website konversi hingga kustomisasi asisten AI, setiap layanan dirancang praktis dan bebas keterikatan vendor.{' '}
                  <Link
                    to="/about"
                    className="font-semibold text-[#0D7476] hover:text-[#0F3D4E] underline underline-offset-4 transition-colors"
                  >
                    Tentang Gizen Labs
                  </Link>
                </p>
              </div>

              <Link
                to="/solutions"
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#0F3D4E] hover:text-[#0D7476] whitespace-nowrap transition-colors"
              >
                <span>Semua Solusi &amp; Hasil Kerja</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          {/* Row 1: Two Flagship Showcase Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7 mb-6 sm:mb-7">
            {featuredServices.map((service, index) => (
              <Reveal key={service.id} delay={index * 80}>
                <article className="group h-full rounded-2xl bg-white border border-[#D8E6E8] hover:border-[#79B8B2] p-5 sm:p-6 flex flex-col justify-between transition-[border-color,transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(7,21,32,0.08)]">
                  <div>
                    <div className="mb-6">
                      <ServiceVisual serviceId={service.id} />
                    </div>

                    <div className="px-1">
                      <div className="flex items-center gap-2 text-xs text-[#0D7476] font-semibold mb-2">
                        <span>{service.number}</span>
                        <span aria-hidden="true">·</span>
                        <span>Layanan Unggulan</span>
                      </div>

                      <h3 className="font-heading text-2xl sm:text-[26px] font-extrabold text-[#0F3D4E] group-hover:text-[#0D7476] mb-2.5 leading-snug transition-colors">
                        {service.title}
                      </h3>

                      <p className="text-sm sm:text-[15px] text-[#4F5B66] leading-relaxed mb-6">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="px-1 pt-4 border-t border-[#EFF5F6]">
                    <Link
                      to={`/solutions#${service.id}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#0F3D4E] group-hover:text-[#0D7476] transition-colors"
                    >
                      <span>Detail Layanan</span>
                      <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Row 2 & 3: Asymmetric 7/5 & 5/7 Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7">
            {additionalServices.map((service, index) => (
              <Reveal
                key={service.id}
                delay={index * 70}
                className={BENTO_SPAN_MAP[index] ?? 'lg:col-span-6'}
              >
                <article className="group h-full rounded-2xl bg-white border border-[#D8E6E8] hover:border-[#79B8B2] p-5 sm:p-6 flex flex-col justify-between transition-[border-color,transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(7,21,32,0.07)]">
                  <div>
                    <div className="mb-5">
                      <ServiceVisual serviceId={service.id} />
                    </div>

                    <div className="px-1">
                      <div className="flex items-center gap-2 text-xs text-[#0D7476] font-semibold mb-2">
                        <span>{service.number}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.subtitle}</span>
                      </div>

                      <h3 className="font-heading text-xl sm:text-[22px] font-extrabold text-[#0F3D4E] group-hover:text-[#0D7476] mb-2 leading-snug transition-colors">
                        {service.title}
                      </h3>

                      <p className="text-sm text-[#4F5B66] leading-relaxed mb-5">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="px-1 pt-4 border-t border-[#EFF5F6]">
                    <Link
                      to={`/solutions#${service.id}`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#0F3D4E] group-hover:text-[#0D7476] whitespace-nowrap transition-colors"
                    >
                      <span>Detail Layanan</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0D7476] transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Process Timeline - Consulting -> Implementation -> Managed Services */}
      <section className="py-20 sm:py-24 bg-white border-b border-[#D8E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#0D7476] mb-3">
                  Proses Kerja
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight leading-[1.12] text-balance">
                  Consulting, Implementation, dan Managed Services.
                </h2>
              </div>

              <Link
                to="/how-we-work"
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#0F3D4E] hover:text-[#0D7476] whitespace-nowrap transition-colors"
              >
                <span>Selengkapnya di Cara Kerja</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <DeliveryModelsSection compact={true} />
        </div>
      </section>

      {/* 5. Case Studies - Visual-Dominant Studio Mockups */}
      <section className="py-20 sm:py-24 bg-[#F7FAFB] border-b border-[#D8E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#0D7476] mb-3">
                  Case Studies
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight leading-[1.12] mb-3 text-balance">
                  Architecture Blueprints &amp; Solution Demonstrations.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#4F5B66] leading-relaxed">
                  Setiap proyek diberi label status secara jujur: Concept Project, Solution Demonstration, atau Supporting Digital Implementation tanpa klaim klien fiktif.
                </p>
              </div>

              <Link
                to="/case-studies"
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#0F3D4E] hover:text-[#0D7476] whitespace-nowrap transition-colors"
              >
                <span>Lihat Semua Studi Kasus</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8">
            {CASE_STUDIES.map((project, index) => (
              <Reveal key={project.id} delay={(index % 2) * 80}>
                <article className="group h-full flex flex-col justify-between rounded-2xl bg-white border border-[#D8E6E8] hover:border-[#79B8B2] overflow-hidden transition-[border-color,transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(7,21,32,0.08)]">
                  <div>
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#071520]">
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        width={960}
                        height={540}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#0D7476] font-semibold mb-2.5">
                        <span>{project.statusLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#4F5B66] font-medium">{project.category}</span>
                      </div>

                      <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0F3D4E] group-hover:text-[#0D7476] mb-3 leading-snug transition-colors">
                        {project.title}
                      </h3>

                      <dl className="space-y-2.5 text-sm leading-relaxed">
                        <div>
                          <dt className="inline font-semibold text-[#0F3D4E]">Masalah: </dt>
                          <dd className="inline text-[#4F5B66]">{project.businessChallenge}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-[#0F3D4E]">Solusi: </dt>
                          <dd className="inline text-[#4F5B66]">{project.proposedSolution}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-[#0F3D4E]">Hasil Kerja: </dt>
                          <dd className="inline text-[#4F5B66]">
                            {project.deliverables.slice(0, 3).join(', ')}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-4 bg-[#F7FAFB] border-t border-[#EFF5F6] flex items-center justify-between gap-4">
                    <span className="text-xs text-[#4F5B66] truncate">
                      {project.techUsed.slice(0, 3).join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedCaseStudy(project)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#0F3D4E] group-hover:text-[#0D7476] whitespace-nowrap cursor-pointer shrink-0 transition-colors"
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

      {/* 6. Cost Transparency - 3 Crisp Comparison Cards */}
      <section
        id="biaya-transparan"
        className="py-20 sm:py-24 bg-white scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#0D7476] mb-3">
                  Transparansi Biaya
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight leading-[1.12] text-balance">
                  Pemisahan Jelas Biaya Jasa &amp; Biaya Pihak Ketiga.
                </h2>
              </div>

              <Link
                to="/faq"
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#0F3D4E] hover:text-[#0D7476] whitespace-nowrap transition-colors"
              >
                <span>Rincian Lengkap di FAQ</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {COST_SEPARATION_POINTS.map((point, index) => {
              const Icon = point.icon;
              return (
                <Reveal key={point.title} delay={index * 70}>
                  <div className="h-full rounded-2xl bg-[#F7FAFB] border border-[#D8E6E8] p-6 sm:p-7 flex flex-col gap-3 transition-[border-color,transform] duration-200 hover:border-[#79B8B2] hover:-translate-y-0.5">
                    <span className="w-11 h-11 rounded-xl bg-white border border-[#D8E6E8] flex items-center justify-center text-[#0D7476] mb-1">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="font-heading text-lg font-extrabold text-[#0F3D4E]">
                      {point.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#0D7476]">
                      {point.note}
                    </p>
                    <p className="text-sm text-[#4F5B66] leading-relaxed">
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
