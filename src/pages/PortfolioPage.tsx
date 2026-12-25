import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/gizenData';
import { CaseStudyItem } from '../types';
import { filterCaseStudies } from '../utils/consultation';
import { PageHeader } from '../components/PageHeader';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';
import { SEO } from '../components/SEO';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';

export const PortfolioPage: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('Semua');
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudyItem | null>(null);

  const categories = [
    'Semua',
    'Workflow Automation',
    'CRM & Sales Pipeline',
    'Desain Iklan & Materi Promosi',
    'Web & System Foundation',
  ];

  const filteredProjects = filterCaseStudies(CASE_STUDIES, selectedFilter);

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-24 sm:pt-28">
      <SEO
        title="Case Studies | Workflow Automation, Desain Iklan & CRM | Gizen Labs"
        description="Studi kasus dan demonstrasi solusi Gizen Labs: Workflow Automation, CRM Sales Pipeline, Desain Iklan & Materi Promosi, serta fondasi web pendukung."
        keywords="Case Studies, Workflow Automation, CRM Sales Pipeline, Desain Iklan, Materi Promosi, Gizen Labs"
        path="/case-studies"
      />

      <PageHeader
        kicker="Case Studies & Solution Demonstrations"
        title="Solution Blueprints, System Demonstrations & Supporting Implementations."
        description="Setiap studi kasus disusun dengan 7 komponen transparan dan diberi label status secara jujur untuk membedakan Concept Project, Solution Demonstration, serta Supporting Digital Implementation."
      />

      {/* Transparency Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="bg-white border border-[#D8E6E8] rounded-xl p-4 sm:p-5 flex items-start gap-3 text-xs text-[#4F5B66]">
          <Info className="w-4 h-4 text-[#0D7476] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Komitmen Transparansi:</strong> Gizen Labs tidak menerbitkan klaim klien fiktif maupun angka peningkatan omzet yang dibuat-buat. Proyek berlabel <em>Concept Project</em> atau <em>Solution Demonstration</em> menampilkan arsitektur sistem siap pakai, sedangkan proyek web atau dashboard non-AI dicatat secara jujur sebagai <em>Supporting Digital Implementation</em>.
          </p>
        </div>
      </section>

      {/* Filter Controls */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter kategori studi kasus"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedFilter(cat)}
              className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                selectedFilter === cat
                  ? 'bg-[#0F3D4E] text-white'
                  : 'bg-white text-[#4F5B66] border border-[#D8E6E8] hover:text-[#0F3D4E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div
          key={selectedFilter}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 filter-fade"
        >
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-white rounded-2xl border border-[#D8E6E8] hover:border-[#0D7476] overflow-hidden flex flex-col justify-between transition-[border-color,transform] duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="h-56 overflow-hidden bg-[#0B1E28] border-b border-[#D8E6E8]">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    width={800}
                    height={480}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
                  />
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#0D7476]">
                    <span>{project.statusLabel}</span>
                    <span className="text-[#4F5B66] font-normal">{project.category}</span>
                  </div>

                  <div>
                    <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0F3D4E] mb-1">
                      {project.title}
                    </h2>
                    <p className="text-xs text-[#4F5B66]">{project.clientContext}</p>
                  </div>

                  <p className="text-sm text-[#4F5B66] leading-relaxed">
                    {project.overview}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="p-3.5 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8]">
                      <div className="text-[11px] font-bold uppercase text-[#0F3D4E] mb-1">
                        Business Challenge
                      </div>
                      <p className="text-xs text-[#4F5B66] leading-relaxed">
                        {project.businessChallenge}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#EFF5F6] border border-[#D8E6E8]">
                      <div className="text-[11px] font-bold uppercase text-[#0F3D4E] mb-1">
                        Proposed Solution
                      </div>
                      <p className="text-xs text-[#17202A] leading-relaxed">
                        {project.proposedSolution}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <div className="text-[11px] font-bold uppercase text-[#0F3D4E] mb-1.5">
                      Hasil Kerja
                    </div>
                    <ul className="space-y-1">
                      {project.deliverables.slice(0, 3).map((del) => (
                        <li
                          key={del}
                          className="flex items-center gap-2 text-xs text-[#17202A]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#18A67E] shrink-0" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-xs text-[#4F5B66] pt-1">
                    <strong>Technology Stack:</strong> {project.techUsed.join(', ')}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 py-4 border-t border-[#D8E6E8] bg-[#F7FAFB] flex items-center justify-between gap-4">
                <span className="text-xs text-[#4F5B66]">
                  7-Part Case Study Structure
                </span>
                <button
                  type="button"
                  onClick={() => setActiveCaseStudy(project)}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[#0F3D4E] hover:bg-[#0D7476] active:scale-[0.99] text-white text-xs font-bold whitespace-nowrap cursor-pointer transition-[background-color,transform] duration-150"
                >
                  <span>Baca Studi Kasus Lengkap</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#79B8B2] transition-transform duration-150 group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />

      <ConsultationCtaBanner />
    </div>
  );
};
