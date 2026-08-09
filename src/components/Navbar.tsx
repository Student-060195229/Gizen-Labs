import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, MessageSquare, ChevronDown, Phone } from 'lucide-react';
import { Logo } from './Logo';

const MAIN_DESKTOP_LINKS = [
  { label: 'Beranda', href: '/' },
  { label: 'Layanan', href: '/services' },
  { label: 'Proses Kerja', href: '/process' },
  { label: 'Tentang Kami', href: '/about' },
];

const DROPDOWN_LINKS = [
  { label: 'Portofolio', href: '/portfolio' },
  { label: 'Keunggulan', href: '/why-us' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Kontak Kami', href: '/contact' },
];

const MOBILE_NAVIGATION_LINKS = [
  { label: 'Beranda', href: '/' },
  { label: 'Layanan', href: '/services' },
  { label: 'Proses Kerja', href: '/process' },
  { label: 'Tentang Kami', href: '/about' },
  { label: 'Portofolio', href: '/portfolio' },
  { label: 'Keunggulan', href: '/why-us' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Kontak Kami', href: '/contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll, { passive: true } as any);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  // Lock background scroll when mobile menu is open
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

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isDropdownActive = DROPDOWN_LINKS.some((item) => item.href === location.pathname);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-[#D8E6E8] py-3'
          : 'bg-[#F7FAFB]/80 backdrop-blur-sm border-b border-[#D8E6E8]/50 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group cursor-pointer">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-[#D8E6E8] bg-white shadow-sm group-hover:shadow-md group-hover:border-[#1FA6A6] transition-all duration-300 p-0.5 shrink-0">
              <Logo className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-[#0F3D4E] group-hover:text-[#0D7476] transition-colors">
                Gizen<span className="text-[#0D7476]">Labs</span>
              </span>
              <span className="block text-[10px] font-semibold text-[#4F5B66] tracking-wider uppercase">
                Digital Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-0.5 lg:gap-1 bg-white/70 px-2 lg:px-3 py-1 lg:py-1.5 rounded-full border border-[#D8E6E8]">
            {MAIN_DESKTOP_LINKS.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `inline-flex items-center justify-center min-h-[40px] md:min-h-[44px] px-3 lg:px-4 py-1.5 lg:py-2 rounded-full text-[11px] lg:text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E] whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0F3D4E] text-white shadow-xs'
                      : 'text-[#334155] hover:text-[#0F3D4E] hover:bg-[#EAF4F5]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {/* Dropdown Menu "Lainnya" */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className={`inline-flex items-center justify-center gap-1 min-h-[40px] md:min-h-[44px] px-3 lg:px-4 py-1.5 lg:py-2 rounded-full text-[11px] lg:text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E] whitespace-nowrap cursor-pointer ${
                  isDropdownActive
                    ? 'bg-[#0F3D4E] text-white shadow-xs'
                    : 'text-[#334155] hover:text-[#0F3D4E] hover:bg-[#EAF4F5]'
                }`}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
              >
                <span>Lainnya</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Dropdown Card */}
              {dropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 w-44 bg-white border border-[#D8E6E8] rounded-2xl shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  {DROPDOWN_LINKS.map((item) => (
                    <NavLink
                      key={item.href}
                      to={item.href}
                      onClick={() => setDropdownOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center px-4 py-2 text-xs font-medium transition-colors ${
                          isActive
                            ? 'bg-[#EAF4F5] text-[#0F3D4E] font-bold'
                            : 'text-[#334155] hover:bg-[#F7FAFB] hover:text-[#0F3D4E]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right Action CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/konsultasi-proyek"
              className="inline-flex items-center justify-center min-h-[48px] gap-2 px-4 lg:px-5 py-2.5 rounded-xl bg-[#0F3D4E] hover:bg-[#1FA6A6] text-white text-xs font-bold transition-all duration-200 shadow-sm cursor-pointer hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E] whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4 text-[#79B8B2]" />
              <span>Konsultasi Proyek</span>
              <ArrowUpRight className="w-4 h-4 opacity-80" />
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-w-[48px] min-h-[48px] flex items-center justify-center p-3 rounded-xl text-[#0F3D4E] hover:bg-[#EAF4F5] border border-[#D8E6E8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <nav aria-label="Navigasi Seluler" className="md:hidden bg-white border-b border-[#D8E6E8] shadow-xl px-4 pt-3 pb-6 animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-1 mb-4">
            {MOBILE_NAVIGATION_LINKS.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `inline-flex items-center min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E] ${
                    isActive
                      ? 'bg-[#0F3D4E] text-white'
                      : 'text-[#1D1F23] hover:bg-[#EAF4F5]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="pt-3 border-t border-[#D8E6E8] flex flex-col gap-2.5">
            <Link
              to="/konsultasi-proyek"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-[#0F3D4E] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
            >
              <MessageSquare className="w-4 h-4 text-[#79B8B2]" />
              <span>Konsultasi Proyek (Form Order)</span>
              <ArrowUpRight className="w-4 h-4 opacity-80" />
            </Link>

            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-[#EAF4F5] text-[#0F3D4E] border border-[#1FA6A6]/30 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
            >
              <Phone className="w-4 h-4 text-[#0D7476]" />
              <span>Hubungi Halaman Kontak</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};
