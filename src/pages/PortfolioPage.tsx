import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/gizenData';
import { CaseStudyItem, CaseStudyStatus } from '../types';
import { filterCaseStudies } from '../utils/consultation';
import {
  formatCaseStudyStatus,
  getCaseStudyStatusDescription,
} from '../utils/labels';
import { PageHeader } from '../components/PageHeader';
import { CaseStudyPreview } from '../components/CaseStudyPreviews';
import { CaseStudyCard } from '../components/ui/CaseStudyCard';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';
import { SEO } from '../components/SEO';

const STATUS_LEGEND_ITEMS: Array<{
  status: CaseStudyStatus;
  number: string;
}> = [
  { status: 'Real Portfolio', number: '01' },
  { status: 'Concept Project', number: '02' },
  { status: 'Solution Demonstration', number: '03' },
  { status: 'Supporting Digital Implementation', number: '04' },
];

const FILTER_CANDIDATES = [
  'Semua',
  'Website & Aplikasi Web',
  'Asisten AI',
  'Otomasi',
  'CRM & Pengelolaan Prospek',
  'Desain Promosi',
] as const;

export const PortfolioPage: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('Semua');
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudyItem | null>(null);

  const availableCategories = FILTER_CANDIDATES.filter((cat) => {
    if (cat === 'Semua') return true;
    return CASE_STUDIES.some((item) => item.demoFilterKey === cat);
  });

  const filteredProjects = filterCaseStudies(CASE_STUDIES, selectedFilter);
  const showFeaturedLayout = selectedFilter === 'Semua' && filteredProjects.length > 2;
  const featuredStudy = showFeaturedLayout ? filteredProjects[0] : null;
  const secondaryFeaturedStudy = showFeaturedLayout ? filteredProjects[1] : null;
  const remainingStudies = showFeaturedLayout
    ? filteredProjects.slice(2)
    : filteredProjects;

  return (
    <div className="min-h-screen bg-bg-main text-ink pt-24 sm:pt-28">
      <SEO
        title="Studi Kasus | Gizen Labs"
        description="Kumpulan studi kasus, proyek konsep, demonstrasi solusi, dan contoh Demo Website Gizen Labs beserta masalah bisnis, alur kerja, dan hasil kerja."
        keywords="Studi Kasus, Website & Aplikasi Web, Asisten AI, Otomasi, CRM & Pengelolaan Prospek, Desain Promosi, Demo Website, Gizen Labs"
        path="/case-studies"
      />

      <PageHeader
        kicker="Studi Kasus"
        title="Rancangan Solusi, Demonstrasi Sistem & Implementasi Pendukung."
        description="Kumpulan contoh proyek website, proyek konsep, dan demonstrasi solusi yang membahas masalah bisnis, pendekatan solusi, alur kerja implementasi, serta hasil kerja."
      />

      {/* Penjelasan Status Proyek secara Faktual */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10">
        <div className="bg-surface-white border border-border-base rounded-[var(--radius-panel)] p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-border-base">
            <h2 className="font-heading text-base sm:text-lg font-bold text-ink">
              Keterangan Status Proyek
            </h2>
            <p className="text-xs text-ink-muted">
              Setiap studi kasus diberi status sesuai sifat pengerjaan tanpa klaim klien atau angka fiktif.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STATUS_LEGEND_ITEMS.map((item) => (
              <div key={item.status} className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono font-semibold text-teal-dark tabular-nums">
                    {item.number}
                  </span>
                  <span className="text-ink-muted/60" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-bold text-navy">
                    {formatCaseStudyStatus(item.status)}
                  </span>
                </div>
                <p className="text-[13px] text-ink-muted leading-relaxed">
                  {getCaseStudyStatusDescription(item.status)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Kategori Studi Kasus */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter kategori studi kasus"
        >
          {availableCategories.map((cat) => {
            const active = selectedFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedFilter(cat)}
                aria-pressed={active}
                className={`min-h-[42px] px-4 py-2 rounded-[var(--radius-control)] text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                  active
                    ? 'bg-navy text-white border-navy'
                    : 'bg-surface-white text-ink-muted border-border-base hover:border-teal-dark hover:text-ink'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Daftar Studi Kasus */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20">
        <div key={selectedFilter} className="space-y-10 sm:space-y-12 filter-fade">
          {/* 1. Studi Kasus Utama (Visual Kiri, Penjelasan Kanan) */}
          {featuredStudy && (
            <div>
              <div className="mb-4">
                <p className="text-xs font-semibold text-teal-dark mb-1">
                  {featuredStudy.demoTypeLabel || formatCaseStudyStatus(featuredStudy.statusLabel)}
                </p>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink">
                  {featuredStudy.category === 'Website Bisnis'
                    ? 'Pembuatan Website Bisnis'
                    : featuredStudy.category}
                </h2>
              </div>

              <CaseStudyCard
                study={featuredStudy}
                featured
                showChallengeSolution={featuredStudy.id !== 'nara-home-living-website'}
                showTechStack
                preview={<CaseStudyPreview projectId={featuredStudy.id} />}
                onSelect={setActiveCaseStudy}
              />
            </div>
          )}

          {/* 2. Studi Kasus Kedua (Penjelasan Kiri, Visual Kanan — Terbalik) */}
          {secondaryFeaturedStudy && (
            <div>
              <div className="mb-4">
                <p className="text-xs font-semibold text-teal-dark mb-1">
                  {secondaryFeaturedStudy.demoTypeLabel || formatCaseStudyStatus(secondaryFeaturedStudy.statusLabel)}
                </p>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink">
                  Kustomisasi Skill &amp; Asisten AI
                </h2>
              </div>

              <CaseStudyCard
                study={secondaryFeaturedStudy}
                featured
                reverse
                showTechStack
                preview={<CaseStudyPreview projectId={secondaryFeaturedStudy.id} />}
                onSelect={setActiveCaseStudy}
              />
            </div>
          )}

          {/* 3. Studi Kasus Lainnya / Hasil Filter */}
          <div>
            {featuredStudy && (
              <div className="mb-5 pt-2">
                <p className="text-xs font-semibold text-teal-dark mb-1">
                  Studi Kasus &amp; Demonstrasi Lainnya
                </p>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink">
                  Otomasi, CRM &amp; Pengelolaan Prospek, Desain Promosi &amp; Aplikasi Web
                </h2>
              </div>
            )}

            <div
              className={`grid grid-cols-1 gap-6 sm:gap-8 ${
                remainingStudies.length === 3
                  ? 'md:grid-cols-2 lg:grid-cols-3'
                  : remainingStudies.length >= 2
                    ? 'md:grid-cols-2'
                    : 'max-w-3xl'
              }`}
            >
              {remainingStudies.map((project) => (
                <CaseStudyCard
                  key={project.id}
                  study={project}
                  showTechStack
                  preview={<CaseStudyPreview projectId={project.id} />}
                  onSelect={setActiveCaseStudy}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />

      <ConsultationCtaBanner
        headline="Ingin Membahas Alur Kerja atau Sistem Serupa?"
        description="Ceritakan tantangan operasional bisnis Anda. Kami bantu menyusun langkah awal yang sesuai kebutuhan dan kesiapan tim."
      />
    </div>
  );
};
