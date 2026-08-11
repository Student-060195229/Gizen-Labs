import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_DETAILS, SERVICES, PORTFOLIO_PROJECTS, FAQ_ITEMS, COMPANY_STATS, getWhatsAppUrl } from '../data/gizenData';
import { WelcomeInteractiveHero } from '../components/WelcomeInteractiveHero';
import { SEO } from '../components/SEO';
import { 
  ArrowRight, MessageSquare, CheckCircle2, Globe, Code2, 
  Database, LineChart, Layout, Sparkles, Search, Compass, HelpCircle
} from 'lucide-react';

const TechStackSection = lazy(() => import('../components/TechStackSection').then(m => ({ default: m.TechStackSection })));
const TestimonialsSection = lazy(() => import('../components/TestimonialsSection').then(m => ({ default: m.TestimonialsSection })));

export const HomePage: React.FC = () => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return <Globe className="w-6 h-6 text-[#1FA6A6]" />;
      case 'Code2': return <Code2 className="w-6 h-6 text-[#1FA6A6]" />;
      case 'Database': return <Database className="w-6 h-6 text-[#1FA6A6]" />;
      case 'LineChart': return <LineChart className="w-6 h-6 text-[#1FA6A6]" />;
      case 'Layout': return <Layout className="w-6 h-6 text-[#1FA6A6]" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#1FA6A6]" />;
      case 'Search': return <Search className="w-6 h-6 text-[#1FA6A6]" />;
      default: return <Compass className="w-6 h-6 text-[#1FA6A6]" />;
    }
  };

  const featuredProjects = PORTFOLIO_PROJECTS.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-16">
      <SEO
        title="Jasa Pembuatan Website Terbaik & Murah untuk Bisnis & Portofolio — Gizen Labs"
        description="Jasa Pembuatan Website Terbaik & Murah untuk Bisnis, UMKM, & Portofolio. Layanan jasa website terpercaya, cepat, responsif, & SEO-friendly dari Gizen Labs."
        keywords="Jasa Website, Jasa Website Murah, Jasa Website Terbaik, jasa website untuk bisnis, jasa website portofolio, jasa pembuatan website, jasa buat website, software house indonesia, Gizen Labs"
        path="/"
        schema={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "name": "Gizen Labs - Jasa Pembuatan Website Terbaik & Murah",
          "url": "https://gizen.web.id",
          "logo": "https://lh3.googleusercontent.com/d/1n_R6qjNqNMWinEGBH9fYSFAYUpK4SJuG",
          "description": "Layanan Jasa Pembuatan Website Terbaik & Murah untuk Bisnis, UMKM, & Website Portofolio Profesional.",
          "priceRange": "Rp",
          "telephone": "+6282337729193",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Madiun",
            "addressRegion": "Jawa Timur",
            "addressCountry": "ID"
          },
          "offers": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Jasa Pembuatan Website Bisnis & UMKM",
                "description": "Jasa pembuatan website profil perusahaan, toko online, dan website usaha profesional."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Jasa Website Portofolio & Personal Branding",
                "description": "Jasa website portofolio interaktif untuk profesional dan instansi."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Jasa Website Murah & Terjangkau",
                "description": "Paket pembuatan website murah dengan standar kualitas tinggi."
              }
            }
          ]
        }}
      />
      {/* Interactive Welcome Hero with Logo */}
      <WelcomeInteractiveHero />

      {/* Company Overview & Positioning */}
      <section className="py-20 bg-white border-y border-[#D8E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="text-[#0D7476] text-xs font-bold uppercase tracking-wider block mb-2">
                Tentang Gizen Labs
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight mb-4">
                Pengembangan Perangkat Lunak Terstruktur & Tepat Guna.
              </h2>
              <p className="text-[#4F5B66] text-sm leading-relaxed mb-6">
                {COMPANY_DETAILS.positioning}
              </p>
              <Link
                to="/about"
                className="inline-flex items-center min-h-[48px] px-3 py-2 -ml-3 gap-2 font-bold text-xs text-[#0F3D4E] hover:text-[#0D7476] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
              >
                <span>Pelajari Lebih Lanjut Tentang Kami</span>
                <ArrowRight className="w-4 h-4 text-[#0D7476]" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {COMPANY_STATS.map((stat) => (
                <div key={stat.label} className="p-6 rounded-2xl bg-[#F7FAFB] border border-[#D8E6E8] flex flex-col justify-between">
                  <div>
                    <div className="w-9 h-9 rounded-xl bg-[#EAF4F5] border border-[#D8E6E8] flex items-center justify-center mb-3">
                      <CheckCircle2 className="w-5 h-5 text-[#0D7476]" />
                    </div>
                    <div className="font-bold text-base text-[#0F3D4E] mb-1">{stat.label}</div>
                    <p className="text-xs text-[#4F5B66] leading-relaxed">{stat.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>



      {/* Core Services Section */}
      <section className="py-24 bg-[#F7FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-[#0D7476] text-xs font-bold uppercase tracking-wider block mb-2">
                Layanan Utama
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight">
                Layanan Pengembangan Web & Desain
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center min-h-[48px] px-3 py-2 -ml-3 md:ml-0 gap-2 font-bold text-xs text-[#0F3D4E] hover:text-[#0D7476] transition-colors self-start md:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
            >
              <span>Lihat Detail Layanan</span>
              <ArrowRight className="w-4 h-4 text-[#0D7476]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="bg-white p-8 rounded-3xl border border-[#D8E6E8] hover:border-[#1FA6A6] hover:shadow-xl hover:shadow-[#0F3D4E]/5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#EAF4F5] border border-[#D8E6E8] flex items-center justify-center mb-6 group-hover:bg-[#0F3D4E] transition-colors">
                    <span className="group-hover:text-white transition-colors">
                      {getServiceIcon(service.icon)}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0F3D4E] mb-3 group-hover:text-[#0D7476] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#4F5B66] leading-relaxed mb-6">
                    {service.shortDescription}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.capabilities.slice(0, 3).map((cap) => (
                      <li key={cap} className="flex items-center gap-2 text-xs text-[#17202A]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#18A67E] shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-[#D8E6E8] flex items-center justify-between">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#EAF4F5] text-[#0F3D4E]">
                    {service.metrics}
                  </span>
                  <a
                    href={getWhatsAppUrl(`Assalamualaikum Gizen Labs, saya tertarik dengan layanan ${service.title}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[48px] px-2 py-1 text-xs font-bold text-[#0F3D4E] hover:text-[#0D7476] flex items-center gap-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
                  >
                    <span>Konsultasi via WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0D7476]" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Portfolio Section */}
      <section className="py-24 bg-[#EAF4F5]/50 border-y border-[#D8E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#0D7476] text-xs font-bold uppercase tracking-wider block mb-2">
              Portofolio & Studi Kasus
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight mb-4">
              Hasil Pengerjaan Sistem & Website
            </h2>
            <p className="text-base text-[#4F5B66]">
              Contoh website, aplikasi web, dashboard, dan sistem informasi yang dirancang dan dibangun oleh Gizen Labs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-3xl border border-[#D8E6E8] overflow-hidden hover:border-[#1FA6A6] transition-all duration-300 shadow-sm hover:shadow-xl group"
              >
                <div className="relative h-56 sm:h-64 overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    width={600}
                    height={350}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0F3D4E]/90 backdrop-blur-md text-white text-xs font-bold">
                    {project.clientType}
                  </div>
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#18A67E] text-white text-xs font-bold">
                    {project.metricsHighlight}
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="text-xs font-semibold text-[#0D7476] uppercase tracking-wider mb-2">
                    {project.client} • {project.category}
                  </div>
                  <h3 className="text-xl font-bold text-[#0F3D4E] mb-3 group-hover:text-[#0D7476] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#4F5B66] leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#F7FAFB] border border-[#D8E6E8] text-[#0F3D4E] text-[11px] font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#D8E6E8] flex items-center justify-between text-xs font-bold">
                    <span className="text-[#18A67E]">
                      ✓ {project.results[0]}
                    </span>
                    <Link
                      to="/portfolio"
                      className="inline-flex items-center min-h-[48px] px-2 py-1 text-[#0F3D4E] hover:text-[#0D7476] flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
                    >
                      <span>Lihat Semua Portofolio</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0D7476]" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center min-h-[48px] gap-2 px-8 py-3.5 rounded-xl bg-[#0F3D4E] hover:bg-[#1FA6A6] text-white font-bold text-sm transition-all duration-200 cursor-pointer shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
            >
              <span>Lihat Direktori Portofolio Lengkap</span>
              <ArrowRight className="w-4 h-4 text-[#79B8B2]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tech Stack Component */}
      <Suspense fallback={<div className="py-12 bg-[#F7FAFB]" />}>
        <TechStackSection onOpenContact={() => window.open(COMPANY_DETAILS.whatsappLink, '_blank')} />
      </Suspense>

      {/* Testimonials / Commitments */}
      <Suspense fallback={<div className="py-12 bg-[#F7FAFB]" />}>
        <TestimonialsSection />
      </Suspense>

      {/* FAQ Preview */}
      <section className="py-20 bg-[#F7FAFB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAF4F5] text-[#0F3D4E] text-xs font-bold mb-3">
              <HelpCircle className="w-3.5 h-3.5 text-[#0D7476]" />
              <span>Pertanyaan Umum</span>
            </div>
            <h2 className="text-3xl font-extrabold text-[#0F3D4E]">Pertanyaan yang Sering Diajukan (FAQ)</h2>
          </div>

          <div className="space-y-4 mb-10">
            {FAQ_ITEMS.slice(0, 4).map((faq) => (
              <div key={faq.id} className="bg-white p-6 rounded-2xl border border-[#D8E6E8]">
                <h3 className="font-bold text-base text-[#0F3D4E] mb-2">{faq.question}</h3>
                <p className="text-xs text-[#4F5B66] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/faq"
              className="inline-flex items-center min-h-[48px] px-4 py-2 font-bold text-xs text-[#0F3D4E] hover:text-[#0D7476] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
            >
              <span>Baca Seluruh Pertanyaan Umum</span>
              <ArrowRight className="w-4 h-4 text-[#0D7476]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main WhatsApp CTA Banner */}
      <section className="py-20 bg-[#0F3D4E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Ingin Mengembangkan Website atau Aplikasi Web?
          </h2>
          <p className="text-[#EAF4F5]/90 text-base max-w-2xl mx-auto mb-8">
            Hubungi Gizen Labs secara langsung via WhatsApp untuk mendiskusikan kebutuhan sistem, fitur, dan jadwal pengerjaan proyek Anda.
          </p>
          <a
            href={COMPANY_DETAILS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] gap-2 px-8 py-3.5 rounded-xl bg-[#1FA6A6] hover:bg-[#79B8B2] text-[#0F3D4E] font-extrabold text-sm transition-all duration-200 shadow-xl cursor-pointer hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Konsultasi via WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
};
