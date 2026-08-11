import React, { useState } from 'react';
import { COMPANY_DETAILS, SERVICES, getWhatsAppUrl } from '../data/gizenData';
import { SEO } from '../components/SEO';
import { 
  Globe, Code2, LineChart, Layout, Sparkles, Search, Compass, 
  CheckCircle2, ArrowRight, MessageSquare, Zap 
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return <Globe className="w-8 h-8 text-[#0D7476]" />;
      case 'Code2': return <Code2 className="w-8 h-8 text-[#0D7476]" />;
      case 'LineChart': return <LineChart className="w-8 h-8 text-[#0D7476]" />;
      case 'Layout': return <Layout className="w-8 h-8 text-[#0D7476]" />;
      case 'Sparkles': return <Sparkles className="w-8 h-8 text-[#0D7476]" />;
      case 'Search': return <Search className="w-8 h-8 text-[#0D7476]" />;
      default: return <Compass className="w-8 h-8 text-[#0D7476]" />;
    }
  };

  const filteredServices = selectedCategory === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.id === selectedCategory);

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-28 pb-20">
      <SEO
        title="Layanan Jasa Pembuatan Website & SEO Terbaik — Gizen Labs"
        description="Paket & layanan jasa pembuatan website, aplikasi web, dan optimasi SEO (Search Engine Optimization) profesional dari Gizen Labs. Cepat, terstruktur, & SEO-friendly."
        keywords="Jasa Website, Jasa SEO, Optimasi SEO Website, Jasa Website Murah, Jasa Website Terbaik, jasa website untuk bisnis, jasa website portofolio, jasa pembuatan website, Gizen Labs"
        path="/services"
        schema={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "Layanan Teknologi & Software Engineering Gizen Labs",
          "itemListElement": SERVICES.map((service, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "item": {
              "@type": "Service",
              "name": service.title,
              "description": service.shortDescription,
              "provider": {
                "@type": "Organization",
                "name": "Gizen Labs"
              }
            }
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
              Layanan Utama Gizen Labs
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Layanan Pengembangan Web & Desain.
            </h1>
            <p className="text-base sm:text-lg text-[#EAF4F5] leading-relaxed">
              Setiap website dan aplikasi dikembangkan khusus menggunakan teknologi web modern (React, TypeScript, Tailwind CSS, Node.js) yang terstruktur, cepat, dan responsif.
            </p>
          </div>
        </div>
      </section>

      {/* Services Navigation Selector */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[48px] px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E] ${
              selectedCategory === 'all'
                ? 'bg-[#0F3D4E] text-white shadow-sm'
                : 'bg-white text-[#4F5B66] border border-[#D8E6E8] hover:border-[#1FA6A6]'
            }`}
          >
            Semua Layanan ({SERVICES.length})
          </button>

          {SERVICES.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedCategory(s.id)}
              className={`min-h-[48px] px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E] ${
                selectedCategory === s.id
                  ? 'bg-[#0F3D4E] text-white shadow-sm'
                  : 'bg-white text-[#4F5B66] border border-[#D8E6E8] hover:border-[#1FA6A6]'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>
      </section>

      {/* Services List Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 mb-20">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            id={service.id}
            className="bg-white rounded-3xl border border-[#D8E6E8] p-8 sm:p-12 shadow-sm hover:border-[#1FA6A6] transition-all"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-[#EAF4F5] border border-[#D8E6E8] flex items-center justify-center shrink-0">
                    {getServiceIcon(service.icon)}
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold text-[#0D7476] uppercase tracking-wider block">
                      Lingkup Layanan
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F3D4E]">
                      {service.title}
                    </h2>
                  </div>
                </div>

                <p className="text-sm text-[#4F5B66] leading-relaxed mb-6">
                  {service.fullDescription}
                </p>

                <div className="mb-8">
                  <h3 className="text-xs font-bold uppercase text-[#0F3D4E] tracking-wider mb-3">
                    Fitur & Cakupan Pengerjaan
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.capabilities.map((cap) => (
                      <div key={cap} className="flex items-center gap-2 text-xs text-[#17202A] bg-[#F7FAFB] p-2.5 rounded-xl border border-[#D8E6E8]">
                        <CheckCircle2 className="w-4 h-4 text-[#18A67E] shrink-0" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Key Benefits & CTA */}
              <div className="lg:col-span-5 bg-[#F7FAFB] p-6 sm:p-8 rounded-2xl border border-[#D8E6E8] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-extrabold text-[#0F3D4E] uppercase tracking-wider">
                      Keunggulan Layanan
                    </h3>
                    <span className="px-2.5 py-1 rounded-md bg-[#0F3D4E] text-white text-[11px] font-bold">
                      {service.metrics}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {service.keyBenefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5 text-xs text-[#4F5B66]">
                        <Zap className="w-4 h-4 text-[#0D7476] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mb-6">
                    <h4 className="text-[11px] font-bold text-[#0F3D4E] uppercase tracking-wider mb-2">
                      Teknologi Yang Digunakan
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {service.techStack.map((tech) => (
                        <span key={tech} className="px-2.5 py-1 rounded-md bg-white border border-[#D8E6E8] text-[#0F3D4E] text-[11px] font-semibold">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  href={getWhatsAppUrl(`Assalamualaikum Gizen Labs, saya ingin berkonsultasi mengenai layanan ${service.title}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] py-3.5 px-4 rounded-xl bg-[#0F3D4E] hover:bg-[#1FA6A6] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
                >
                  <MessageSquare className="w-4 h-4 text-[#79B8B2]" />
                  <span>Konsultasi {service.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Direct Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-[#0F3D4E] text-white p-10 rounded-3xl shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">Ingin Mendiskusikan Kebutuhan Website atau Sistem Anda?</h2>
          <p className="text-sm text-[#EAF4F5] max-w-xl mx-auto mb-6">
            Kami siap memberikan penjelasan teknis dan saran pengerjaan yang sesuai dengan kebutuhan dan anggaran proyek Anda.
          </p>
          <a
            href={COMPANY_DETAILS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] gap-2 px-6 py-3 rounded-xl bg-[#1FA6A6] text-[#0F3D4E] font-bold text-xs shadow-md hover:scale-105 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Konsultasi Langsung via WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
};
