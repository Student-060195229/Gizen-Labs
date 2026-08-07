import React from 'react';
import { COMPANY_DETAILS, WHY_US_PILLARS, COMPANY_STATS } from '../data/gizenData';
import { SEO } from '../components/SEO';
import { 
  Target, Code, Sparkles, Unlock, MessageSquare, HeartHandshake, 
  CheckCircle 
} from 'lucide-react';

export const WhyUsPage: React.FC = () => {
  const getPillarIcon = (iconName: string) => {
    switch (iconName) {
      case 'Target': return <Target className="w-6 h-6 text-[#0D7476]" />;
      case 'Code': return <Code className="w-6 h-6 text-[#0D7476]" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#0D7476]" />;
      case 'Unlock': return <Unlock className="w-6 h-6 text-[#0D7476]" />;
      case 'MessageSquare': return <MessageSquare className="w-6 h-6 text-[#0D7476]" />;
      default: return <HeartHandshake className="w-6 h-6 text-[#0D7476]" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-28 pb-20">
      <SEO
        title="Keunggulan & Pilar Utama Layanan | Gizen Labs"
        description="Alasan memilih Gizen Labs: Kode bersih tanpa bloatware, 100% kepemilikan hak cipta source code, estimasi harga transparan, serta komunikasi responsif."
        keywords="Keunggulan Gizen Labs, Software House Terpercaya, Clean Code Standard, Transparansi Biaya Software, Hak Cipta Full Source Code"
        path="/why-us"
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
              Mengapa Memilih Gizen Labs
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Kejujuran, Kualitas Kode, dan Kepemilikan Penuh.
            </h1>
            <p className="text-base sm:text-lg text-[#EAF4F5] leading-relaxed max-w-2xl mx-auto">
              Kami mengombinasikan standar rekayasa web modern dengan nilai kerja yang transparan. Tanpa klaim berlebihan, tanpa vendor lock-in.
            </p>
          </div>
        </div>
      </section>

      {/* Pillars Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_US_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-white p-8 rounded-3xl border border-[#D8E6E8] hover:border-[#1FA6A6] hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#EAF4F5] flex items-center justify-center mb-6">
                  {getPillarIcon(pillar.icon)}
                </div>
                <span className="text-xs font-bold text-[#0D7476] uppercase tracking-wider block mb-2">
                  {pillar.highlight}
                </span>
                <h2 className="text-xl font-bold text-[#0F3D4E] mb-3">
                  {pillar.title}
                </h2>
                <p className="text-xs text-[#4F5B66] leading-relaxed mb-6">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D8E6E8] flex items-center gap-1.5 text-xs text-[#18A67E] font-semibold">
                <CheckCircle className="w-4 h-4" />
                <span>Komitmen Gizen Labs</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Performance Benchmarks */}
      <section className="py-16 bg-[#EAF4F5]/60 border-y border-[#D8E6E8] mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F3D4E] mb-3">
              Standar Kualitas & Kinerja Pengerjaan
            </h2>
            <p className="text-xs text-[#4F5B66]">
              Tolak ukur pengerjaan kami memastikan website dan sistem Anda berjalan cepat, responsif, dan mudah diakses.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPANY_STATS.map((stat) => (
              <div key={stat.label} className="bg-white p-6 rounded-2xl border border-[#D8E6E8] text-center flex flex-col items-center">
                <div className="w-10 h-10 rounded-xl bg-[#EAF4F5] flex items-center justify-center mb-3 text-[#0D7476]">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div className="font-bold text-sm text-[#0F3D4E] mb-1">{stat.label}</div>
                <p className="text-xs text-[#4F5B66] leading-relaxed">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-[#0F3D4E] text-white p-10 rounded-3xl shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">Ingin Berdiskusi Mengenai Proyek Anda?</h2>
          <p className="text-xs sm:text-sm text-[#EAF4F5] max-w-xl mx-auto mb-6">
            Hubungi kami secara langsung melalui WhatsApp untuk konsultasi awal tanpa komitmen.
          </p>
          <a
            href={COMPANY_DETAILS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] gap-2 px-8 py-3.5 rounded-xl bg-[#1FA6A6] text-white font-extrabold text-xs shadow-md hover:bg-[#188B8B] hover:scale-105 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MessageSquare className="w-4 h-4 text-white" />
            <span>Konsultasi via WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
};
