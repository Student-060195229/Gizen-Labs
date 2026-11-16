import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  COMPANY_DETAILS,
  BUSINESS_PROBLEMS,
  CORE_SERVICES,
  CASE_STUDIES,
  WHY_US_PILLARS,
  ABOUT_PROFILE,
} from '../data/gizenData';
import { CaseStudyItem } from '../types';
import { WelcomeInteractiveHero } from '../components/WelcomeInteractiveHero';
import { DeliveryModelsSection } from '../components/DeliveryModelsSection';
import { TechEcosystemSection } from '../components/TechEcosystemSection';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';
import { IconRenderer } from '../components/IconRenderer';
import { SEO } from '../components/SEO';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const HomePage: React.FC = () => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyItem | null>(null);

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A]">
      <SEO
        title="Gizen Labs — AI & Business Solutions Partner | Make AI Work for Your Business"
        description="Gizen Labs membantu bisnis mengidentifikasi peluang AI, membangun workflow automation, mengelola digital marketing operations, dan menata sistem CRM secara praktis."
        keywords="AI Consulting Indonesia, AI Business Solutions, Workflow Automation, Digital Marketing Operations, CRM Solutions, Gizen Labs"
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

      {/* Section 1 — Hero */}
      <WelcomeInteractiveHero />

      {/* Section 2 — Business Problems */}
      <section className="py-20 bg-white border-b border-[#D8E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-xs font-semibold text-[#0D7476] mb-2">
                Tantangan Operasional Bisnis
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight text-balance mb-4">
                Your Business Has Better Things to Do.
              </h2>
              <p className="text-sm text-[#4F5B66] leading-relaxed mb-6">
                Banyak pemilik usaha menghabiskan terlalu banyak waktu untuk pekerjaan berulang, tindak lanjut manual, dan data yang tersebar—padahal fokus utama Anda seharusnya pada pelayanan pelanggan dan pertumbuhan bisnis.
              </p>
              <Link
                to="/konsultasi-proyek"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#0F3D4E] hover:text-[#0D7476] transition-colors"
              >
                <span>Diskusikan Hambatan Bisnis Anda</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476]" />
              </Link>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#D8E6E8] border-y border-[#D8E6E8]">
              {BUSINESS_PROBLEMS.map((problem) => (
                <div
                  key={problem.id}
                  className="py-6 first:pt-5 last:pb-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
                >
                  <div className="sm:col-span-1 font-mono text-xs font-bold text-[#0D7476] tabular-nums pt-0.5">
                    {problem.number}.
                  </div>
                  <div className="sm:col-span-7">
                    <h3 className="font-heading text-lg font-bold text-[#0F3D4E] mb-1.5">
                      {problem.title}
                    </h3>
                    <p className="text-sm text-[#4F5B66] leading-relaxed">
                      {problem.description}
                    </p>
                  </div>
                  <div className="sm:col-span-4 sm:text-right">
                    <span className="text-[11px] font-medium text-[#4F5B66] block mb-1">
                      Solusi Relevan
                    </span>
                    <Link
                      to={`/solutions#${problem.solutionId}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0D7476] hover:text-[#0F3D4E] transition-colors"
                    >
                      <span>{problem.recommendedSolution}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — About Gizen */}
      <section className="py-20 bg-[#F7FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold text-[#0D7476]">
                Mitra Konsultasi &amp; Implementasi Teknologi
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight text-balance">
                Technology Should Make Business Easier.
              </h2>
              <p className="text-sm sm:text-base text-[#4F5B66] leading-relaxed">
                {ABOUT_PROFILE.introduction}
              </p>
              <p className="text-sm text-[#4F5B66] leading-relaxed">
                {COMPANY_DETAILS.partnerRoleStatement}
              </p>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-white border border-[#D8E6E8] hover:border-[#0D7476] text-xs font-bold text-[#0F3D4E] transition-colors"
                >
                  <span>Tentang Pendekatan Gizen Labs</span>
                  <ArrowRight className="w-4 h-4 text-[#0D7476]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white rounded-2xl border border-[#D8E6E8] p-7 sm:p-9 space-y-5">
              <h3 className="font-heading text-lg font-extrabold text-[#0F3D4E] pb-3 border-b border-[#D8E6E8]">
                Peran Kami Sebagai Mitra Bisnis Anda
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {[
                  {
                    title: 'Memahami Teknologi',
                    desc: 'Menerjemahkan konsep AI dan automasi ke bahasa bisnis yang jelas dan praktis.',
                  },
                  {
                    title: 'Menentukan Tools Tepat',
                    desc: 'Memilih platform yang sesuai skala bisnis dan anggaran tanpa bias vendor.',
                  },
                  {
                    title: 'Menghubungkan Aplikasi',
                    desc: 'Mengintegrasikan form, dokumen, CRM, dan kanal pemasaran agar data sinkron.',
                  },
                  {
                    title: 'Mengelola & Mengevaluasi',
                    desc: 'Mendampingi implementasi dan meninjau performa operasional secara berkala.',
                  },
                ].map((role) => (
                  <div
                    key={role.title}
                    className="p-4 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8]"
                  >
                    <div className="font-bold text-[#0F3D4E] mb-1">{role.title}</div>
                    <p className="text-[#4F5B66] leading-relaxed">{role.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — Core Solutions */}
      <section className="py-20 bg-white border-y border-[#D8E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0D7476] mb-2">
                4 Core Solutions
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight">
                Solusi Praktis untuk Operasional &amp; Pertumbuhan Bisnis.
              </h2>
            </div>

            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#0F3D4E] hover:text-[#0D7476] whitespace-nowrap transition-colors"
            >
              <span>Explore All Solutions &amp; Deliverables</span>
              <ArrowRight className="w-4 h-4 text-[#0D7476]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_SERVICES.map((service) => (
              <div
                key={service.id}
                className="bg-[#F7FAFB] rounded-2xl border border-[#D8E6E8] hover:border-[#0D7476] p-7 sm:p-8 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="font-mono text-xs font-bold text-[#0D7476] tabular-nums">
                      {service.number}. {service.subtitle}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-white border border-[#D8E6E8] flex items-center justify-center text-[#0F3D4E]">
                      <IconRenderer name={service.icon} className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0F3D4E] mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#4F5B66] leading-relaxed mb-6">
                    {service.shortDescription}
                  </p>

                  <div className="mb-6">
                    <p className="text-xs font-bold text-[#0F3D4E] mb-2.5">
                      Cakupan &amp; Manfaat Utama:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.capabilities.slice(0, 4).map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 text-xs text-[#17202A]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#18A67E] shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#D8E6E8] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#4F5B66]">
                    {service.deliveryModes.join(' · ')}
                  </span>
                  <Link
                    to={`/solutions#${service.id}`}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-white border border-[#D8E6E8] hover:border-[#0D7476] text-xs font-bold text-[#0F3D4E] whitespace-nowrap transition-colors"
                  >
                    <span>Detail Layanan</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0D7476]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 — How We Help (Hybrid Delivery Model) */}
      <section className="py-20 bg-[#F7FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0D7476] mb-2">
                Hybrid Service Delivery Model
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight">
                Consulting → Implementation → Managed Services.
              </h2>
            </div>

            <Link
              to="/how-we-work"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#0F3D4E] hover:text-[#0D7476] whitespace-nowrap transition-colors"
            >
              <span>Lihat 7 Tahap Proses Kerja</span>
              <ArrowRight className="w-4 h-4 text-[#0D7476]" />
            </Link>
          </div>

          <DeliveryModelsSection compact={true} />
        </div>
      </section>

      {/* Section 6 — Technology Ecosystem & Cost Transparency */}
      <TechEcosystemSection showCostPolicy={true} />

      {/* Section 7 — Case Studies */}
      <section className="py-20 bg-white border-b border-[#D8E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0D7476] mb-2">
                Case Studies &amp; Solution Demonstrations
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight mb-2">
                Gambaran Arsitektur &amp; Implementasi Solusi.
              </h2>
              <p className="text-sm text-[#4F5B66]">
                Setiap studi kasus diberi label status secara jujur antara proyek konsep/demonstrasi solusi AI dan implementasi digital pendukung.
              </p>
            </div>

            <Link
              to="/case-studies"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#0F3D4E] hover:text-[#0D7476] whitespace-nowrap transition-colors"
            >
              <span>Lihat Semua Case Studies</span>
              <ArrowRight className="w-4 h-4 text-[#0D7476]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDIES.map((project) => (
              <div
                key={project.id}
                className="bg-[#F7FAFB] rounded-2xl border border-[#D8E6E8] hover:border-[#0D7476] overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="h-52 overflow-hidden bg-[#0B1E28] border-b border-[#D8E6E8]">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      width={800}
                      height={480}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#0D7476] font-semibold mb-2">
                      <span>{project.statusLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#4F5B66]">{project.category}</span>
                    </div>

                    <h3 className="font-heading text-xl font-extrabold text-[#0F3D4E] mb-2.5">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#4F5B66] leading-relaxed mb-4">
                      {project.overview}
                    </p>

                    <p className="text-xs text-[#4F5B66] font-medium">
                      {project.techUsed.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 border-t border-[#D8E6E8] bg-white flex items-center justify-between gap-4">
                  <span className="text-xs text-[#18A67E] font-semibold truncate">
                    {project.deliverables[0]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedCaseStudy(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F3D4E] hover:text-[#0D7476] whitespace-nowrap cursor-pointer shrink-0"
                  >
                    <span>Detail Studi Kasus</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0D7476]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8 — Why Gizen Labs */}
      <section className="py-20 bg-[#F7FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#0D7476] mb-2">
              Why Gizen Labs
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight mb-3">
              Pendekatan Analitis, Praktis, dan Transparan.
            </h2>
            <p className="text-sm text-[#4F5B66] leading-relaxed">
              Kami berfokus pada kejelasan ruang lingkup, kepemilikan penuh oleh klien, dan dampak operasional yang nyata bagi pemilik usaha.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_US_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-white rounded-2xl border border-[#D8E6E8] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-xs font-bold text-[#0D7476] tabular-nums">
                      {pillar.number}.
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-[#EFF5F6] flex items-center justify-center text-[#0F3D4E]">
                      <IconRenderer name={pillar.icon} className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="font-heading text-lg font-extrabold text-[#0F3D4E] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#4F5B66] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#D8E6E8]/70 text-xs font-semibold text-[#0D7476]">
                  {pillar.highlight}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9 — Bottom CTA */}
      <ConsultationCtaBanner />

      <CaseStudyModal
        project={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />
    </div>
  );
};
