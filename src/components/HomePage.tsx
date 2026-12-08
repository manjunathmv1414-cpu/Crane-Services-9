import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Phone,
  Check,
  SlidersHorizontal,
} from 'lucide-react';
import {
  CAPABILITY_HIGHLIGHTS,
  COMPANY_INFO,
  EQUIPMENT_CATEGORIES,
  FAQS,
  GENERATED_CRANE_PHOTO,
  INDUSTRIES,
  PLANNING_STAGES,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  TESTIMONIAL_SLOTS,
  WHY_CHOOSE_VALUES,
  ProjectItem,
} from '../data/siteData';
import { RouteState } from './Header';
import {
  EngineeringBlueprintLift,
  HeroLiftingHookGraphic,
  ServiceTechnicalScene,
} from './CraneArtwork';
import { EnquirySection } from './EnquirySection';

interface HomePageProps {
  onNavigate: (next: RouteState) => void;
  onRequestQuote: (preset?: { service?: string; equipment?: string }) => void;
  quotePreset: { service?: string; equipment?: string };
}

function CapabilityLineIcon({ index }: { index: number }) {
  const icons = [
    // Heavy Lifting Support: crane hook & beam
    <svg key="0" viewBox="0 0 36 36" fill="none" className="w-8 h-8">
      <line x1="18" y1="3" x2="18" y2="12" stroke="currentColor" strokeWidth="1.75" />
      <rect x="13" y="12" width="10" height="8" stroke="#D80428" strokeWidth="1.75" />
      <path d="M18 20v3c0 3 4 3.5 4 6.5a4 4 0 1 1-8 0" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <line x1="5" y1="33" x2="31" y2="33" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
    </svg>,
    // Industrial Machinery Handling: spreader & press block
    <svg key="1" viewBox="0 0 36 36" fill="none" className="w-8 h-8">
      <line x1="18" y1="4" x2="8" y2="13" stroke="currentColor" strokeWidth="1.5" />
      <line x1="18" y1="4" x2="28" y2="13" stroke="currentColor" strokeWidth="1.5" />
      <line x1="6" y1="13" x2="30" y2="13" stroke="#D80428" strokeWidth="2.2" />
      <line x1="10" y1="13" x2="10" y2="20" stroke="currentColor" strokeWidth="1.5" />
      <line x1="26" y1="13" x2="26" y2="20" stroke="currentColor" strokeWidth="1.5" />
      <rect x="8" y="20" width="20" height="11" stroke="currentColor" strokeWidth="1.75" />
    </svg>,
    // Construction Lifting Operations: angled boom & structural frame
    <svg key="2" viewBox="0 0 36 36" fill="none" className="w-8 h-8">
      <line x1="6" y1="30" x2="26" y2="7" stroke="#D80428" strokeWidth="2.2" />
      <line x1="26" y1="7" x2="26" y2="18" stroke="currentColor" strokeWidth="1.5" />
      <rect x="20" y="18" width="12" height="6" stroke="currentColor" strokeWidth="1.75" />
      <line x1="4" y1="30" x2="32" y2="30" stroke="currentColor" strokeWidth="1.75" />
    </svg>,
    // Equipment Positioning: precision crosshair & plinth
    <svg key="3" viewBox="0 0 36 36" fill="none" className="w-8 h-8">
      <rect x="9" y="8" width="18" height="12" stroke="currentColor" strokeWidth="1.75" />
      <line x1="18" y1="4" x2="18" y2="32" stroke="#D80428" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="4" y1="14" x2="32" y2="14" stroke="#D80428" strokeWidth="1.4" strokeDasharray="3 2" />
      <rect x="6" y="26" width="24" height="5" stroke="currentColor" strokeWidth="1.75" />
    </svg>,
  ];
  return icons[index % icons.length];
}

export function HomePage({ onNavigate, onRequestQuote, quotePreset }: HomePageProps) {
  // Floating hero quick enquiry state
  const [quickService, setQuickService] = useState(SERVICES[0].title);
  const [quickLocation, setQuickLocation] = useState('');

  // Section 03 interactive ledger active service (Services 03–05)
  const [activeLedgerIdx, setActiveLedgerIdx] = useState(2);

  // Section 04 interactive process timeline
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  // Section 05 active equipment category
  const [activeEquipmentId, setActiveEquipmentId] = useState(EQUIPMENT_CATEGORIES[0].id);

  // Section 06 active industry spotlight
  const [activeIndustryId, setActiveIndustryId] = useState(INDUSTRIES[0].id);

  // Section 07 project filter
  const [projectFilter, setProjectFilter] = useState<'All' | ProjectItem['category']>('All');

  // Section 09 active safety planning blueprint stage
  const [activePlanningId, setActivePlanningId] = useState(PLANNING_STAGES[0].id);

  // Section 10 testimonial editorial slider
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Section 11 FAQ accordion
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  const activeEquipment =
    EQUIPMENT_CATEGORIES.find((e) => e.id === activeEquipmentId) ?? EQUIPMENT_CATEGORIES[0];
  const activeIndustry =
    INDUSTRIES.find((i) => i.id === activeIndustryId) ?? INDUSTRIES[0];
  const activePlanning =
    PLANNING_STAGES.find((p) => p.id === activePlanningId) ?? PLANNING_STAGES[0];

  const filteredProjects =
    projectFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);

  const handleQuickEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    onRequestQuote({ service: quickService });
  };

  return (
    <div className="w-full overflow-x-clip">
      {/* =====================================================================
          SECTION 01 – CINEMATIC INDUSTRIAL HERO
      ===================================================================== */}
      <section className="relative min-h-[84vh] lg:min-h-[88vh] bg-[#252625] text-[#F8F8FA] flex flex-col justify-between overflow-hidden">
        {/* Background Crane Photograph positioned prominently on right */}
        <div className="absolute inset-0">
          <img
            src={GENERATED_CRANE_PHOTO}
            alt="Twin all-terrain mobile cranes executing a heavy precast structural lift at a major construction corridor"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[72%_42%] scale-[1.01]"
          />
          {/* Measured dark industrial charcoal & deep burgundy editorial gradient scrim */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#252625]/96 via-[#252625]/82 to-[#252625]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#252625] via-transparent to-[#8A0000]/22" />
        </div>

        {/* Subtle Architectural Technical Measurement Lines */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 left-8 w-px bg-white/10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden lg:flex flex-col justify-between items-center absolute left-4 top-24 bottom-24 pointer-events-none font-mono text-[10px] text-white/35 tabular-nums"
        >
          <span>+40M</span>
          <span className="w-3 h-px bg-[#D80428]" />
          <span>+20M</span>
          <span className="w-2 h-px bg-white/30" />
          <span>00.0</span>
        </div>

        {/* Animated Suspended Lifting Hook Graphic (right-side architectural accent) */}
        <HeroLiftingHookGraphic className="hidden xl:flex absolute right-14 top-0 z-10 opacity-90" />

        {/* Main Hero Content */}
        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-14 pt-16 sm:pt-20 lg:pt-24 pb-12 flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            {/* Left Oversized Editorial Typography */}
            <div className="lg:col-span-7 xl:col-span-7 space-y-7">
              <div className="flex items-center gap-3">
                <span className="w-10 h-[2px] bg-[#D80428]" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#EDF2F4]/85">
                  Crane Rental &amp; Heavy Lifting Engineering
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] xl:text-[64px] font-extrabold tracking-[-0.025em] leading-[1.04] text-white max-w-2xl">
                Powering Projects with Precision Lifting Solutions
              </h1>

              <p className="text-base sm:text-lg lg:text-[19px] text-[#EDF2F4]/85 leading-relaxed max-w-xl">
                From construction sites to complex industrial operations, we provide
                dependable crane rental and heavy lifting support to help move your
                projects forward.
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onRequestQuote()}
                  className="px-7 py-4 bg-[#D80428] hover:bg-[#E0003F] active:bg-[#8A0000] text-white text-sm sm:text-base font-bold inline-flex items-center gap-2.5 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'services' })}
                  className="px-7 py-4 bg-white/8 hover:bg-white/15 border border-white/30 text-white text-sm sm:text-base font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Explore Our Services
                </button>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-[#EDF2F4]/85 hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#D80428]" />
                  <span>Call Our Team</span>
                </a>
              </div>
            </div>

            {/* Right Floating Quick Project Enquiry Panel */}
            <div className="lg:col-span-5 xl:col-span-4 xl:col-start-9">
              <form
                onSubmit={handleQuickEnquiry}
                className="bg-[#252625]/90 backdrop-blur-md border border-white/15 p-6 space-y-4 shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-white/12 pb-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#D80428]">
                      Quick Project Brief
                    </p>
                    <p className="font-display text-base font-bold text-white mt-0.5">
                      Start a Crane Rental Discussion
                    </p>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hero-service"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#EDF2F4]/70 mb-1.5"
                  >
                    Lifting Requirement
                  </label>
                  <select
                    id="hero-service"
                    value={quickService}
                    onChange={(e) => setQuickService(e.target.value)}
                    className="w-full bg-[#3F403F] border border-white/20 text-white text-sm px-3.5 py-2.5 focus:outline-none focus:border-[#D80428]"
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.shortTitle}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hero-location"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#EDF2F4]/70 mb-1.5"
                  >
                    Site Location (Optional)
                  </label>
                  <input
                    id="hero-location"
                    type="text"
                    value={quickLocation}
                    onChange={(e) => setQuickLocation(e.target.value)}
                    placeholder="City, industrial estate, or corridor"
                    className="w-full bg-[#3F403F] border border-white/20 text-white placeholder-white/45 text-sm px-3.5 py-2.5 focus:outline-none focus:border-[#D80428]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-[#D80428] hover:bg-[#E0003F] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Continue to Quote Form</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Subtle Brand Manifesto Bar */}
        <div className="relative z-10 border-t border-white/12 bg-[#252625]/70 backdrop-blur-sm">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-14 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono tracking-wider text-[#EDF2F4]/70">
            <span>POWERFUL LIFTING · PRECISE EXECUTION · RELIABLE PROJECT SUPPORT</span>
            <span className="hidden md:inline text-[#EDF2F4]/55">
              CONSTRUCTION · INFRASTRUCTURE · INDUSTRIAL MACHINERY · WAREHOUSING
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 – CAPABILITY HIGHLIGHTS STRIP
      ===================================================================== */}
      <section className="bg-[#F8F8FA] border-b border-[#3F403F]/12">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#3F403F]/12">
            {CAPABILITY_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.code}
                className="group py-8 sm:py-10 sm:px-6 first:sm:pl-0 last:sm:pr-0 transition-colors"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="text-[#3F403F] group-hover:text-[#D80428] transition-colors duration-200">
                    <CapabilityLineIcon index={idx} />
                  </div>
                  <span className="font-mono text-xs text-[#3F403F]/45 tabular-nums">
                    {item.code}
                  </span>
                </div>
                <h2 className="font-display text-xl font-extrabold text-[#3F403F] leading-snug">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-sm text-[#3F403F]/75 leading-relaxed">
                  {item.detail}
                </p>
                <div className="mt-5 h-[2px] w-10 bg-[#3F403F]/15 group-hover:w-20 group-hover:bg-[#D80428] transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 – OUR CORE CRANE SERVICES (ASYMMETRIC EDITORIAL LAYOUT)
      ===================================================================== */}
      <section className="bg-[#F8F8FA] py-20 lg:py-28">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
          {/* Section Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#3F403F]/12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D80428] mb-3">
                Core Crane Rental Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#3F403F] leading-[1.08]">
                Lifting Solutions for Every Project Challenge
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'services' })}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#3F403F] hover:text-[#D80428] transition-colors cursor-pointer"
              >
                <span>View Complete Service Directory</span>
                <ArrowRight className="w-4 h-4 text-[#D80428]" />
              </button>
            </div>
          </div>

          {/* EDITORIAL BLOCK A: Service 01 (Wide Photo Panel) + Service 02 (Tall Charcoal Split) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Service 01 */}
            <article className="group lg:col-span-7 relative bg-[#252625] text-white overflow-hidden flex flex-col justify-between min-h-[420px]">
              <ServiceTechnicalScene
                variant={SERVICES[0].visual}
                alt={SERVICES[0].title}
                aspectClass="aspect-auto"
                className="absolute inset-0 w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#252625]/95 via-[#252625]/55 to-[#252625]/25" />

              <div className="relative z-10 p-7 sm:p-9 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-white/80">
                  Service {SERVICES[0].number} · Construction Support
                </span>
                <span className="w-8 h-[2px] bg-[#D80428]" aria-hidden="true" />
              </div>

              <div className="relative z-10 p-7 sm:p-9 space-y-4">
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {SERVICES[0].title}
                </h3>
                <p className="text-sm sm:text-base text-[#EDF2F4]/85 max-w-xl leading-relaxed">
                  {SERVICES[0].summary}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ page: 'service-detail', slug: SERVICES[0].slug })
                    }
                    className="px-5 py-2.5 bg-[#D80428] hover:bg-[#E0003F] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestQuote({ service: SERVICES[0].title })}
                    className="text-xs sm:text-sm font-semibold text-white/90 hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            </article>

            {/* Service 02 */}
            <article className="group lg:col-span-5 bg-[#3F403F] text-white flex flex-col justify-between overflow-hidden">
              <ServiceTechnicalScene
                variant={SERVICES[1].visual}
                alt={SERVICES[1].title}
                aspectClass="aspect-[16/10]"
              />
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#EDF2F4]/65">
                    Service {SERVICES[1].number} · Industrial Facilities
                  </p>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    {SERVICES[1].title}
                  </h3>
                  <p className="text-sm text-[#EDF2F4]/82 leading-relaxed">
                    {SERVICES[1].summary}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/12 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ page: 'service-detail', slug: SERVICES[1].slug })
                    }
                    className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#E0003F] transition-colors cursor-pointer"
                  >
                    <span>Service Scope</span>
                    <ArrowRight className="w-4 h-4 text-[#D80428]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestQuote({ service: SERVICES[1].title })}
                    className="text-xs font-mono uppercase tracking-wider text-[#EDF2F4]/75 hover:text-white cursor-pointer"
                  >
                    Request Quote →
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* EDITORIAL BLOCK B: Services 03, 04, 05 Interactive Split Ledger */}
          <div className="bg-[#EDF2F4] border border-[#3F403F]/10 p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 divide-y divide-[#3F403F]/14">
                {SERVICES.slice(2, 5).map((svc, idx) => {
                  const globalIdx = idx + 2;
                  const isActive = activeLedgerIdx === globalIdx;
                  return (
                    <div
                      key={svc.id}
                      onMouseEnter={() => setActiveLedgerIdx(globalIdx)}
                      className={`py-6 first:pt-0 last:pb-0 transition-colors ${
                        isActive ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <span
                            className={`font-mono text-sm font-semibold tabular-nums pt-1 ${
                              isActive ? 'text-[#D80428]' : 'text-[#3F403F]/50'
                            }`}
                          >
                            {svc.number}
                          </span>
                          <div className="space-y-2">
                            <button
                              type="button"
                              onClick={() => setActiveLedgerIdx(globalIdx)}
                              className="text-left font-display text-xl sm:text-2xl font-extrabold text-[#3F403F] hover:text-[#D80428] transition-colors cursor-pointer"
                            >
                              {svc.title}
                            </button>
                            <p className="text-sm text-[#3F403F]/78 leading-relaxed max-w-lg">
                              {svc.summary}
                            </p>
                            <div className="flex flex-wrap items-center gap-5 pt-1">
                              <button
                                type="button"
                                onClick={() =>
                                  onNavigate({
                                    page: 'service-detail',
                                    slug: svc.slug,
                                  })
                                }
                                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D80428] hover:text-[#8A0000] cursor-pointer"
                              >
                                <span>View Details</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onRequestQuote({ service: svc.title })}
                                className="text-xs font-semibold text-[#3F403F]/75 hover:text-[#3F403F] underline underline-offset-4 cursor-pointer"
                              >
                                Request Quote
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Technical Preview Column */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-[#252625] text-white overflow-hidden">
                <ServiceTechnicalScene
                  variant={SERVICES[activeLedgerIdx].visual}
                  alt={SERVICES[activeLedgerIdx].title}
                  aspectClass="aspect-[4/3]"
                />
                <div className="p-6 space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#D80428]">
                    Active Scope Preview · Service {SERVICES[activeLedgerIdx].number}
                  </p>
                  <p className="font-display text-lg font-bold text-white">
                    {SERVICES[activeLedgerIdx].title}
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#EDF2F4]/78">
                    {SERVICES[activeLedgerIdx].applications.slice(0, 2).map((app) => (
                      <li key={app}>· {app}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* EDITORIAL BLOCK C: Service 06 (Infrastructure Feature) + Services 07 & 08 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Service 06 Infrastructure Marquee */}
            <article className="group lg:col-span-5 relative bg-[#8A0000] text-white overflow-hidden flex flex-col justify-between min-h-[380px]">
              <ServiceTechnicalScene
                variant={SERVICES[5].visual}
                alt={SERVICES[5].title}
                aspectClass="aspect-auto"
                className="absolute inset-0 w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#252625]/95 via-[#8A0000]/55 to-[#252625]/35" />

              <div className="relative z-10 p-7 sm:p-8">
                <span className="font-mono text-xs uppercase tracking-widest text-white/80">
                  Service {SERVICES[5].number} · Civil &amp; Utilities
                </span>
              </div>

              <div className="relative z-10 p-7 sm:p-8 space-y-4">
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {SERVICES[5].title}
                </h3>
                <p className="text-sm text-[#EDF2F4]/88 leading-relaxed">
                  {SERVICES[5].summary}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ page: 'service-detail', slug: SERVICES[5].slug })
                    }
                    className="px-4 py-2.5 bg-white text-[#252625] hover:bg-[#EDF2F4] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Explore Infrastructure Support</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D80428]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestQuote({ service: SERVICES[5].title })}
                    className="text-xs font-semibold text-white underline underline-offset-4 cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </article>

            {/* Services 07 & 08 Stacked Split Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-6">
              {[SERVICES[6], SERVICES[7]].map((svc) => (
                <article
                  key={svc.id}
                  className="group grid grid-cols-1 sm:grid-cols-12 bg-white border border-[#3F403F]/12 overflow-hidden"
                >
                  <div className="sm:col-span-5">
                    <ServiceTechnicalScene
                      variant={svc.visual}
                      alt={svc.title}
                      aspectClass="aspect-[4/3] sm:aspect-auto sm:h-full"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <span className="font-mono text-xs text-[#D80428] font-semibold">
                        Service {svc.number}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#3F403F]">
                        {svc.title}
                      </h3>
                      <p className="text-sm text-[#3F403F]/76 leading-relaxed">
                        {svc.summary}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#3F403F]/10 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ page: 'service-detail', slug: svc.slug })
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3F403F] hover:text-[#D80428] transition-colors cursor-pointer"
                      >
                        <span>Read Service Guide</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#D80428]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRequestQuote({ service: svc.title })}
                        className="text-xs font-semibold text-[#D80428] hover:text-[#8A0000] cursor-pointer"
                      >
                        Request Quote
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 – HOW OUR CRANE RENTAL PROCESS WORKS (HORIZONTAL TIMELINE)
      ===================================================================== */}
      <section className="bg-[#EDF2F4] py-20 lg:py-24 border-y border-[#3F403F]/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D80428] mb-3">
              Operational Workflow
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#3F403F] leading-[1.1]">
              From Project Requirements to Precision Lifting
            </h2>
            <p className="mt-4 text-base text-[#3F403F]/78 leading-relaxed">
              A clear, structured five-stage workflow designed so both experienced site
              engineers and first-time crane rental clients know exactly what happens next.
            </p>
          </div>

          {/* Horizontal Animated Progress Timeline */}
          <div className="relative">
            {/* Desktop connecting technical line */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-6 right-6 h-[2px] bg-[#3F403F]/18"
            >
              <div
                className="h-full bg-[#D80428] transition-all duration-300 ease-out"
                style={{
                  width: `${(activeStepIdx / (PROCESS_STEPS.length - 1)) * 100}%`,
                }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeStepIdx;
                const isPast = idx < activeStepIdx;
                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`group text-left p-5 transition-colors cursor-pointer relative ${
                      isActive
                        ? 'bg-[#3F403F] text-white'
                        : 'bg-[#F8F8FA] text-[#3F403F] hover:bg-white border border-[#3F403F]/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className={`inline-flex items-center justify-center w-11 h-11 font-mono text-sm font-bold tabular-nums transition-colors ${
                          isActive
                            ? 'bg-[#D80428] text-white'
                            : isPast
                              ? 'bg-[#3F403F] text-white'
                              : 'bg-[#EDF2F4] text-[#3F403F] group-hover:bg-[#D80428] group-hover:text-white'
                        }`}
                      >
                        {step.step}
                      </span>
                      <span
                        className={`font-mono text-[11px] uppercase tracking-wider ${
                          isActive ? 'text-[#EDF2F4]/70' : 'text-[#3F403F]/45'
                        }`}
                      >
                        Stage {idx + 1}/5
                      </span>
                    </div>
                    <h3
                      className={`font-display text-lg font-extrabold leading-snug ${
                        isActive ? 'text-white' : 'text-[#3F403F]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isActive ? 'text-[#EDF2F4]/80' : 'text-[#3F403F]/70'
                      }`}
                    >
                      {step.shortDesc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Engineering Briefing Strip */}
          <div className="bg-[#F8F8FA] border border-[#3F403F]/14 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-3 font-mono text-xs text-[#D80428] uppercase tracking-wider">
                <span>Step {PROCESS_STEPS[activeStepIdx].step}</span>
                <span aria-hidden="true">·</span>
                <span>{PROCESS_STEPS[activeStepIdx].deliverable}</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#3F403F]">
                {PROCESS_STEPS[activeStepIdx].title}
              </h3>
              <p className="text-sm sm:text-base text-[#3F403F]/80 leading-relaxed">
                {PROCESS_STEPS[activeStepIdx].detail}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveStepIdx((prev) =>
                    prev === 0 ? PROCESS_STEPS.length - 1 : prev - 1
                  )
                }
                aria-label="Previous process stage"
                className="w-11 h-11 border border-[#3F403F]/20 hover:border-[#D80428] flex items-center justify-center text-[#3F403F] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveStepIdx((prev) => (prev + 1) % PROCESS_STEPS.length)
                }
                aria-label="Next process stage"
                className="w-11 h-11 border border-[#3F403F]/20 hover:border-[#D80428] flex items-center justify-center text-[#3F403F] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onRequestQuote()}
                className="px-5 py-3 bg-[#D80428] hover:bg-[#E0003F] text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Start Step 01
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 – EQUIPMENT & LIFTING CAPABILITIES
      ===================================================================== */}
      <section className="bg-[#F8F8FA] py-20 lg:py-28">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D80428] mb-3">
                Equipment &amp; Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#3F403F] leading-[1.08]">
                The Right Lifting Support for Your Operation
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'equipment' })}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#3F403F] hover:text-[#D80428] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Inspect All Equipment Categories</span>
              <ArrowRight className="w-4 h-4 text-[#D80428]" />
            </button>
          </div>

          {/* Interactive Category Selector Bar */}
          <div
            role="tablist"
            aria-label="Equipment Categories"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2"
          >
            {EQUIPMENT_CATEGORIES.map((eq) => {
              const active = eq.id === activeEquipment.id;
              return (
                <button
                  key={eq.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveEquipmentId(eq.id)}
                  className={`p-4 text-left border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#3F403F] text-white border-[#3F403F]'
                      : 'bg-[#EDF2F4] text-[#3F403F] border-transparent hover:border-[#3F403F]/25'
                  }`}
                >
                  <p
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-[#E0003F]' : 'text-[#3F403F]/55'
                    }`}
                  >
                    {eq.code}
                  </p>
                  <p className="font-display text-sm font-bold mt-1 leading-snug">
                    {eq.name}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Equipment Dossier Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#3F403F]/14 overflow-hidden">
            <div className="lg:col-span-6">
              <ServiceTechnicalScene
                variant={activeEquipment.visual}
                alt={`${activeEquipment.name} operational illustration`}
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
              />
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-7">
              <div className="space-y-4">
                <div className="flex items-center gap-3 font-mono text-xs text-[#3F403F]/65">
                  <span className="text-[#D80428] font-semibold">
                    {activeEquipment.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeEquipment.categoryLabel}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#3F403F]">
                  {activeEquipment.name}
                </h3>

                <p className="text-sm sm:text-base text-[#3F403F]/80 leading-relaxed">
                  {activeEquipment.summary}
                </p>

                {/* Technical Specifications Table (Editable Fleet Placeholders) */}
                <div className="border-t border-b border-[#3F403F]/12 divide-y divide-[#3F403F]/10">
                  {activeEquipment.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                    >
                      <span className="font-mono text-xs uppercase tracking-wider text-[#3F403F]/60">
                        {spec.label}
                      </span>
                      <span className="font-medium text-[#3F403F]">{spec.value}</span>
                    </div>
                  ))}
                </div>

                {/* Operational Applications */}
                <div className="space-y-2 pt-1">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#3F403F]/60">
                    Operational Applications
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#3F403F]/85">
                    {activeEquipment.applications.map((app) => (
                      <li key={app} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#D80428] mt-0.5 shrink-0" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[#3F403F]/10 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onRequestQuote({ equipment: activeEquipment.name })
                  }
                  className="px-6 py-3 bg-[#D80428] hover:bg-[#E0003F] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Enquire About {activeEquipment.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-xs text-[#3F403F]/60">
                  {activeEquipment.availabilityNote}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 – INDUSTRIES WE SUPPORT
      ===================================================================== */}
      <section className="bg-[#252625] text-[#F8F8FA] py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid-dark opacity-50 pointer-events-none" />

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/12 pb-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E0003F] mb-3">
                Sector Expertise
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-white leading-[1.08]">
                Supporting Industries That Build and Move the World
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'industries' })}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#EDF2F4] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Explore All Industries</span>
              <ArrowRight className="w-4 h-4 text-[#D80428]" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Interactive Industry Index */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INDUSTRIES.map((ind) => {
                const isSelected = ind.id === activeIndustry.id;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    onClick={() => setActiveIndustryId(ind.id)}
                    className={`text-left p-5 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#D80428] border-[#D80428] text-white'
                        : 'bg-[#3F403F]/45 border-white/10 text-[#EDF2F4] hover:border-white/30'
                    }`}
                  >
                    <p
                      className={`font-mono text-xs tabular-nums ${
                        isSelected ? 'text-white/80' : 'text-[#E0003F]'
                      }`}
                    >
                      {ind.number}
                    </p>
                    <p className="font-display text-base font-bold mt-2 leading-snug">
                      {ind.name}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Editorial Sector Showcase */}
            <div className="lg:col-span-6 bg-[#3F403F]/40 border border-white/12 flex flex-col justify-between overflow-hidden">
              <ServiceTechnicalScene
                variant={activeIndustry.visual}
                alt={`${activeIndustry.name} heavy lifting operations`}
                aspectClass="aspect-[16/9]"
              />
              <div className="p-7 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#E0003F]">
                    Sector {activeIndustry.number} · {activeIndustry.name}
                  </p>
                  <p className="text-base text-[#EDF2F4]/90 leading-relaxed">
                    {activeIndustry.summary}
                  </p>
                  <p className="text-xs font-mono text-[#EDF2F4]/65">
                    PRIMARY FOCUS: {activeIndustry.liftingFocus}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
                  <ul className="space-y-1 text-xs text-[#EDF2F4]/80">
                    {activeIndustry.typicalOperations.map((op) => (
                      <li key={op}>· {op}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() =>
                      onRequestQuote({
                        service: `General Crane Rental Discussion`,
                      })
                    }
                    className="px-5 py-2.5 bg-white text-[#252625] hover:bg-[#EDF2F4] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Discuss Sector Needs
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07 – HEAVY LIFTING IN ACTION (FILTERABLE PROJECT SHOWCASE)
      ===================================================================== */}
      <section className="bg-[#EDF2F4] py-20 lg:py-28">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D80428] mb-3">
                Operational Portfolio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#3F403F] leading-[1.08]">
                Real Work. Real Equipment. Real Project Support.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'projects' })}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#3F403F] hover:text-[#D80428] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Open Full Project Gallery</span>
              <ArrowRight className="w-4 h-4 text-[#D80428]" />
            </button>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 border-y border-[#3F403F]/12 py-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#3F403F]/60 mr-2">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filter:</span>
            </span>
            {(
              [
                'All',
                'Construction',
                'Industrial',
                'Infrastructure',
                'Machinery Relocation',
                'Material Handling',
              ] as const
            ).map((cat) => {
              const active = projectFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setProjectFilter(cat)}
                  className={`px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#D80428] text-white'
                      : 'bg-[#F8F8FA] text-[#3F403F] hover:bg-[#3F403F] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Asymmetric Editorial Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {filteredProjects.map((project, idx) => {
              const isLead = projectFilter === 'All' && idx === 0;
              return (
                <article
                  key={project.id}
                  className={`group bg-[#F8F8FA] border border-[#3F403F]/12 overflow-hidden flex flex-col justify-between ${
                    isLead ? 'md:col-span-2 lg:col-span-8' : 'lg:col-span-4'
                  }`}
                >
                  <div>
                    <ServiceTechnicalScene
                      variant={project.visual}
                      alt={project.title}
                      aspectClass={isLead ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                    />
                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#3F403F]/60">
                        <span className="text-[#D80428] font-semibold">
                          {project.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.code}</span>
                      </div>
                      <h3 className="font-display text-xl font-extrabold text-[#3F403F] leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#3F403F]/78 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[#3F403F]/10 space-y-2 text-xs">
                    <div className="flex justify-between gap-3">
                      <span className="font-mono uppercase text-[#3F403F]/55">
                        Application
                      </span>
                      <span className="font-semibold text-[#3F403F] text-right">
                        {project.liftingApplication}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="font-mono uppercase text-[#3F403F]/55">
                        Equipment
                      </span>
                      <span className="text-[#3F403F]/85 text-right">
                        {project.equipmentUsed}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="text-xs text-[#3F403F]/60 font-mono">
            Portfolio entries are structured for verified company photography and authorised client project records prior to live launch.
          </p>
        </div>
      </section>

      {/* =====================================================================
          SECTION 08 – WHY CHOOSE OUR CRANE RENTAL SERVICES? (DARK CHARCOAL)
      ===================================================================== */}
      <section className="bg-[#3F403F] text-[#F8F8FA] py-20 lg:py-28 relative overflow-hidden">
        <div className="h-2 w-full hazard-hairline opacity-35 absolute top-0 inset-x-0" />

        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E0003F] mb-3">
                Service Standards
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-white leading-[1.08]">
                A Reliable Partner for Your Lifting Requirements
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#EDF2F4]/82 leading-relaxed">
                Industrial decision-makers choose dependable operational planning over
                empty slogans. Our service philosophy centres on clear scope alignment,
                practical site awareness, and responsive coordination.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/14">
            {WHY_CHOOSE_VALUES.map((val) => (
              <div
                key={val.number}
                className="group p-7 border-r border-b border-white/14 hover:bg-[#252625]/55 transition-colors"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-[#E0003F] font-semibold tabular-nums">
                    {val.number}
                  </span>
                  <span className="w-6 h-[2px] bg-white/25 group-hover:w-12 group-hover:bg-[#D80428] transition-all duration-300" />
                </div>
                <h3 className="font-display text-lg font-extrabold text-white leading-snug">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm text-[#EDF2F4]/78 leading-relaxed">
                  {val.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09 – SAFETY & OPERATIONAL PLANNING (INTERACTIVE BLUEPRINT)
      ===================================================================== */}
      <section className="bg-[#F8F8FA] py-20 lg:py-28">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D80428] mb-3">
                Safety &amp; Operational Planning
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#3F403F] leading-[1.08]">
                Every Lift Begins with Proper Planning
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <button
                type="button"
                onClick={() => onRequestQuote()}
                className="px-6 py-3.5 bg-[#D80428] hover:bg-[#E0003F] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Discuss Your Lifting Requirements</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive CAD Blueprint Graphic */}
            <div className="lg:col-span-7 space-y-4">
              <EngineeringBlueprintLift
                stages={PLANNING_STAGES}
                activeStageId={activePlanning.id}
                onSelectStage={setActivePlanningId}
              />
              {/* Active Checkpoint Callout Strip */}
              <div className="bg-[#EDF2F4] border border-[#3F403F]/12 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[#D80428] font-semibold">
                    CHECKPOINT {activePlanning.code}
                  </p>
                  <h3 className="font-display text-lg font-extrabold text-[#3F403F] mt-0.5">
                    {activePlanning.title}
                  </h3>
                  <p className="text-sm text-[#3F403F]/78 mt-1 leading-relaxed">
                    {activePlanning.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive 6-Stage Engineering Checklist */}
            <div className="lg:col-span-5 divide-y divide-[#3F403F]/14 border-y border-[#3F403F]/14">
              {PLANNING_STAGES.map((stage) => {
                const isActive = stage.id === activePlanning.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActivePlanningId(stage.id)}
                    className={`w-full text-left py-4 px-4 transition-colors cursor-pointer flex items-start gap-4 ${
                      isActive
                        ? 'bg-[#3F403F] text-white'
                        : 'hover:bg-[#EDF2F4] text-[#3F403F]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-bold pt-0.5 tabular-nums ${
                        isActive ? 'text-[#E0003F]' : 'text-[#D80428]'
                      }`}
                    >
                      {stage.code}
                    </span>
                    <div>
                      <p className="font-display text-base font-bold leading-snug">
                        {stage.title}
                      </p>
                      <p
                        className={`text-xs mt-1 leading-relaxed ${
                          isActive ? 'text-[#EDF2F4]/80' : 'text-[#3F403F]/70'
                        }`}
                      >
                        {stage.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10 – CUSTOMER TESTIMONIALS (EDITORIAL SLIDER — VERIFIED SLOTS)
      ===================================================================== */}
      <section className="bg-[#EDF2F4] py-20 lg:py-24 border-y border-[#3F403F]/12">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D80428]">
                Client Feedback
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#3F403F] leading-[1.1]">
                What Our Clients Say About Working With Us
              </h2>
              <p className="text-sm text-[#3F403F]/75 leading-relaxed">
                Dedicated editorial layout ready for verified, client-authorised project
                endorsements and partner logos.
              </p>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx((prev) =>
                      prev === 0 ? TESTIMONIAL_SLOTS.length - 1 : prev - 1
                    )
                  }
                  aria-label="Previous client feedback slot"
                  className="w-11 h-11 bg-[#F8F8FA] border border-[#3F403F]/20 hover:border-[#D80428] flex items-center justify-center text-[#3F403F] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx((prev) => (prev + 1) % TESTIMONIAL_SLOTS.length)
                  }
                  aria-label="Next client feedback slot"
                  className="w-11 h-11 bg-[#F8F8FA] border border-[#3F403F]/20 hover:border-[#D80428] flex items-center justify-center text-[#3F403F] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <span className="font-mono text-xs text-[#3F403F]/65 ml-2 tabular-nums">
                  0{testimonialIdx + 1} / 0{TESTIMONIAL_SLOTS.length}
                </span>
              </div>
            </div>

            <div className="lg:col-span-8 bg-[#F8F8FA] border border-[#3F403F]/14 p-8 sm:p-12 space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#3F403F]/65 pb-5 border-b border-[#3F403F]/10">
                <span className="text-[#D80428] font-semibold uppercase tracking-wider">
                  {TESTIMONIAL_SLOTS[testimonialIdx].category}
                </span>
                <span>{TESTIMONIAL_SLOTS[testimonialIdx].projectScope}</span>
              </div>

              <blockquote className="font-display text-xl sm:text-2xl font-semibold text-[#3F403F] leading-relaxed">
                &ldquo;{TESTIMONIAL_SLOTS[testimonialIdx].quoteSlot}&rdquo;
              </blockquote>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#3F403F]/10">
                <div>
                  <p className="font-display font-bold text-[#3F403F]">
                    {TESTIMONIAL_SLOTS[testimonialIdx].clientNamePlaceholder}
                  </p>
                  <p className="text-xs text-[#3F403F]/65 mt-0.5">
                    {TESTIMONIAL_SLOTS[testimonialIdx].organisationPlaceholder}
                  </p>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#3F403F]/55">
                  {TESTIMONIAL_SLOTS[testimonialIdx].authorisationStatus}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11 – FREQUENTLY ASKED QUESTIONS (INTERACTIVE ACCORDION)
      ===================================================================== */}
      <section className="bg-[#F8F8FA] py-20 lg:py-28">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D80428]">
                Frequently Asked Questions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#3F403F] leading-[1.1]">
                Practical Answers for Project &amp; Site Teams
              </h2>
              <p className="text-sm sm:text-base text-[#3F403F]/76 leading-relaxed">
                Clear guidance on crane rental enquiries, equipment selection, site
                preparation, and project coordination.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'faq' })}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D80428] hover:text-[#8A0000] cursor-pointer"
                >
                  <span>Open Dedicated FAQ Page</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#3F403F]/14 border-y border-[#3F403F]/14">
              {FAQS.map((item, idx) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-start justify-between gap-4 text-left group cursor-pointer"
                    >
                      <div className="flex items-start gap-4">
                        <span className="font-mono text-xs text-[#D80428] font-semibold pt-1 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-base sm:text-lg font-bold text-[#3F403F] group-hover:text-[#D80428] transition-colors">
                          {item.question}
                        </span>
                      </div>
                      <span className="w-8 h-8 border border-[#3F403F]/15 flex items-center justify-center shrink-0 text-[#3F403F] group-hover:border-[#D80428] group-hover:text-[#D80428]">
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-6 pl-9 pr-4 text-sm sm:text-base text-[#3F403F]/80 leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 12 – HIGH-CONVERSION ENQUIRY SECTION
      ===================================================================== */}
      <EnquirySection
        id="quote-enquiry"
        presetService={quotePreset.service}
        presetEquipment={quotePreset.equipment}
      />
    </div>
  );
}
