import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_DETAILS, INSIGHT_CATEGORIES } from '../data/gizenData';
import { PageHeader } from '../components/PageHeader';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';
import { IconRenderer } from '../components/IconRenderer';
import { SEO } from '../components/SEO';
import { ArrowUpRight, BookOpen, MessageSquare, FileText } from 'lucide-react';

export const InsightsPage: React.FC = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  const visibleCategories =
    selectedCategoryId === 'all'
      ? INSIGHT_CATEGORIES
      : INSIGHT_CATEGORIES.filter((cat) => cat.id === selectedCategoryId);

  return (
    <div className="min-h-screen bg-bg-main text-ink pt-24 sm:pt-28">
      <SEO
        title="Wawasan & Panduan | AI, Otomasi, Desain Iklan & CRM | Gizen Labs"
        description="Ruang edukasi Gizen Labs berisi topik praktis seputar AI Consulting, Workflow Automation, Desain Iklan & Materi Promosi, serta CRM & Lead Management."
        keywords="Wawasan, Panduan AI, Workflow Automation, Desain Iklan, Materi Promosi, CRM, Gizen Labs"
        path="/insights"
      />

      <PageHeader
        kicker="Wawasan"
        title="Panduan Praktis AI, Otomasi, Desain & CRM."
        description="Ruang edukasi terstruktur bagi pemilik bisnis dan tim operasional yang ingin memahami penerapan teknologi tanpa istilah teknis berlebihan."
      />

      {/* Catatan Status Editorial yang Jujur */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="bg-surface-white rounded-[var(--radius-panel)] border border-border-base p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-3xl">
            <div className="w-10 h-10 rounded-[var(--radius-control)] bg-bg-secondary flex items-center justify-center text-navy shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading text-base sm:text-lg font-bold text-ink mb-1">
                Status Publikasi Artikel
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Artikel lengkap untuk enam kategori di bawah ini sedang disusun agar setiap panduan relevan dengan praktik bisnis di Indonesia. Halaman ini menampilkan kategori serta kerangka topik yang disiapkan tanpa artikel atau tanggal fiktif.
              </p>
            </div>
          </div>

          <a
            href={COMPANY_DETAILS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[var(--radius-control)] border border-border-base hover:border-teal-dark text-navy font-semibold text-xs whitespace-nowrap shrink-0 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-teal-dark" />
            <span>Usulkan Topik via WhatsApp</span>
          </a>
        </div>
      </section>

      {/* Filter Kategori */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter kategori Wawasan"
        >
          <button
            type="button"
            aria-pressed={selectedCategoryId === 'all'}
            onClick={() => setSelectedCategoryId('all')}
            className={`min-h-[42px] px-4 py-2 rounded-[var(--radius-control)] text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
              selectedCategoryId === 'all'
                ? 'bg-navy text-white border-navy'
                : 'bg-surface-white text-ink-muted border-border-base hover:border-teal-dark hover:text-ink'
            }`}
          >
            Semua Kategori ({INSIGHT_CATEGORIES.length})
          </button>

          {INSIGHT_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={selectedCategoryId === category.id}
              onClick={() => setSelectedCategoryId(category.id)}
              className={`min-h-[42px] px-4 py-2 rounded-[var(--radius-control)] text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                selectedCategoryId === category.id
                  ? 'bg-navy text-white border-navy'
                  : 'bg-surface-white text-ink-muted border-border-base hover:border-teal-dark hover:text-ink'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </section>

      {/* Enam Kategori & Kerangka Topik */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              className="bg-surface-white rounded-[var(--radius-card)] border border-border-base p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-10 h-10 rounded-[var(--radius-control)] bg-bg-secondary flex items-center justify-center text-navy">
                    <IconRenderer name={category.icon} className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-teal-dark">
                    Dalam Penyusunan
                  </span>
                </div>

                <h2 className="font-heading text-xl font-bold text-ink mb-2.5">
                  {category.name}
                </h2>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed mb-6">
                  {category.description}
                </p>

                <div className="pt-4 border-t border-border-base space-y-2.5">
                  <p className="text-xs font-bold text-navy">
                    Rencana Topik Bahasan
                  </p>
                  <ul className="space-y-2">
                    {category.plannedTopics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-2 text-xs text-ink leading-relaxed"
                      >
                        <FileText className="w-3.5 h-3.5 text-teal-dark shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border-base">
                <Link
                  to="/konsultasi-proyek"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-teal-dark transition-colors"
                >
                  <span>Diskusikan Topik Ini untuk Bisnis Anda</span>
                  <ArrowUpRight className="w-4 h-4 text-teal-dark" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ConsultationCtaBanner />
    </div>
  );
};
