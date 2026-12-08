import React from 'react';
import { Phone, Mail, MapPin, ArrowUpRight, MessageSquare } from 'lucide-react';
import { COMPANY_INFO, SERVICES, INDUSTRIES } from '../data/siteData';
import { BrandMark, RouteState } from './Header';
import { SubtleCraneBackdrop } from './CraneArtwork';

interface FooterProps {
  onNavigate: (next: RouteState) => void;
  onRequestQuote: (preset?: { service?: string; equipment?: string }) => void;
}

export function Footer({ onNavigate, onRequestQuote }: FooterProps) {
  return (
    <footer className="relative bg-[#252625] text-[#F8F8FA] overflow-hidden border-t border-white/10">
      {/* Blueprint grid & technical crane boom backdrop */}
      <div className="absolute inset-0 blueprint-grid-dark opacity-70 pointer-events-none" />
      <SubtleCraneBackdrop
        tone="dark"
        className="absolute right-0 bottom-0 w-[680px] h-full opacity-60"
      />

      {/* Crimson engineering top accent hairline */}
      <div className="h-1 w-full bg-gradient-to-r from-[#D80428] via-[#8A0000] to-transparent" />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-12">
        {/* Top Row: Brand & Core Message */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/12">
          <div className="lg:col-span-5 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D80428]"
            >
              <BrandMark light />
            </button>
            <p className="text-sm sm:text-base text-[#EDF2F4]/78 leading-relaxed max-w-md">
              Dependable crane rental and heavy lifting support built for construction
              contractors, civil infrastructure teams, factories, and industrial project
              managers.
            </p>
            <p className="font-mono text-xs tracking-wider text-[#EDF2F4]/60 uppercase">
              {COMPANY_INFO.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onRequestQuote()}
                className="px-5 py-2.5 bg-[#D80428] hover:bg-[#E0003F] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Request a Crane Quote
              </button>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 border border-white/25 hover:border-white text-white text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 text-[#D80428]" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Quick Navigation */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#EDF2F4]/55 mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Home', target: { page: 'home' } as RouteState },
                  { label: 'About Us', target: { page: 'about' } as RouteState },
                  { label: 'Crane Rental Services', target: { page: 'services' } as RouteState },
                  { label: 'Equipment & Capabilities', target: { page: 'equipment' } as RouteState },
                  { label: 'Projects & Gallery', target: { page: 'projects' } as RouteState },
                  { label: 'Industries Served', target: { page: 'industries' } as RouteState },
                  { label: 'Planning Resources', target: { page: 'resources' } as RouteState },
                  { label: 'FAQs', target: { page: 'faq' } as RouteState },
                  { label: 'Contact Us', target: { page: 'contact' } as RouteState },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.target)}
                      className="text-[#EDF2F4]/80 hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Crane Services */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#EDF2F4]/55 mb-4">
                Crane Services
              </h3>
              <ul className="space-y-2.5 text-sm">
                {SERVICES.map((svc) => (
                  <li key={svc.slug}>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'service-detail', slug: svc.slug })
                      }
                      className="text-[#EDF2F4]/80 hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer text-left"
                    >
                      {svc.shortTitle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries & Contact */}
            <div className="space-y-6">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#EDF2F4]/55 mb-4">
                  Industries
                </h3>
                <ul className="space-y-2 text-sm">
                  {INDUSTRIES.slice(0, 6).map((ind) => (
                    <li key={ind.id}>
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'industries' })}
                        className="text-[#EDF2F4]/80 hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer text-left"
                      >
                        {ind.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Details Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-b border-white/12 text-sm">
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#D80428] mt-0.5 shrink-0" />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#EDF2F4]/55">
                Operations Yard
              </p>
              <p className="text-[#EDF2F4]/85 mt-1">{COMPANY_INFO.addressPlaceholder}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="w-4 h-4 text-[#D80428] mt-0.5 shrink-0" />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#EDF2F4]/55">
                Direct Dispatch &amp; Enquiries
              </p>
              <a
                href={COMPANY_INFO.phoneHref}
                className="text-[#EDF2F4] hover:text-[#E0003F] font-semibold mt-1 inline-block"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="w-4 h-4 text-[#D80428] mt-0.5 shrink-0" />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#EDF2F4]/55">
                Project Specifications &amp; Quotes
              </p>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-[#EDF2F4] hover:text-[#E0003F] font-medium mt-1 inline-block break-all"
              >
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>
        </div>

        {/* Legal & Social Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EDF2F4]/60">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'privacy' })}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'terms' })}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>YouTube</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
