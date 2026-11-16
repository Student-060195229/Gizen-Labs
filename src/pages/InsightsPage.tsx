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
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-24 sm:pt-28">
      <SEO
        title="Insights | AI, Automation, Digital Marketing & CRM Guides | Gizen Labs"
        description="Pusat pengetahuan Gizen Labs berisi kerangka topik edukatif seputar AI for Business, AI Tools & Applications, Business Automation, Digital Marketing, CRM, dan Productivity."
        keywords="AI for Business Insights, Business Automation Guide, CRM Management, Digital Marketing Indonesia, Gizen Labs Insights"
        path="/insights"
      />

      <PageHeader
        kicker="Insights · Knowledge Framework"
        title="Panduan Praktis Seputar AI, Automasi, Pemasaran, dan CRM Bisnis."
        description="Ruang edukasi terstruktur bagi pemilik bisnis dan tim operasional yang ingin memahami penerapan teknologi tanpa istilah teknis berlebihan."
      />

      {/* Honest Editorial Preparation Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="bg-white rounded-2xl border border-[#D8E6E8] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-3xl">
            <div className="w-10 h-10 rounded-lg bg-[#EFF5F6] flex items-center justify-center text-[#0F3D4E] shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading text-base sm:text-lg font-extrabold text-[#0F3D4E] mb-1">
                Status Publikasi Editorial
              </h2>
              <p className="text-xs sm:text-sm text-[#4F5B66] leading-relaxed">
                Kurikulum artikel lengkap untuk enam kategori di bawah ini sedang dalam tahap penyusunan editorial agar setiap panduan benar-benar relevan dengan praktik bisnis di Indonesia. Halaman ini menampilkan kategori serta kerangka topik yang sedang disiapkan, tanpa tanggal publikasi atau artikel fiktif.
              </p>
            </div>
          </div>

          <a
            href={COMPANY_DETAILS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-[#D8E6E8] hover:border-[#0D7476] text-[#0F3D4E] font-bold text-xs whitespace-nowrap shrink-0 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-[#0D7476]" />
            <span>Usulkan Topik via WhatsApp</span>
          </a>
        </div>
      </section>

      {/* Category Filter Buttons */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter kategori Insights"
        >
          <button
            type="button"
            onClick={() => setSelectedCategoryId('all')}
            className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategoryId === 'all'
                ? 'bg-[#0F3D4E] text-white'
                : 'bg-white text-[#4F5B66] border border-[#D8E6E8] hover:text-[#0F3D4E]'
            }`}
          >
            Semua Kategori ({INSIGHT_CATEGORIES.length})
          </button>

          {INSIGHT_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategoryId(category.id)}
              className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategoryId === category.id
                  ? 'bg-[#0F3D4E] text-white'
                  : 'bg-white text-[#4F5B66] border border-[#D8E6E8] hover:text-[#0F3D4E]'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </section>

      {/* Six Required Insight Categories & Planned Outlines */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, index) => (
            <article
              key={category.id}
              className="bg-white rounded-2xl border border-[#D8E6E8] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-[#EFF5F6] flex items-center justify-center text-[#0F3D4E]">
                    <IconRenderer name={category.icon} className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#0D7476] tabular-nums">
                    0{index + 1} · Dalam Penyusunan
                  </span>
                </div>

                <h2 className="font-heading text-xl font-extrabold text-[#0F3D4E] mb-2.5">
                  {category.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#4F5B66] leading-relaxed mb-6">
                  {category.description}
                </p>

                <div className="pt-4 border-t border-[#D8E6E8]/70 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0F3D4E]">
                    Kerangka Topik Terjadwal
                  </p>
                  <ul className="space-y-2">
                    {category.plannedTopics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-2 text-xs text-[#17202A] leading-relaxed"
                      >
                        <FileText className="w-3.5 h-3.5 text-[#0D7476] shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#D8E6E8]/70">
                <Link
                  to="/konsultasi-proyek"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F3D4E] hover:text-[#0D7476] transition-colors"
                >
                  <span>Diskusikan Topik Ini untuk Bisnis Anda</span>
                  <ArrowUpRight className="w-4 h-4" />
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
