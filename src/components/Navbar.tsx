import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { COMPANY_DETAILS, NAVIGATION_LINKS } from '../data/gizenData';
import { Menu, X, ArrowUpRight, MessageSquare, Code2 } from 'lucide-react';
import { Logo } from './Logo';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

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
            {NAVIGATION_LINKS.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `inline-flex items-center justify-center min-h-[40px] md:min-h-[44px] px-2.5 lg:px-3.5 py-1.5 lg:py-2 rounded-full text-[11px] lg:text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E] whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0F3D4E] text-white shadow-xs'
                      : 'text-[#334155] hover:text-[#0F3D4E] hover:bg-[#EAF4F5]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={COMPANY_DETAILS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[48px] gap-2 px-4 lg:px-5 py-2.5 rounded-xl bg-[#0F3D4E] hover:bg-[#1FA6A6] text-white text-xs font-bold transition-all duration-200 shadow-sm cursor-pointer hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E] whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4 text-[#79B8B2]" />
              <span>Konsultasi Proyek</span>
              <ArrowUpRight className="w-4 h-4 opacity-80" />
            </a>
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
          <div className="flex flex-col space-y-1.5 mb-4">
            {NAVIGATION_LINKS.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `inline-flex items-center min-h-[48px] px-4 py-3 rounded-xl text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E] ${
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

          <div className="pt-3 border-t border-[#D8E6E8] flex flex-col gap-2">
            <a
              href={COMPANY_DETAILS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-[#0F3D4E] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
            >
              <MessageSquare className="w-4 h-4 text-[#79B8B2]" />
              <span>Konsultasi Proyek via WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 opacity-80" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
