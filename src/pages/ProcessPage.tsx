import React from 'react';
import { COMPANY_DETAILS, PROCESS_STEPS } from '../data/gizenData';
import { SEO } from '../components/SEO';
import { 
  Search, Layout, Code2, ShieldCheck, CheckCircle, 
  MessageSquare, FileText, Check 
} from 'lucide-react';

export const ProcessPage: React.FC = () => {
  const getProcessIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search': return <Search className="w-6 h-6 text-[#1FA6A6]" />;
      case 'Layout': return <Layout className="w-6 h-6 text-[#1FA6A6]" />;
      case 'Code2': return <Code2 className="w-6 h-6 text-[#1FA6A6]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-[#1FA6A6]" />;
      default: return <CheckCircle className="w-6 h-6 text-[#1FA6A6]" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-28 pb-20">
      <SEO
        title="Metodologi & Alur Kerja Software Engineering | Gizen Labs"
        description="Pelajari 5 tahap alur kerja transparan Gizen Labs: Diskusi Kebutuhan, Perancangan UI/UX, Software Engineering, Pengujian & Garansi Purna Jual."
        keywords="Alur Kerja Software Development, Metodologi Rekayasa Perangkat Lunak, Tahapan Pembuatan Web, Development Life Cycle Gizen Labs"
        path="/process"
        schema={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": "Alur Kerja Rekayasa Perangkat Lunak Gizen Labs",
          "step": PROCESS_STEPS.map(step => ({
            "@type": "HowToStep",
            "position": step.number,
            "name": step.title,
            "text": step.description
          }))
        }}
      />
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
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
              Tahapan Kerja & Alur Pengerjaan
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Proses Pengembangan Terstruktur.
            </h1>
            <p className="text-base sm:text-lg text-[#EAF4F5] leading-relaxed max-w-2xl mx-auto">
              Dari diskusi kebutuhan hingga peluncuran sistem, 5 tahapan kerja kami memastikan kejelasan jadwal, transparansi progres, dan hasil akhir yang sesuai.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Steps */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 mb-20">
        {PROCESS_STEPS.map((step) => (
          <div
            key={step.number}
            className="bg-white rounded-3xl border border-[#D8E6E8] p-8 shadow-sm hover:border-[#1FA6A6] transition-all relative overflow-hidden"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#EAF4F5] border border-[#D8E6E8] flex items-center justify-center shrink-0 font-extrabold text-[#0F3D4E]">
                  {step.number}
                </div>
                <div>
                  <span className="text-xs font-bold text-[#0D7476] uppercase tracking-wider block mb-1">
                    Tahap {step.number} • {step.stage}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F3D4E] mb-3">
                    {step.title}
                  </h2>
                  <p className="text-sm text-[#4F5B66] leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>
              </div>

              <div className="bg-[#F7FAFB] p-5 rounded-2xl border border-[#D8E6E8] min-w-[260px] shrink-0">
                <h3 className="text-xs font-extrabold text-[#0F3D4E] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#0D7476]" />
                  <span>Hasil Pengerjaan (Deliverables)</span>
                </h3>
                <ul className="space-y-2">
                  {step.deliverables.map((del) => (
                    <li key={del} className="flex items-center gap-2 text-xs text-[#17202A]">
                      <Check className="w-3.5 h-3.5 text-[#18A67E] shrink-0" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Direct CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-[#0F3D4E] text-white p-10 rounded-3xl shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">Siap Memulai Konsultasi Tahap 01?</h2>
          <p className="text-xs sm:text-sm text-[#EAF4F5] max-w-xl mx-auto mb-6">
            Diskusikan kebutuhan website atau aplikasi Anda langsung dengan tim pengembang kami via WhatsApp tanpa komitmen.
          </p>
          <a
            href={COMPANY_DETAILS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] gap-2 px-8 py-3.5 rounded-xl bg-[#1FA6A6] text-white font-extrabold text-xs shadow-md hover:bg-[#188B8B] hover:scale-105 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MessageSquare className="w-4 h-4 text-white" />
            <span>Mulai Diskusi via WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
};
