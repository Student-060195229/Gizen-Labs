import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { NAVIGATION_LINKS } from '../data/gizenData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#D8E6E8] shadow-xs'
          : 'bg-[#F7FAFB]/95 backdrop-blur-sm border-b border-[#D8E6E8]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand Lockup with Unmodified Original Logo */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
          aria-label="Beranda Gizen Labs"
        >
          <span className="w-9 h-9 rounded-lg overflow-hidden bg-white border border-[#D8E6E8] p-0.5 flex items-center justify-center shrink-0">
            <Logo className="w-full h-full object-contain" alt="Logo Gizen Labs" />
          </span>
          <span className="font-heading font-extrabold text-lg tracking-tight text-[#0F3D4E] whitespace-nowrap">
            Gizen<span className="text-[#0D7476]">Labs</span>
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-6 text-[13px] font-semibold"
        >
          {NAVIGATION_LINKS.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              className={({ isActive }) =>
                `relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#0F3D4E] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#0D7476]'
                    : 'text-[#4F5B66] hover:text-[#0F3D4E]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            to="/konsultasi-proyek"
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 rounded-lg bg-[#0F3D4E] hover:bg-[#0D7476] text-white text-xs font-bold whitespace-nowrap shrink-0 transition-colors duration-150"
          >
            <span>Jadwalkan Konsultasi</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#79B8B2]" />
          </Link>
        </div>

        {/* Mobile / Tablet Trigger */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#0F3D4E] bg-white border border-[#D8E6E8] hover:border-[#0D7476] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi Seluler"
          className="lg:hidden bg-white border-b border-[#D8E6E8] shadow-lg px-4 pt-3 pb-6 max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <div className="flex flex-col space-y-1 mb-4">
            {NAVIGATION_LINKS.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `inline-flex items-center min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#EFF5F6] text-[#0F3D4E]'
                      : 'text-[#4F5B66] hover:bg-[#F7FAFB] hover:text-[#0F3D4E]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/faq"
              className={({ isActive }) =>
                `inline-flex items-center min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#EFF5F6] text-[#0F3D4E]'
                    : 'text-[#4F5B66] hover:bg-[#F7FAFB] hover:text-[#0F3D4E]'
                }`
              }
            >
              FAQ
            </NavLink>
          </div>

          <div className="pt-3 border-t border-[#D8E6E8]">
            <Link
              to="/konsultasi-proyek"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[44px] py-3 px-4 rounded-lg bg-[#0F3D4E] hover:bg-[#0D7476] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>Jadwalkan Konsultasi</span>
              <ArrowUpRight className="w-4 h-4 text-[#79B8B2]" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};
