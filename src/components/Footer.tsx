import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_DETAILS, NAVIGATION_LINKS, SERVICES } from '../data/gizenData';
import { Code2, MapPin, Phone, MessageSquare, ArrowUpRight, ShieldCheck, Mail } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B1E28] text-white pt-16 pb-12 border-t border-[#1FA6A6]/20 relative overflow-hidden">
      {/* Background Image & Subtle Glow */}
      <div className="absolute inset-0 z-0">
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
            className="w-full h-full object-cover object-center opacity-20"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E28] via-[#0B1E28]/90 to-[#0F3D4E]/80" />
      </div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#1FA6A6]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Col 1: Brand & Positioning */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3 mb-4 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-white p-0.5 border border-[#1FA6A6]/40 flex items-center justify-center shadow-md overflow-hidden group-hover:scale-105 transition-transform duration-200">
                <Logo className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="font-extrabold text-2xl tracking-tight text-white">
                  Gizen<span className="text-[#79B8B2]">Labs</span>
                </span>
              </div>
            </Link>

            <p className="text-[#79B8B2] text-sm font-semibold mb-3">
              {COMPANY_DETAILS.tagline}
            </p>

            <p className="text-[#D8E6E8]/80 text-xs leading-relaxed max-w-sm mb-6">
              Studio pengembang teknologi modern yang berfokus pada pembuatan solusi digital terstruktur untuk membantu bisnis beroperasi secara efisien dan profesional. Kami menyediakan layanan pembuatan website, aplikasi web, dashboard, dan sistem operasional bisnis.
            </p>

            <div className="space-y-2.5 text-xs text-[#EAF4F5]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#79B8B2] shrink-0 mt-0.5" />
                <span>{COMPANY_DETAILS.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#79B8B2] shrink-0" />
                <span>
                  <a href={COMPANY_DETAILS.whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-[#1FA6A6] underline font-medium">
                    Chat WhatsApp
                  </a>
                  {' '}| Telepon: {COMPANY_DETAILS.formattedPhone}
                </span>
              </div>
              <div className="flex flex-col gap-1 text-xs text-[#EAF4F5]">
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#79B8B2] shrink-0" />
                  <span className="text-[#D8E6E8]">Email Resmi:</span>
                </div>
                <div className="pl-6 space-y-0.5">
                  <a href={`mailto:${COMPANY_DETAILS.email}`} className="block text-[#79B8B2] hover:text-white underline font-medium">
                    {COMPANY_DETAILS.email}
                  </a>
                  <a href={`mailto:${COMPANY_DETAILS.secondaryEmail}`} className="block text-[#79B8B2] hover:text-white underline font-medium">
                    {COMPANY_DETAILS.secondaryEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <nav aria-label="Navigasi Footer">
            <h2 className="font-bold text-sm text-white uppercase tracking-wider mb-4 border-b border-[#1FA6A6]/30 pb-2">
              Navigasi
            </h2>
            <ul className="space-y-1 text-xs">
              {NAVIGATION_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-[#EAF4F5] hover:text-white transition-colors duration-150 inline-flex items-center min-h-[48px] py-2 px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3: Core Services */}
          <div>
            <h2 className="font-bold text-sm text-white uppercase tracking-wider mb-4 border-b border-[#1FA6A6]/30 pb-2">
              Layanan Utama
            </h2>
            <ul className="space-y-1 text-xs">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    to="/services"
                    className="text-[#EAF4F5] hover:text-white transition-colors duration-150 inline-flex items-center min-h-[48px] py-2 px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: WhatsApp CTA Card */}
          <div>
            <h2 className="font-bold text-sm text-white uppercase tracking-wider mb-4 border-b border-[#1FA6A6]/30 pb-2">
              Kontak Langsung
            </h2>
            <div className="bg-[#1FA6A6]/10 border border-[#1FA6A6]/30 rounded-2xl p-4">
              <p className="text-xs text-[#EAF4F5] mb-3 leading-relaxed">
                Memiliki kebutuhan teknologi atau rencana proyek? Terhubung langsung dengan tim kami via WhatsApp.
              </p>
              <a
                href={COMPANY_DETAILS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] py-3 px-3 rounded-xl bg-[#1FA6A6] hover:bg-[#188B8B] text-white font-extrabold text-xs flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-sm hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>Konsultasi via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 text-white" />
              </a>
              <div className="mt-2.5 flex items-center justify-center gap-1 text-[11px] text-[#79B8B2]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Konsultasi Teknis Proyek Gratis</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1FA6A6]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8E6E8]/60">
          <p>© {new Date().getFullYear()} Gizen Labs. All rights reserved. Building Digital Solutions That Matter.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-white transition-colors">Pucanganom, Madiun, Jawa Timur</span>
            <span>•</span>
            <span className="hover:text-white transition-colors">Clean Code & High Usability</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
