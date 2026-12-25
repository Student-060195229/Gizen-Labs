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
import { DeliveryModelsSection } from '../components/DeliveryModelsSection';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';
import { Reveal } from '../components/Reveal';
import { SEO } from '../components/SEO';
import { ArrowRight } from 'lucide-react';

const COST_SEPARATION_POINTS = [
  {
    title: 'Biaya Jasa Gizen Labs',
    note: 'Dibayarkan ke Gizen Labs',
    desc: 'Mencakup konsultasi, pembuatan website/asisten AI/desain promosi, atau pendampingan rutin sesuai ruang lingkup yang disepakati.',
  },
  {
    title: 'Langganan Tools & API',
    note: 'Dibayarkan ke penyedia software',
    desc: 'Biaya akun AI, CRM, Canva/Figma, platform otomatisasi, atau pemakaian API dibayar langsung atas nama akun bisnis Anda.',
  },
  {
    title: 'Hosting, Domain, Aset Stok & Iklan Mandiri',
    note: 'Terpisah dari biaya jasa',
    desc: 'Domain, hosting, lisensi aset berbayar, serta anggaran iklan mandiri (bila Anda beriklan sendiri) tetap terpisah dan dimiliki penuh oleh Anda.',
  },
];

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

      {/* Section 1: Hero */}
      <WelcomeInteractiveHero />

      {/* Section 2: Business Problems */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#D8E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-xs font-semibold text-[#0D7476] mb-2">
                Tantangan Operasional
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight text-balance mb-4">
                Hambatan yang Sering Menyita Waktu Tim.
              </h2>
              <p className="text-sm text-[#4F5B66] leading-relaxed mb-6">
                Banyak pemilik usaha habis waktu di input data manual, materi promosi yang tertunda, atau chat pelanggan yang lupa dibalas.
              </p>
              <Link
                to="/konsultasi-proyek"
                className="group inline-flex items-center gap-2 text-xs font-bold text-[#0F3D4E] hover:text-[#0D7476] transition-colors"
              >
                <span>Diskusikan Hambatan Bisnis Anda</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
            </Reveal>

            <div className="lg:col-span-8 divide-y divide-[#D8E6E8] border-y border-[#D8E6E8]">
              {BUSINESS_PROBLEMS.map((problem, index) => (
                <Reveal key={problem.id} delay={index * 55}>
                  <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start transition-colors hover:bg-[#F7FAFB]/70 -mx-3 px-3 rounded-lg">
                    <div className="sm:col-span-8">
                      <h3 className="font-heading text-lg font-bold text-[#0F3D4E] mb-1">
                        {problem.title}
                      </h3>
                      <p className="text-sm text-[#4F5B66] leading-relaxed">
                        {problem.description}
                      </p>
                    </div>
                    <div className="sm:col-span-4 sm:text-right">
                      <Link
                        to={`/solutions#${problem.solutionId}`}
                        className="group inline-flex items-center gap-1 text-xs font-bold text-[#0D7476] hover:text-[#0F3D4E] transition-colors"
                      >
                        <span>{problem.recommendedSolution}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Asymmetric Core Solutions (2 Flagship + 4 Supporting Core) */}
      <section className="py-16 sm:py-20 bg-[#F7FAFB] border-b border-[#D8E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#0D7476] mb-2">
                  Core Solutions
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight mb-3">
                  Solusi Utama untuk Operasional &amp; Promosi Bisnis.
                </h2>
                <p className="text-sm text-[#4F5B66] leading-relaxed">
                  Kami membantu pemilik usaha memilih tools yang pas, membangun sistemnya, dan mendampingi pemakaiannya tanpa terikat satu vendor.{' '}
                  <Link
                    to="/about"
                    className="font-semibold text-[#0D7476] hover:text-[#0F3D4E] underline underline-offset-4 transition-colors"
                  >
                    Tentang kami
                  </Link>
                </p>
              </div>

              <Link
                to="/solutions"
                className="group inline-flex items-center gap-2 text-xs font-bold text-[#0F3D4E] hover:text-[#0D7476] whitespace-nowrap transition-colors"
              >
                <span>Lihat Semua Solusi &amp; Hasil Kerja</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          {/* Row 1: 2 Flagship Solutions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {featuredServices.map((service, index) => (
              <Reveal key={service.id} delay={index * 70}>
                <div className="group h-full bg-white border-t-2 border-[#0D7476] hover:border-[#1FA6A6] p-7 sm:p-9 flex flex-col justify-between transition-[transform,border-color] duration-200 hover:-translate-y-0.5">
                  <div>
                    <p className="text-xs font-semibold text-[#0D7476] mb-2.5">
                      Layanan Unggulan
                    </p>

                    <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0F3D4E] group-hover:text-[#0D7476] mb-3 leading-snug transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#4F5B66] leading-relaxed mb-6 max-w-xl">
                      {service.shortDescription}
                    </p>
                  </div>

                  <Link
                    to={`/solutions#${service.id}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#0F3D4E] group-hover:text-[#0D7476] transition-colors"
                  >
                    <span>Detail Layanan</span>
                    <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Row 2: 4 Other Core Solutions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-[#D8E6E8]">
            {additionalServices.map((service, index) => (
              <Reveal key={service.id} delay={index * 55}>
                <div className="group h-full flex flex-col justify-between pb-6 border-b border-[#D8E6E8] lg:border-b-0 lg:pb-0 transition-transform duration-200 hover:-translate-y-0.5">
                  <div>
                    <p className="text-[11px] font-semibold text-[#0D7476] mb-2">
                      {service.subtitle}
                    </p>

                    <h3 className="font-heading text-lg font-extrabold text-[#0F3D4E] group-hover:text-[#0D7476] mb-2.5 leading-snug transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#4F5B66] leading-relaxed mb-5">
                      {service.shortDescription}
                    </p>
                  </div>

                  <Link
                    to={`/solutions#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F3D4E] group-hover:text-[#0D7476] whitespace-nowrap transition-colors"
                  >
                    <span>Detail Layanan</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0D7476] transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Hybrid Delivery Model */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#D8E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#0D7476] mb-2">
                  Hybrid Delivery Model
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight">
                  Consulting, Implementation, dan Managed Services.
                </h2>
              </div>

              <Link
                to="/how-we-work"
                className="group inline-flex items-center gap-2 text-xs font-bold text-[#0F3D4E] hover:text-[#0D7476] whitespace-nowrap transition-colors"
              >
                <span>Lihat 7 Tahap Proses Kerja</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <DeliveryModelsSection compact={true} />
          </Reveal>
        </div>
      </section>

      {/* Section 5: Compact Cost Separation (3 points, no tech tabs, link to /faq below grid) */}
      <section
        id="biaya-transparan"
        className="py-16 sm:py-20 bg-[#EFF5F6] border-b border-[#D8E6E8] scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold text-[#0D7476] mb-2">
                Transparansi Biaya
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0F3D4E] tracking-tight">
                Pemisahan Jelas Antara Biaya Jasa dan Biaya Pihak Ketiga.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COST_SEPARATION_POINTS.map((point, index) => (
              <Reveal key={point.title} delay={index * 60}>
                <div className="pt-4 border-t border-[#C5D8DB] space-y-1.5">
                  <h3 className="font-heading text-base font-bold text-[#0F3D4E]">
                    {point.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-[#0D7476]">
                    {point.note}
                  </p>
                  <p className="text-xs sm:text-sm text-[#4F5B66] leading-relaxed pt-1">
                    {point.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#D8E6E8] flex flex-wrap items-center justify-between gap-4 text-xs">
            <Link
              to="/faq"
              className="group inline-flex items-center gap-1.5 font-bold text-[#0F3D4E] hover:text-[#0D7476] transition-colors"
            >
              <span>Baca rincian tools, biaya &amp; kepemilikan akun di FAQ</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0D7476] transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/why-us"
              className="font-semibold text-[#4F5B66] hover:text-[#0F3D4E] transition-colors"
            >
              Prinsip kerja Gizen Labs
            </Link>
          </div>
        </div>
      </section>

      {/* Section 6: Case Studies */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#0D7476] mb-2">
                  Case Studies
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight mb-2">
                  Architecture Blueprints &amp; Solution Demonstrations.
                </h2>
                <p className="text-sm text-[#4F5B66]">
                  Setiap studi kasus diberi label status secara jujur untuk membedakan Concept Project, Solution Demonstration, dan Supporting Digital Implementation.
                </p>
              </div>

              <Link
                to="/case-studies"
                className="group inline-flex items-center gap-2 text-xs font-bold text-[#0F3D4E] hover:text-[#0D7476] whitespace-nowrap transition-colors"
              >
                <span>Lihat Semua Studi Kasus</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476] transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
            {CASE_STUDIES.map((project, index) => (
              <Reveal key={project.id} delay={(index % 2) * 70}>
                <article className="group h-full flex flex-col justify-between pb-8 border-b border-[#D8E6E8]">
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-[#0B1E28] mb-5 rounded-lg">
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        width={800}
                        height={500}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
                      />
                    </div>

                    <p className="text-xs font-semibold text-[#0D7476] mb-2">
                      {project.statusLabel}
                    </p>

                    <h3 className="font-heading text-xl font-extrabold text-[#0F3D4E] group-hover:text-[#0D7476] mb-2.5 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#4F5B66] leading-relaxed mb-4">
                      {project.overview}
                    </p>
                  </div>

                  <div className="pt-3 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#4F5B66]">
                      {project.techUsed.join(', ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedCaseStudy(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F3D4E] group-hover:text-[#0D7476] whitespace-nowrap cursor-pointer shrink-0 transition-colors"
                    >
                      <span>Detail Studi Kasus</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0D7476] transition-transform duration-150 group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <ConsultationCtaBanner />

      <CaseStudyModal
        project={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />
    </div>
  );
};
