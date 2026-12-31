import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_DETAILS, CORE_SERVICES } from '../data/gizenData';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-white pt-16 pb-24 sm:pb-20 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand & Direct Contact */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-[var(--radius-control)] bg-surface-white p-0.5 border border-white/20 flex items-center justify-center overflow-hidden shrink-0">
                <Logo className="w-full h-full object-contain" alt="Logo Gizen Labs" />
              </div>
              <div>
                <span className="font-bold text-xl tracking-tight text-white block leading-none">
                  Gizen<span className="text-teal">Labs</span>
                </span>
                <span className="text-xs text-ink-on-dark/80 mt-1 block">
                  Mitra Solusi Digital &amp; AI untuk Bisnis
                </span>
              </div>
            </Link>

            <p className="text-sm font-medium text-border-base max-w-sm leading-relaxed">
              Membantu bisnis membangun website, merapikan alur kerja, menyiapkan materi promosi, dan menerapkan asisten AI yang praktis.
            </p>

            <div className="space-y-2.5 text-xs text-ink-on-dark pt-1">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                <span>{COMPANY_DETAILS.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal shrink-0" />
                <a
                  href={COMPANY_DETAILS.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-teal transition-colors"
                >
                  {COMPANY_DETAILS.formattedPhone} (WhatsApp)
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <a
                    href={`mailto:${COMPANY_DETAILS.email}`}
                    className="block hover:text-teal transition-colors"
                  >
                    {COMPANY_DETAILS.email}
                  </a>
                  <a
                    href={`mailto:${COMPANY_DETAILS.secondaryEmail}`}
                    className="block hover:text-teal transition-colors"
                  >
                    {COMPANY_DETAILS.secondaryEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Service Links */}
          <div className="lg:col-span-4">
            <h2 className="font-heading font-bold text-sm text-white mb-4">
              Solusi Utama
            </h2>
            <ul className="space-y-1.5 text-xs">
              {CORE_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/solutions#${service.id}`}
                    className="text-ink-on-dark hover:text-white transition-colors inline-flex items-center min-h-[34px] py-1"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/solutions#supporting-services"
                  className="text-teal hover:text-white transition-colors inline-flex items-center min-h-[34px] py-1"
                >
                  Layanan Pendukung
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <nav aria-label="Navigasi Perusahaan" className="lg:col-span-3">
            <h2 className="font-heading font-bold text-sm text-white mb-4">
              Perusahaan
            </h2>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link to="/about" className="text-ink-on-dark hover:text-white transition-colors inline-flex items-center min-h-[34px] py-1">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link to="/how-we-work" className="text-ink-on-dark hover:text-white transition-colors inline-flex items-center min-h-[34px] py-1">
                  Cara Kerja
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="text-ink-on-dark hover:text-white transition-colors inline-flex items-center min-h-[34px] py-1">
                  Studi Kasus
                </Link>
              </li>
              <li>
                <Link to="/insights" className="text-ink-on-dark/80 hover:text-white transition-colors inline-flex items-center gap-1.5 min-h-[34px] py-1">
                  <span>Wawasan</span>
                  <span className="text-[10px] text-teal/90">(Segera Hadir)</span>
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-ink-on-dark hover:text-white transition-colors inline-flex items-center min-h-[34px] py-1">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-ink-on-dark hover:text-white transition-colors inline-flex items-center min-h-[34px] py-1">
                  Kontak
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Quiet Legal Bottom Bar (padded away from floating WhatsApp button) */}
        <div className="pt-8 pr-14 sm:pr-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-on-dark/75">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} Gizen Labs. Madiun, Jawa Timur, Indonesia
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
