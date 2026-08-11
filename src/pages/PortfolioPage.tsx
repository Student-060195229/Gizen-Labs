import React, { useState, useEffect } from 'react';
import { COMPANY_DETAILS, PORTFOLIO_PROJECTS, getWhatsAppUrl } from '../data/gizenData';
import { PortfolioProject } from '../types';
import { SEO } from '../components/SEO';
import { 
  X, CheckCircle2, ArrowRight, MessageSquare, Filter 
} from 'lucide-react';

export const PortfolioPage: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('Semua');
  const [activeProjectModal, setActiveProjectModal] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    if (!activeProjectModal) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProjectModal(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeProjectModal]);

  const categories = [
    'Semua',
    'Website Profil',
    'Landing Page',
    'Aplikasi Web',
    'Dashboard',
    'Desain UI/UX'
  ];

  const filteredProjects = selectedFilter === 'Semua'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => {
        if (selectedFilter === 'Website Profil') return p.id.includes('company-profile') || p.title.toLowerCase().includes('profil');
        if (selectedFilter === 'Landing Page') return p.id.includes('landing') || p.title.toLowerCase().includes('landing');
        if (selectedFilter === 'Aplikasi Web') return p.id.includes('web-application') || p.id.includes('app') || p.id.includes('information');
        if (selectedFilter === 'Dashboard') return p.id.includes('dashboard') || p.title.toLowerCase().includes('dashboard');
        if (selectedFilter === 'Desain UI/UX') return p.id.includes('ui-ux');
        return true;
      });

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-28 pb-20">
      <SEO
        title="Portofolio Jasa Pembuatan Website Terbaik & Profesional — Gizen Labs"
        description="Lihat hasil karya jasa pembuatan website untuk bisnis, UMKM, dan website portofolio profesional buatan Gizen Labs. Cepat, terstruktur, & responsif."
        keywords="jasa website portofolio, Jasa Website Terbaik, Jasa Website, jasa pembuatan website, portofolio website bisnis, Gizen Labs"
        path="/portfolio"
        schema={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "Portofolio Proyek Gizen Labs",
          "itemListElement": PORTFOLIO_PROJECTS.map((project, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "item": {
              "@type": "CreativeWork",
              "name": project.title,
              "description": project.description,
              "author": {
                "@type": "Organization",
                "name": "Gizen Labs"
              }
            }
          }))
        }}
      />
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-[#0B1E28] text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-xl border border-[#1FA6A6]/20 text-center">
          <picture>
            <source type="image/webp" srcSet="/hero-bg.webp" />
            <img 
              src="/hero-bg.jpg" 
              alt="" 
              width={1400}
              height={800}
              loading="lazy"
              decoding="async"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1E28]/95 via-[#0B1E28]/85 to-[#0F3D4E]/90" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#1FA6A6]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl mx-auto relative z-10">
            <span className="text-[#79B8B2] text-xs font-extrabold uppercase tracking-widest block mb-3">
              Hasil Pengerjaan & Studi Kasus
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Portofolio Perangkat Lunak & Web.
            </h1>
            <p className="text-base sm:text-lg text-[#EAF4F5] leading-relaxed">
              Kumpulan proyek website, aplikasi web, dashboard visualisasi data, dan sistem informasi berbasis web yang kami kembangkan.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none justify-start lg:justify-center">
          <div className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#0F3D4E] bg-[#EAF4F5] rounded-xl mr-2 shrink-0">
            <Filter className="w-3.5 h-3.5 text-[#0D7476]" />
            <span>Kategori:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`min-h-[48px] px-5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E] ${
                selectedFilter === cat
                  ? 'bg-[#0F3D4E] text-white shadow-sm'
                  : 'bg-white text-[#4F5B66] border border-[#D8E6E8] hover:border-[#1FA6A6]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-3xl border border-[#D8E6E8] overflow-hidden hover:border-[#1FA6A6] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer"
              onClick={() => setActiveProjectModal(project)}
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-[#0F3D4E]">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    width={600}
                    height={350}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0F3D4E]/80 backdrop-blur-md text-white text-[10px] font-bold">
                    {project.clientType}
                  </div>
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#18A67E] text-white text-[11px] font-bold shadow-xs">
                    {project.metricsHighlight}
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-[11px] font-bold text-[#0D7476] uppercase tracking-wider mb-2">
                    {project.category}
                  </div>
                  <h3 className="font-bold text-lg text-[#0F3D4E] mb-2 group-hover:text-[#0D7476] transition-colors line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#4F5B66] leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-[#F7FAFB] border border-[#D8E6E8] text-[#0F3D4E] text-[10px] font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[#D8E6E8] bg-[#F7FAFB] flex items-center justify-between text-xs font-bold text-[#0F3D4E]">
                <span>Lihat Detail Rincian Proyek</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0D7476] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Project Detail Modal */}
      {activeProjectModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F3D4E]/70 backdrop-blur-sm animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={() => setActiveProjectModal(null)}
        >
          <div 
            className="bg-white rounded-3xl border border-[#D8E6E8] max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveProjectModal(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#F7FAFB] text-[#4F5B66] hover:bg-[#EAF4F5] hover:text-[#0F3D4E] transition-colors cursor-pointer flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
              aria-label="Tutup dialog rincian proyek"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <span className="text-xs font-bold text-[#0D7476] uppercase tracking-wider block mb-1">
                {activeProjectModal.category} ({activeProjectModal.clientType})
              </span>
              <h2 id="portfolio-modal-title" className="text-2xl sm:text-3xl font-extrabold text-[#0F3D4E]">
                {activeProjectModal.title}
              </h2>
            </div>

            <img
              src={activeProjectModal.imageUrl}
              alt={activeProjectModal.title}
              width={800}
              height={450}
              loading="lazy"
              decoding="async"
              className="w-full h-64 object-cover rounded-2xl mb-6 border border-[#D8E6E8]"
            />

            <div className="space-y-6 text-sm text-[#4F5B66] mb-8">
              <div>
                <h3 className="font-bold text-[#0F3D4E] uppercase text-xs tracking-wider mb-2">Latar Belakang & Kebutuhan</h3>
                <p className="bg-[#F7FAFB] p-4 rounded-xl border border-[#D8E6E8] text-xs leading-relaxed">
                  {activeProjectModal.challenge}
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#0F3D4E] uppercase text-xs tracking-wider mb-2">Solusi Pengembangan Gizen Labs</h3>
                <p className="bg-[#EAF4F5]/60 p-4 rounded-xl border border-[#D8E6E8] text-xs leading-relaxed text-[#0F3D4E]">
                  {activeProjectModal.solution}
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#0F3D4E] uppercase text-xs tracking-wider mb-2">Manfaat & Hasil Pengerjaan</h3>
                <div className="space-y-2">
                  {activeProjectModal.results.map((res) => (
                    <div key={res} className="flex items-center gap-2 text-xs text-[#17202A] font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#18A67E] shrink-0" />
                      <span>{res}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#D8E6E8] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {activeProjectModal.techStack.map((tech) => (
                  <span key={tech} className="px-2.5 py-1 rounded-md bg-[#F7FAFB] border border-[#D8E6E8] text-[#0F3D4E] text-xs font-semibold">
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={getWhatsAppUrl(`Assalamualaikum Gizen Labs, saya tertarik dengan proyek ${activeProjectModal.title}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-[#0F3D4E] hover:bg-[#1FA6A6] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
              >
                <MessageSquare className="w-4 h-4 text-[#79B8B2]" />
                <span>Diskusi Proyek Serupa</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-[#0F3D4E] text-white p-10 rounded-3xl shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">Ingin Membangun Website atau Aplikasi Web Kustom?</h2>
          <p className="text-xs sm:text-sm text-[#EAF4F5] max-w-xl mx-auto mb-6">
            Kami menyesuaikan pengembangan sesuai alur kerja dan anggaran Anda tanpa kerumitan teknis yang tidak perlu.
          </p>
          <a
            href={COMPANY_DETAILS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1FA6A6] text-[#0F3D4E] font-bold text-xs shadow-md hover:scale-105 transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            Konsultasi Proyek via WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};
