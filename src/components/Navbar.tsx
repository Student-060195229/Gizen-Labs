import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { NAVIGATION_LINKS } from '../data/gizenData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  // Dark translucent navbar blends seamlessly over the Home hero before scroll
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
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color] duration-200 ${
        isOverDarkHero
          ? 'bg-navy/75 backdrop-blur-md border-b border-white/8'
          : 'bg-surface-white/95 backdrop-blur-sm border-b border-border-base'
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
            className={`w-9 h-9 rounded-[var(--radius-control)] overflow-hidden bg-surface-white p-0.5 flex items-center justify-center shrink-0 transition-[border-color] duration-200 ${
              isOverDarkHero ? 'border border-white/25' : 'border border-border-base'
            }`}
          >
            <Logo className="w-full h-full object-contain" alt="Logo Gizen Labs" />
          </span>
          <span
            className={`font-bold text-lg tracking-tight whitespace-nowrap transition-colors duration-200 ${
              isOverDarkHero ? 'text-white' : 'text-navy'
            }`}
          >
            Gizen
            <span className={isOverDarkHero ? 'text-teal' : 'text-teal-dark'}>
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
              end={link.href === '/'}
              className={({ isActive }) =>
                `relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isOverDarkHero
                    ? isActive
                      ? 'text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-teal'
                      : 'text-ink-on-dark hover:text-white after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-[2px] after:bg-teal/70 after:transition-all after:duration-200 hover:after:left-0 hover:after:right-0'
                    : isActive
                      ? 'text-ink font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-teal-dark'
                      : 'text-ink-muted hover:text-ink after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-[2px] after:bg-teal-dark/60 after:transition-all after:duration-200 hover:after:left-0 hover:after:right-0'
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
            className={`group inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-[var(--radius-control)] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
              isOverDarkHero
                ? 'bg-teal hover:bg-teal-hover text-navy'
                : 'bg-navy hover:bg-teal-dark text-white'
            }`}
          >
            <span>Jadwalkan Konsultasi</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile / Tablet Trigger */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[var(--radius-control)] transition-colors cursor-pointer ${
              isOverDarkHero
                ? 'text-white bg-white/10 border border-white/20 hover:bg-white/15'
                : 'text-ink bg-bg-main border border-border-base hover:border-teal-dark'
            }`}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Navigasi Seluler"
          className="lg:hidden bg-surface-white border-b border-border-base shadow-lg px-4 pt-3 pb-6 max-h-[calc(100dvh-4rem)] overflow-y-auto filter-fade"
        >
          <div className="flex flex-col space-y-1 mb-4">
            {NAVIGATION_LINKS.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === '/'}
                className={({ isActive }) =>
                  `inline-flex items-center justify-between min-h-[46px] px-4 py-2.5 rounded-[var(--radius-control)] text-sm transition-colors ${
                    isActive
                      ? 'bg-bg-secondary text-ink font-semibold'
                      : 'text-ink-muted font-medium hover:bg-bg-main hover:text-ink'
                  }`
                }
              >
                <span>{link.label}</span>
              </NavLink>
            ))}
            <NavLink
              to="/faq"
              className={({ isActive }) =>
                `inline-flex items-center min-h-[46px] px-4 py-2.5 rounded-[var(--radius-control)] text-sm transition-colors ${
                  isActive
                    ? 'bg-bg-secondary text-ink font-semibold'
                    : 'text-ink-muted font-medium hover:bg-bg-main hover:text-ink'
                }`
              }
            >
              FAQ
            </NavLink>
          </div>

          <div className="pt-4 border-t border-border-base">
            <Link
              to="/konsultasi-proyek"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[48px] py-3 px-5 rounded-[var(--radius-control)] bg-navy hover:bg-teal-dark text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>Jadwalkan Konsultasi</span>
              <ArrowUpRight className="w-4 h-4 text-teal" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};
