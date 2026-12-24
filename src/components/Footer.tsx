import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_DETAILS, CORE_SERVICES } from '../data/gizenData';
import { MapPin, Phone, Mail, ArrowUpRight, MessageSquare } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B1E28] text-white pt-16 pb-24 sm:pb-20 border-t border-[#1FA6A6]/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-architectural-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Positioning */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-white p-0.5 border border-[#79B8B2]/30 flex items-center justify-center overflow-hidden shrink-0">
                <Logo className="w-full h-full object-contain" alt="Gizen Labs Logo" />
              </div>
              <div>
                <span className="font-heading font-extrabold text-xl tracking-tight text-white block leading-none">
                  Gizen<span className="text-[#79B8B2]">Labs</span>
                </span>
                <span className="text-xs text-[#9CC8C3] mt-1 block">
                  {COMPANY_DETAILS.category}
                </span>
              </div>
            </Link>

            <p className="text-sm font-semibold text-white">
              {COMPANY_DETAILS.tagline}
            </p>

            <p className="text-xs text-[#D8E6E8]/80 leading-relaxed max-w-sm">
              {COMPANY_DETAILS.positioning}
            </p>

            <div className="space-y-2.5 text-xs text-[#D8E6E8]/90 pt-1">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#79B8B2] shrink-0 mt-0.5" />
                <span>{COMPANY_DETAILS.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#79B8B2] shrink-0" />
                <a
                  href={COMPANY_DETAILS.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#79B8B2] transition-colors"
                >
                  {COMPANY_DETAILS.formattedPhone} (WhatsApp)
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#79B8B2] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <a
                    href={`mailto:${COMPANY_DETAILS.email}`}
                    className="block hover:text-[#79B8B2] transition-colors"
                  >
                    {COMPANY_DETAILS.email}
                  </a>
                  <a
                    href={`mailto:${COMPANY_DETAILS.secondaryEmail}`}
                    className="block hover:text-[#79B8B2] transition-colors"
                  >
                    {COMPANY_DETAILS.secondaryEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Service Links */}
          <div className="lg:col-span-3">
            <h2 className="font-heading font-bold text-sm text-white mb-4">
              Core Solutions
            </h2>
            <ul className="space-y-2 text-xs">
              {CORE_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/solutions#${service.id}`}
                    className="text-[#D8E6E8]/80 hover:text-white transition-colors inline-flex items-center min-h-[36px] py-1"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/solutions#supporting-services"
                  className="text-[#9CC8C3] hover:text-white transition-colors inline-flex items-center min-h-[36px] py-1"
                >
                  Supporting Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <nav aria-label="Navigasi Perusahaan" className="lg:col-span-2">
            <h2 className="font-heading font-bold text-sm text-white mb-4">
              Company
            </h2>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/about" className="text-[#D8E6E8]/80 hover:text-white transition-colors inline-flex items-center min-h-[36px] py-1">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link to="/how-we-work" className="text-[#D8E6E8]/80 hover:text-white transition-colors inline-flex items-center min-h-[36px] py-1">
                  Cara Kerja
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="text-[#D8E6E8]/80 hover:text-white transition-colors inline-flex items-center min-h-[36px] py-1">
                  Studi Kasus
                </Link>
              </li>
              <li>
                <Link to="/insights" className="text-[#D8E6E8]/70 hover:text-white transition-colors inline-flex items-center gap-1.5 min-h-[36px] py-1">
                  <span>Wawasan</span>
                  <span className="text-[10px] text-[#9CC8C3]/80">(Segera Hadir)</span>
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-[#D8E6E8]/80 hover:text-white transition-colors inline-flex items-center min-h-[36px] py-1">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#D8E6E8]/80 hover:text-white transition-colors inline-flex items-center min-h-[36px] py-1">
                  Kontak
                </Link>
              </li>
            </ul>
          </nav>

          {/* Consultation Box */}
          <div className="lg:col-span-3">
            <h2 className="font-heading font-bold text-sm text-white mb-4">
              Start a Discussion
            </h2>
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-4">
              <p className="text-xs text-[#D8E6E8]/85 leading-relaxed">
                Jadwalkan sesi konsultasi awal untuk memetakan kebutuhan penerapan AI, pemasaran dan iklan, atau pengelolaan pelanggan bisnis Anda.
              </p>
              <Link
                to="/konsultasi-proyek"
                className="w-full min-h-[44px] py-2.5 px-4 rounded-lg bg-[#1FA6A6] hover:bg-[#198E8E] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <span>Jadwalkan Konsultasi</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={COMPANY_DETAILS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] py-2.5 px-4 rounded-lg border border-white/20 hover:border-white/40 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#79B8B2]" />
                <span>WhatsApp Langsung</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Legal Bottom Bar (padded away from floating WhatsApp button) */}
        <div className="pt-8 pr-14 sm:pr-36 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8E6E8]/65">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} Gizen Labs. Hak cipta dilindungi. · Madiun, Jawa Timur, Indonesia
          </p>
          <div className="flex items-center gap-6 shrink-0">
            <Link to="/privacy-policy" className="hover:text-white transition-colors whitespace-nowrap">
              Kebijakan Privasi
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors whitespace-nowrap">
              Syarat &amp; Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
