import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, Phone, ChevronDown, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/siteData';

export type RouteState =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'services' }
  | { page: 'service-detail'; slug: string }
  | { page: 'equipment' }
  | { page: 'industries' }
  | { page: 'projects' }
  | { page: 'contact' }
  | { page: 'faq' }
  | { page: 'resources' }
  | { page: 'article'; slug: string }
  | { page: 'privacy' }
  | { page: 'terms' }
  | { page: 'not-found' };

interface HeaderProps {
  route: RouteState;
  onNavigate: (next: RouteState) => void;
  onRequestQuote: (preset?: { service?: string; equipment?: string }) => void;
}

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          stroke={light ? '#F8F8FA' : '#3F403F'}
          strokeWidth="2"
        />
        <path
          d="M7 24L22 8H25V12L12 24H7Z"
          fill="#D80428"
        />
        <line
          x1="23"
          y1="12"
          x2="23"
          y2="21"
          stroke={light ? '#F8F8FA' : '#3F403F'}
          strokeWidth="2"
        />
        <path
          d="M23 21C23 23.2 21.2 24.5 19.5 24.5C18.2 24.5 17.5 23.8 17.5 22.8"
          stroke={light ? '#F8F8FA' : '#3F403F'}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-lg font-extrabold tracking-tight ${
          light ? 'text-[#F8F8FA]' : 'text-[#3F403F]'
        }`}
      >
        IRONCREST
      </span>
    </span>
  );
}

export function Header({ route, onNavigate, onRequestQuote }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNav = (next: RouteState) => {
    setMobileOpen(false);
    setServicesMenuOpen(false);
    onNavigate(next);
  };

  const navLinkClass = (active: boolean) =>
    `relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D80428] ${
      active
        ? 'text-[#D80428]'
        : 'text-[#3F403F] hover:text-[#D80428]'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F8F8FA]/95 backdrop-blur-md border-b border-[#3F403F]/12">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav({ page: 'home' })}
          aria-label="Ironcrest Crane & Lifting Home"
          className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D80428] shrink-0"
        >
          <BrandMark />
        </button>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6"
        >
          <button
            type="button"
            onClick={() => handleNav({ page: 'home' })}
            className={navLinkClass(route.page === 'home')}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNav({ page: 'about' })}
            className={navLinkClass(route.page === 'about')}
          >
            About Us
          </button>

          {/* Services & Applications Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setServicesMenuOpen((prev) => !prev)}
              aria-expanded={servicesMenuOpen}
              className={`${navLinkClass(
                route.page === 'services' || route.page === 'service-detail'
              )} inline-flex items-center gap-1`}
            >
              <span>Crane Rental Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  servicesMenuOpen ? 'rotate-180 text-[#D80428]' : ''
                }`}
              />
            </button>

            {servicesMenuOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-4 w-[660px] bg-[#F8F8FA] border border-[#3F403F]/15 shadow-2xl p-6">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#3F403F]/10">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#D80428]">
                      Services &amp; Applications
                    </p>
                    <p className="text-sm font-semibold text-[#3F403F] mt-0.5">
                      Eight Core Heavy Lifting &amp; Crane Operations
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNav({ page: 'services' })}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D80428] hover:text-[#8A0000] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>All Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                  {SERVICES.map((svc) => (
                    <button
                      key={svc.slug}
                      type="button"
                      onClick={() =>
                        handleNav({ page: 'service-detail', slug: svc.slug })
                      }
                      className="group text-left p-2.5 -mx-2.5 hover:bg-[#EDF2F4] transition-colors cursor-pointer"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[11px] text-[#D80428] font-semibold tabular-nums">
                          {svc.number}
                        </span>
                        <span className="text-sm font-semibold text-[#3F403F] group-hover:text-[#D80428] transition-colors">
                          {svc.shortTitle}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNav({ page: 'equipment' })}
            className={navLinkClass(route.page === 'equipment')}
          >
            Equipment
          </button>
          <button
            type="button"
            onClick={() => handleNav({ page: 'projects' })}
            className={navLinkClass(route.page === 'projects')}
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => handleNav({ page: 'industries' })}
            className={navLinkClass(route.page === 'industries')}
          >
            Industries
          </button>
          <button
            type="button"
            onClick={() => handleNav({ page: 'contact' })}
            className={navLinkClass(route.page === 'contact')}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Primary CTA */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRequestQuote();
            }}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#D80428] hover:bg-[#E0003F] active:bg-[#8A0000] text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D80428]"
          >
            <span>Request a Crane Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 border border-[#3F403F]/20 text-[#3F403F] hover:border-[#D80428] hover:text-[#D80428] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#3F403F]/12 bg-[#F8F8FA] max-h-[82vh] overflow-y-auto">
          <div className="px-5 py-6 space-y-6">
            <nav aria-label="Mobile Navigation" className="grid grid-cols-1 gap-1">
              {[
                { label: 'Home', target: { page: 'home' } as RouteState },
                { label: 'About Us', target: { page: 'about' } as RouteState },
                { label: 'Crane Rental Services & Applications', target: { page: 'services' } as RouteState },
                { label: 'Equipment & Capabilities', target: { page: 'equipment' } as RouteState },
                { label: 'Projects', target: { page: 'projects' } as RouteState },
                { label: 'Industries', target: { page: 'industries' } as RouteState },
                { label: 'Resources & Planning Guides', target: { page: 'resources' } as RouteState },
                { label: 'Frequently Asked Questions', target: { page: 'faq' } as RouteState },
                { label: 'Contact Us', target: { page: 'contact' } as RouteState },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNav(item.target)}
                  className="w-full text-left py-3 px-2 border-b border-[#3F403F]/10 text-base font-semibold text-[#3F403F] hover:text-[#D80428] flex items-center justify-between cursor-pointer"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#3F403F]/40" />
                </button>
              ))}
            </nav>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRequestQuote();
                }}
                className="w-full py-3.5 px-5 bg-[#D80428] hover:bg-[#E0003F] text-white text-sm font-semibold text-center cursor-pointer"
              >
                Request a Crane Quote
              </button>
              <a
                href={COMPANY_INFO.phoneHref}
                className="w-full py-3.5 px-5 bg-[#3F403F] hover:bg-[#252625] text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#D80428]" />
                <span>Call Our Team</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
