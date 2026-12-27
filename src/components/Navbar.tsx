import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { NAVIGATION_LINKS } from '../data/gizenData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Dark translucent navbar blends seamlessly over the Home studio hero before scroll
  const isOverDarkHero = location.pathname === '/' && !isScrolled && !mobileMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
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
      className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color] duration-250 ${
        isOverDarkHero
          ? 'bg-[#091822]/72 backdrop-blur-md border-b border-white/10'
          : 'bg-[#FCFBF9]/92 backdrop-blur-md border-b border-[#161E24]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand Lockup with Unmodified Original Logo */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
          aria-label="Beranda Gizen Labs"
        >
          <span
            className={`w-9 h-9 rounded-md overflow-hidden bg-white p-0.5 flex items-center justify-center shrink-0 transition-[border-color] duration-200 ${
              isOverDarkHero ? 'border border-white/25' : 'border border-[#D8D6D0]'
            }`}
          >
            <Logo className="w-full h-full object-contain" alt="Logo Gizen Labs" />
          </span>
          <span
            className={`font-bold text-lg tracking-tight whitespace-nowrap transition-colors duration-200 ${
              isOverDarkHero ? 'text-white' : 'text-[#0F3D4E]'
            }`}
          >
            Gizen
            <span className={isOverDarkHero ? 'text-[#55C9C0]' : 'text-[#0D7476]'}>
              Labs
            </span>
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Navigation Links with Subtle Active Indicator */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-7 text-[13px] font-medium"
        >
          {NAVIGATION_LINKS.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              className={({ isActive }) =>
                `relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isOverDarkHero
                    ? isActive
                      ? 'text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#55C9C0]'
                      : 'text-[#C6D5D8] hover:text-white after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-[1.5px] after:bg-[#55C9C0]/70 after:transition-all after:duration-200 hover:after:left-0 hover:after:right-0'
                    : isActive
                      ? 'text-[#0F3D4E] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#0D7476]'
                      : 'text-[#4D575E] hover:text-[#0F3D4E] after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-[1.5px] after:bg-[#0D7476]/60 after:transition-all after:duration-200 hover:after:left-0 hover:after:right-0'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Calm Primary Consultation CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            to="/konsultasi-proyek"
            className={`group inline-flex items-center justify-center gap-2 min-h-[40px] px-5 py-2 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
              isOverDarkHero
                ? 'bg-[#28B8AE] hover:bg-[#3CC8BE] text-[#091822]'
                : 'bg-[#0F3D4E] hover:bg-[#0D7476] text-white'
            }`}
          >
            <span>Jadwalkan Konsultasi</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile / Tablet Trigger */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md transition-colors cursor-pointer ${
              isOverDarkHero
                ? 'text-white bg-white/10 border border-white/20 hover:bg-white/15'
                : 'text-[#0F3D4E] bg-[#FCFBF9] border border-[#D8D6D0] hover:border-[#0D7476]'
            }`}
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
          className="lg:hidden bg-[#FCFBF9] border-b border-[#D8D6D0] shadow-lg px-4 pt-3 pb-6 max-h-[calc(100vh-4rem)] overflow-y-auto filter-fade"
        >
          <div className="flex flex-col space-y-1 mb-4">
            {NAVIGATION_LINKS.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `inline-flex items-center justify-between min-h-[46px] px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EFECE7] text-[#0F3D4E]'
                      : 'text-[#4D575E] hover:bg-[#F6F5F2] hover:text-[#0F3D4E]'
                  }`
                }
              >
                <span>{link.label}</span>
                <span className="sr-only">halaman</span>
              </NavLink>
            ))}
            <NavLink
              to="/faq"
              className={({ isActive }) =>
                `inline-flex items-center min-h-[46px] px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EFECE7] text-[#0F3D4E]'
                    : 'text-[#4D575E] hover:bg-[#F6F5F2] hover:text-[#0F3D4E]'
                }`
              }
            >
              FAQ
            </NavLink>
          </div>

          <div className="pt-4 border-t border-[#D8D6D0]">
            <Link
              to="/konsultasi-proyek"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[48px] py-3 px-5 rounded-md bg-[#0F3D4E] hover:bg-[#0D7476] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>Jadwalkan Konsultasi</span>
              <ArrowUpRight className="w-4 h-4 text-[#55C9C0]" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};
