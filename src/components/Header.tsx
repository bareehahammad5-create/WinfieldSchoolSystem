import { useEffect, useState } from 'react';
import { ArrowRight, Mail, Menu, Phone, X } from 'lucide-react';
import { NAV_ITEMS, SCHOOL_INFO } from '../data/schoolData';
import { SchoolLogo } from './SchoolLogo';
import { FacebookIcon } from './FacebookIcon';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      {/* Slim deep navy top utility bar matching the reference */}
      <div className="hidden md:block bg-[#0B254B] text-white text-[12px]">
        <div className="mx-auto max-w-[1280px] px-6 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white/90 whitespace-nowrap">
            <span className="text-[#F4C430] font-semibold">Admissions Open</span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span>Pre-School to Matriculation (Girls-Only 9th &amp; 10th Classes)</span>
          </div>
          <div className="flex items-center gap-5 text-white/85 whitespace-nowrap">
            <a
              href={`tel:${SCHOOL_INFO.primaryPhone}`}
              className="inline-flex items-center gap-1.5 hover:text-[#F4C430] transition-colors tabular-nums"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              <span>{SCHOOL_INFO.primaryPhone}</span>
            </a>
            <a
              href={`mailto:${SCHOOL_INFO.admissionsEmail}`}
              className="inline-flex items-center gap-1.5 hover:text-[#F4C430] transition-colors"
            >
              <Mail className="h-3 w-3" aria-hidden="true" />
              <span>{SCHOOL_INFO.admissionsEmail}</span>
            </a>
            <a
              href={SCHOOL_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#F4C430] transition-colors"
            >
              <FacebookIcon className="h-3 w-3" />
              <span>Facebook</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky white header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? 'bg-white/97 backdrop-blur-md shadow-[0_4px_20px_rgba(11,37,75,0.07)] border-b border-[#0B254B]/10'
            : 'bg-white border-b border-[#0B254B]/8'
        }`}
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 h-[72px] flex items-center justify-between gap-6">
          {/* Left: Official crest + wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="flex items-center gap-2.5 shrink-0 min-w-0 group"
            aria-label="Winfield School System Home"
          >
            <SchoolLogo className="h-11 w-11 transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-tight whitespace-nowrap">
              <div className="font-serif font-bold text-[19px] sm:text-[21px] text-[#0B254B] tracking-tight">
                {SCHOOL_INFO.shortName}
              </div>
              <div className="text-[10px] font-semibold text-[#52627A] tracking-[0.14em] uppercase">
                School System
              </div>
            </div>
          </a>

          {/* Center: Clean single-line links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  data-active={isActive}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`nav-link-underline py-1.5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#D6960C] font-semibold'
                      : 'text-[#17263D] hover:text-[#0B254B]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Facebook icon + Signature rounded gold Apply Now button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={SCHOOL_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Winfield School System on Facebook"
              title="Visit us on Facebook"
              className="hidden sm:inline-flex items-center justify-center h-9 w-9 rounded-full bg-[#F7F9FC] border border-[#0B254B]/10 text-[#1877F2] hover:bg-[#1877F2] hover:text-white transition-colors duration-200"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>

            <a
              href="#admissions-form"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('admissions-form');
              }}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F4C430] text-[#0B254B] text-[13.5px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#E0B222] hover:-translate-y-0.5 transition-all duration-150 shadow-[0_3px_12px_rgba(244,196,48,0.38)]"
            >
              <span>Apply Now</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg border border-[#0B254B]/15 text-[#0B254B] hover:bg-[#F7F9FC] transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-250 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#071A36]/55 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        />
        <nav
          aria-label="Mobile navigation"
          className={`absolute top-0 right-0 h-full w-full max-w-[320px] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-5 h-[72px] border-b border-[#0B254B]/10">
            <div className="flex items-center gap-2.5">
              <SchoolLogo className="h-10 w-10" />
              <div className="leading-tight">
                <div className="font-serif font-bold text-[17px] text-[#0B254B]">
                  {SCHOOL_INFO.name}
                </div>
                <div className="text-[11px] font-medium text-[#8F6808]">
                  {SCHOOL_INFO.slogan}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="h-10 w-10 inline-flex items-center justify-center rounded-lg text-[#0B254B] hover:bg-[#F7F9FC]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-4 px-5 flex flex-col">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`py-3.5 text-[15px] font-medium border-b border-[#0B254B]/8 flex items-center justify-between ${
                    isActive ? 'text-[#0B254B] font-semibold' : 'text-[#52627A]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F4C430]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </div>

          <div className="p-5 border-t border-[#0B254B]/10 bg-[#F7F9FC] space-y-2.5">
            <a
              href="#admissions-form"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('admissions-form');
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#F4C430] text-[#0B254B] text-[14px] font-semibold"
            >
              <span>Apply Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SCHOOL_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#1877F2]/30 bg-white text-[#1877F2] text-[13.5px] font-semibold"
            >
              <FacebookIcon className="h-4 w-4" />
              <span>Follow on Facebook</span>
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
