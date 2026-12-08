import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  EQUIPMENT_CATEGORIES,
  FAQS,
  INDUSTRIES,
  PROJECTS,
  RESOURCE_ARTICLES,
  SERVICES,
  WHY_CHOOSE_VALUES,
  ProjectItem,
} from '../data/siteData';
import { RouteState } from './Header';
import { ServiceTechnicalScene, SubtleCraneBackdrop } from './CraneArtwork';
import { EnquirySection } from './EnquirySection';

interface PageCommonProps {
  onNavigate: (next: RouteState) => void;
  onRequestQuote: (preset?: { service?: string; equipment?: string }) => void;
}

function PageHero({
  kicker,
  title,
  subtitle,
  actionLabel,
  onAction,
}: {
  kicker: string;
  title: string;
  subtitle: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <section className="relative bg-[#252625] text-[#F8F8FA] py-16 sm:py-20 lg:py-24 overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 blueprint-grid-dark opacity-70 pointer-events-none" />
      <SubtleCraneBackdrop
        tone="dark"
        className="absolute right-0 top-0 w-[620px] h-full opacity-70"
      />
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[2px] bg-[#D80428]" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#EDF2F4]/80">
              {kicker}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-[#EDF2F4]/82 leading-relaxed">
            {subtitle}
          </p>
          {actionLabel && onAction && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onAction}
                className="px-6 py-3.5 bg-[#D80428] hover:bg-[#E0003F] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{actionLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   PAGE 1 – ABOUT US
============================================================================ */
export function AboutPage({ onNavigate, onRequestQuote }: PageCommonProps) {
  return (
    <div>
      <PageHero
        kicker="About Ironcrest Crane & Lifting"
        title="Engineered Coordination for Heavy Lifting & Site Support"
        subtitle="Built around dependable crane rental, practical operational planning, and clear communication for construction contractors, factories, and industrial project teams."
        actionLabel="Discuss Your Project"
        onAction={() => onRequestQuote()}
      />

      {/* Company Introduction & Background */}
      <section className="bg-[#F8F8FA] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#D80428]">
              Company Introduction &amp; Business Background
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#3F403F] leading-tight">
              Practical Lifting Support Grounded in Real Site Conditions
            </h2>
            <p className="text-base text-[#3F403F]/80 leading-relaxed">
              Heavy lifting is rarely an isolated task—it is a critical milestone inside
              larger construction programmes, plant installations, and infrastructure
              schedules. Our organisation focuses on coordinating suitable crane
              equipment and disciplined site execution so your deliveries, steelwork, and
              machinery move smoothly.
            </p>
            <p className="text-base text-[#3F403F]/80 leading-relaxed">
              [Company Background Slot — Insert verified company founding history,
              regional coverage footprint, and operational leadership overview prior to
              publication.]
            </p>
          </div>

          <div className="lg:col-span-6">
            <ServiceTechnicalScene
              variant="infrastructure-girder"
              alt="All-terrain mobile cranes supporting civil infrastructure construction"
              aspectClass="aspect-[16/10]"
            />
          </div>
        </div>
      </section>

      {/* Mission & Operational Values */}
      <section className="bg-[#EDF2F4] py-16 lg:py-24 border-y border-[#3F403F]/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                label: 'Our Mission',
                title: 'Dependable Project Execution',
                body: 'To support construction, industrial, and infrastructure clients with well-planned crane rental operations delivered through honest scoping and reliable scheduling.',
              },
              {
                label: 'Service Approach',
                title: 'Plan First, Lift Precisely',
                body: 'Every enquiry begins with reviewing load mass, reach geometry, access space, and site readiness before recommending equipment.',
              },
              {
                label: 'Operational Capabilities',
                title: 'Eight Core Lifting Disciplines',
                body: 'From heavy construction materials and structural steel installation to manufacturing machinery positioning and warehouse handling.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-[#F8F8FA] border border-[#3F403F]/12 p-8 space-y-3"
              >
                <p className="font-mono text-xs uppercase tracking-widest text-[#D80428]">
                  {card.label}
                </p>
                <h3 className="font-display text-2xl font-extrabold text-[#3F403F]">
                  {card.title}
                </h3>
                <p className="text-sm text-[#3F403F]/78 leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <h3 className="font-display text-2xl font-extrabold text-[#3F403F] mb-6">
              Why Customers Choose Our Service
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {WHY_CHOOSE_VALUES.map((val) => (
                <div
                  key={val.number}
                  className="bg-white border border-[#3F403F]/10 p-5 space-y-2"
                >
                  <span className="font-mono text-xs text-[#D80428] font-semibold">
                    {val.number}
                  </span>
                  <h4 className="font-display text-base font-bold text-[#3F403F]">
                    {val.title}
                  </h4>
                  <p className="text-xs text-[#3F403F]/75 leading-relaxed">{val.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'services' })}
              className="px-6 py-3 bg-[#3F403F] hover:bg-[#252625] text-white text-sm font-bold cursor-pointer"
            >
              Explore Our Services
            </button>
            <button
              type="button"
              onClick={() => onRequestQuote()}
              className="px-6 py-3 bg-[#D80428] hover:bg-[#E0003F] text-white text-sm font-bold cursor-pointer"
            >
              Request a Crane Quote
            </button>
          </div>
        </div>
      </section>

      <EnquirySection id="about-enquiry" compact />
    </div>
  );
}

/* ============================================================================
   PAGE 2 – CRANE RENTAL SERVICES OVERVIEW
============================================================================ */
export function ServicesOverviewPage({ onNavigate, onRequestQuote }: PageCommonProps) {
  return (
    <div>
      <PageHero
        kicker="Crane Rental Services & Applications"
        title="Comprehensive Heavy Lifting Support Across Every Site Stage"
        subtitle="Select any service discipline below to review operational applications, pre-lift requirements, and site considerations."
        actionLabel="Request a Service Quote"
        onAction={() => onRequestQuote()}
      />

      <section className="bg-[#F8F8FA] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((svc) => (
              <article
                key={svc.id}
                className="group bg-white border border-[#3F403F]/12 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <ServiceTechnicalScene
                    variant={svc.visual}
                    alt={svc.title}
                    aspectClass="aspect-[16/9]"
                  />
                  <div className="p-7 space-y-4">
                    <div className="flex items-center justify-between font-mono text-xs text-[#D80428]">
                      <span>SERVICE {svc.number}</span>
                      <span className="text-[#3F403F]/50">{svc.applications.length} KEY APPLICATIONS</span>
                    </div>
                    <h2 className="font-display text-2xl font-extrabold text-[#3F403F]">
                      {svc.title}
                    </h2>
                    <p className="text-sm text-[#3F403F]/80 leading-relaxed">
                      {svc.heroSummary}
                    </p>
                    <ul className="space-y-1.5 pt-2 text-xs text-[#3F403F]/75">
                      {svc.applications.slice(0, 3).map((app) => (
                        <li key={app} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#D80428] mt-0.5 shrink-0" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-7 py-5 bg-[#EDF2F4]/60 border-t border-[#3F403F]/10 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ page: 'service-detail', slug: svc.slug })
                    }
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#3F403F] hover:text-[#D80428] transition-colors cursor-pointer"
                  >
                    <span>View Detailed Specification</span>
                    <ArrowRight className="w-4 h-4 text-[#D80428]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestQuote({ service: svc.title })}
                    className="text-xs font-bold uppercase tracking-wider text-[#D80428] hover:text-[#8A0000] cursor-pointer"
                  >
                    Quote →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection id="services-enquiry" compact />
    </div>
  );
}

/* ============================================================================
   PAGE 3 – INDIVIDUAL SERVICE DETAIL PAGE (ALL 8 SERVICES)
============================================================================ */
export function ServiceDetailPage({
  slug,
  onNavigate,
  onRequestQuote,
}: PageCommonProps & { slug: string }) {
  const service = SERVICES.find((s) => s.slug === slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!service) {
    return <NotFoundPage onNavigate={onNavigate} onRequestQuote={onRequestQuote} />;
  }

  const related = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));

  return (
    <div>
      {/* Service-specific Hero */}
      <section className="bg-[#252625] text-white py-14 lg:py-20 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'services' })}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#EDF2F4]/70 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#D80428]" />
            <span>Back to All Crane Services</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E0003F]">
                Service {service.number} · Operational Specification
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-[1.08]">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-[#EDF2F4]/85 leading-relaxed">
                {service.heroSummary}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onRequestQuote({ service: service.title })}
                  className="px-6 py-3.5 bg-[#D80428] hover:bg-[#E0003F] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Request a Quote for This Service</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="px-5 py-3.5 border border-white/25 hover:border-white text-sm font-semibold text-white inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#D80428]" />
                  <span>Call Dispatch</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ServiceTechnicalScene
                variant={service.visual}
                alt={service.title}
                aspectClass="aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Applications, Project Requirements, Operational Considerations */}
      <section className="bg-[#F8F8FA] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white border border-[#3F403F]/12 p-7 space-y-4">
              <p className="font-mono text-xs uppercase tracking-widest text-[#D80428]">
                01 · Applications
              </p>
              <h2 className="font-display text-xl font-extrabold text-[#3F403F]">
                Where This Service Applies
              </h2>
              <ul className="space-y-3 text-sm text-[#3F403F]/80">
                {service.applications.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#D80428] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#3F403F]/12 p-7 space-y-4">
              <p className="font-mono text-xs uppercase tracking-widest text-[#D80428]">
                02 · Project Requirements
              </p>
              <h2 className="font-display text-xl font-extrabold text-[#3F403F]">
                Information to Share Early
              </h2>
              <ul className="space-y-3 text-sm text-[#3F403F]/80">
                {service.projectRequirements.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#D80428] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#3F403F] text-white p-7 space-y-4">
              <p className="font-mono text-xs uppercase tracking-widest text-[#E0003F]">
                03 · Operational Considerations
              </p>
              <h2 className="font-display text-xl font-extrabold text-white">
                Field Planning Priorities
              </h2>
              <ul className="space-y-3 text-sm text-[#EDF2F4]/82">
                {service.operationalConsiderations.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#E0003F] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Service FAQs */}
          <div className="bg-[#EDF2F4] border border-[#3F403F]/12 p-7 sm:p-10 space-y-6">
            <h2 className="font-display text-2xl font-extrabold text-[#3F403F]">
              Service-Specific Questions
            </h2>
            <div className="divide-y divide-[#3F403F]/14 border-y border-[#3F403F]/14">
              {service.faqs.map((faq, idx) => (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base font-bold text-[#3F403F]">
                      {faq.question}
                    </span>
                    {openFaq === idx ? (
                      <Minus className="w-4 h-4 text-[#D80428] shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#3F403F] shrink-0" />
                    )}
                  </button>
                  {openFaq === idx && (
                    <p className="pb-5 text-sm text-[#3F403F]/80 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Related Services */}
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-extrabold text-[#3F403F]">
              Related Crane Rental Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <button
                  key={rel.slug}
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'service-detail', slug: rel.slug })
                  }
                  className="text-left bg-white border border-[#3F403F]/12 p-6 hover:border-[#D80428] transition-colors space-y-2.5 cursor-pointer"
                >
                  <span className="font-mono text-xs text-[#D80428] font-semibold">
                    Service {rel.number}
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-[#3F403F]">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-[#3F403F]/75 leading-relaxed">
                    {rel.summary}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EnquirySection
        id="service-detail-enquiry"
        presetService={service.title}
        compact
      />
    </div>
  );
}

/* ============================================================================
   PAGE 4 – EQUIPMENT & CAPABILITIES
============================================================================ */
export function EquipmentPage({ onRequestQuote }: PageCommonProps) {
  return (
    <div>
      <PageHero
        kicker="Equipment & Lifting Capabilities"
        title="Fleet Categories Matched to Project Geometry & Ground Conditions"
        subtitle="Review available crane categories and rigging support. Exact unit specifications, load charts, and availability are confirmed directly against your lifting scope."
        actionLabel="Discuss Equipment Selection"
        onAction={() => onRequestQuote()}
      />

      <section className="bg-[#F8F8FA] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          {EQUIPMENT_CATEGORIES.map((eq, idx) => (
            <article
              key={eq.id}
              className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#3F403F]/14 overflow-hidden"
            >
              <div
                className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
              >
                <ServiceTechnicalScene
                  variant={eq.visual}
                  alt={eq.name}
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                />
              </div>
              <div className="lg:col-span-7 p-7 sm:p-10 space-y-6">
                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#D80428]">
                    {eq.code} · {eq.categoryLabel}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#3F403F]">
                    {eq.name}
                  </h2>
                  <p className="text-sm sm:text-base text-[#3F403F]/80 leading-relaxed">
                    {eq.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#EDF2F4] p-5">
                  {eq.specifications.map((spec) => (
                    <div key={spec.label} className="space-y-0.5">
                      <p className="font-mono text-[11px] uppercase text-[#3F403F]/55">
                        {spec.label}
                      </p>
                      <p className="text-sm font-semibold text-[#3F403F]">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <ul className="space-y-1 text-xs text-[#3F403F]/80">
                    {eq.applications.map((app) => (
                      <li key={app}>· {app}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => onRequestQuote({ equipment: eq.name })}
                    className="px-5 py-3 bg-[#D80428] hover:bg-[#E0003F] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Enquire: {eq.name}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <EnquirySection id="equipment-enquiry" compact />
    </div>
  );
}

/* ============================================================================
   PAGE 5 – INDUSTRIES
============================================================================ */
export function IndustriesPage({ onRequestQuote }: PageCommonProps) {
  return (
    <div>
      <PageHero
        kicker="Industries Supported"
        title="Sector-Aware Crane Support Across Construction, Infrastructure & Industry"
        subtitle="Every sector carries distinct site access rules, scheduling windows, and rigging tolerances. Explore how we coordinate lifting operations across eight core industries."
        actionLabel="Discuss Your Sector Project"
        onAction={() => onRequestQuote()}
      />

      <section className="bg-[#F8F8FA] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {INDUSTRIES.map((ind) => (
            <article
              key={ind.id}
              className="bg-white border border-[#3F403F]/12 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <ServiceTechnicalScene
                  variant={ind.visual}
                  alt={ind.name}
                  aspectClass="aspect-[16/9]"
                />
                <div className="p-7 space-y-4">
                  <span className="font-mono text-xs text-[#D80428] font-semibold">
                    SECTOR {ind.number}
                  </span>
                  <h2 className="font-display text-2xl font-extrabold text-[#3F403F]">
                    {ind.name}
                  </h2>
                  <p className="text-sm text-[#3F403F]/80 leading-relaxed">
                    {ind.summary}
                  </p>
                  <p className="text-xs font-mono text-[#3F403F]/65 bg-[#EDF2F4] p-3">
                    LIFTING FOCUS: {ind.liftingFocus}
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#3F403F]/82">
                    {ind.typicalOperations.map((op) => (
                      <li key={op} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#D80428] mt-0.5 shrink-0" />
                        <span>{op}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-7 py-4 border-t border-[#3F403F]/10 bg-[#F8F8FA]">
                <button
                  type="button"
                  onClick={() =>
                    onRequestQuote({ service: 'General Crane Rental Discussion' })
                  }
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D80428] hover:text-[#8A0000] cursor-pointer"
                >
                  <span>Request Support for {ind.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <EnquirySection id="industries-enquiry" compact />
    </div>
  );
}

/* ============================================================================
   PAGE 6 – PROJECTS / GALLERY
============================================================================ */
export function ProjectsPage({ onRequestQuote }: PageCommonProps) {
  const [filter, setFilter] = useState<'All' | ProjectItem['category']>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visible =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div>
      <PageHero
        kicker="Project Portfolio & Gallery"
        title="Real Work. Real Equipment. Real Project Support."
        subtitle="Explore lifting applications across construction, industrial machinery, civil infrastructure, relocation, and material handling."
        actionLabel="Discuss a Similar Lift"
        onAction={() => onRequestQuote()}
      />

      <section className="bg-[#EDF2F4] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                'All',
                'Construction',
                'Industrial',
                'Infrastructure',
                'Machinery Relocation',
                'Material Handling',
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  filter === cat
                    ? 'bg-[#D80428] text-white'
                    : 'bg-[#F8F8FA] text-[#3F403F] hover:bg-[#3F403F] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((proj) => (
              <article
                key={proj.id}
                className="group bg-[#F8F8FA] border border-[#3F403F]/14 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <ServiceTechnicalScene
                    variant={proj.visual}
                    alt={proj.title}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#3F403F]/60">
                      <span className="text-[#D80428] font-semibold">
                        {proj.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{proj.code}</span>
                    </div>
                    <h2 className="font-display text-xl font-extrabold text-[#3F403F]">
                      {proj.title}
                    </h2>
                    <p className="text-sm text-[#3F403F]/78 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-[#3F403F]/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-[#3F403F]/65">
                    {proj.liftingApplication}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    className="text-xs font-bold text-[#D80428] hover:text-[#8A0000] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Inspect Scope →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Project Inspection Drawer / Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-[#252625]/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-[#F8F8FA] max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#3F403F]/20 shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 bg-[#252625] text-white">
              <div className="font-mono text-xs text-[#EDF2F4]/80">
                {selectedProject.code} · {selectedProject.category}
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project detail modal"
                className="w-9 h-9 flex items-center justify-center hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ServiceTechnicalScene
              variant={selectedProject.visual}
              alt={selectedProject.title}
              aspectClass="aspect-[16/9]"
            />

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-extrabold text-[#3F403F]"
                >
                  {selectedProject.title}
                </h2>
                <p className="text-xs font-mono text-[#3F403F]/60 mt-1">
                  LOCATION: {selectedProject.locationPlaceholder}
                </p>
              </div>
              <p className="text-sm sm:text-base text-[#3F403F]/82 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#EDF2F4] p-4 text-xs">
                <div>
                  <p className="font-mono uppercase text-[#3F403F]/55">Equipment Used</p>
                  <p className="font-semibold text-[#3F403F] mt-1">
                    {selectedProject.equipmentUsed}
                  </p>
                </div>
                <div>
                  <p className="font-mono uppercase text-[#3F403F]/55">
                    Lifting Application
                  </p>
                  <p className="font-semibold text-[#3F403F] mt-1">
                    {selectedProject.liftingApplication}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-xs uppercase text-[#D80428]">
                  Operational Highlights
                </p>
                <ul className="space-y-2 text-sm text-[#3F403F]/82">
                  {selectedProject.scopeHighlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#D80428] mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-[#3F403F]/65 border-t border-[#3F403F]/10 pt-4">
                {selectedProject.beforeAfterNote}
              </p>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 border border-[#3F403F]/25 text-sm font-semibold text-[#3F403F] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const app = selectedProject.liftingApplication;
                    setSelectedProject(null);
                    onRequestQuote({ service: app });
                  }}
                  className="px-6 py-2.5 bg-[#D80428] hover:bg-[#E0003F] text-white text-sm font-bold cursor-pointer"
                >
                  Enquire About a Similar Lift
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <EnquirySection id="projects-enquiry" compact />
    </div>
  );
}

/* ============================================================================
   PAGE 7 – CONTACT US
============================================================================ */
export function ContactPage({
  quotePreset,
}: {
  quotePreset: { service?: string; equipment?: string };
}) {
  return (
    <div>
      <PageHero
        kicker="Contact Our Operations Team"
        title="Speak Directly with Our Crane Rental & Lifting Desk"
        subtitle="Share load specifications, site access details, or scheduling questions via telephone, WhatsApp, or our project enquiry form."
      />

      <section className="bg-[#F8F8FA] py-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <a
              href={COMPANY_INFO.phoneHref}
              className="bg-white border border-[#3F403F]/12 p-6 hover:border-[#D80428] transition-colors space-y-3"
            >
              <Phone className="w-5 h-5 text-[#D80428]" />
              <p className="font-mono text-xs uppercase text-[#3F403F]/55">Telephone</p>
              <p className="font-display text-lg font-extrabold text-[#3F403F]">
                {COMPANY_INFO.phoneDisplay}
              </p>
              <p className="text-xs text-[#3F403F]/70">Click to call our dispatch desk</p>
            </a>

            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="bg-white border border-[#3F403F]/12 p-6 hover:border-[#D80428] transition-colors space-y-3"
            >
              <Mail className="w-5 h-5 text-[#D80428]" />
              <p className="font-mono text-xs uppercase text-[#3F403F]/55">Email</p>
              <p className="font-display text-base font-extrabold text-[#3F403F] break-all">
                {COMPANY_INFO.email}
              </p>
              <p className="text-xs text-[#3F403F]/70">Send drawings &amp; load sheets</p>
            </a>

            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-[#3F403F]/12 p-6 hover:border-[#D80428] transition-colors space-y-3"
            >
              <MessageSquare className="w-5 h-5 text-[#D80428]" />
              <p className="font-mono text-xs uppercase text-[#3F403F]/55">WhatsApp</p>
              <p className="font-display text-lg font-extrabold text-[#3F403F]">
                WhatsApp Enquiry
              </p>
              <p className="text-xs text-[#3F403F]/70">Share site access photos quickly</p>
            </a>

            <div className="bg-white border border-[#3F403F]/12 p-6 space-y-3">
              <Clock className="w-5 h-5 text-[#D80428]" />
              <p className="font-mono text-xs uppercase text-[#3F403F]/55">
                Business Hours
              </p>
              <p className="text-sm font-semibold text-[#3F403F] leading-snug">
                {COMPANY_INFO.hours}
              </p>
            </div>
          </div>

          {/* Dispatch Location & Service Coverage Schematic */}
          <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#252625] text-white border border-[#3F403F]/15 overflow-hidden">
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#E0003F]">
                  <MapPin className="w-4 h-4" />
                  <span>Operations Yard &amp; Service Coverage</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  Coordinated Dispatch Across Industrial &amp; Civil Zones
                </h2>
                <p className="text-sm text-[#EDF2F4]/80 leading-relaxed">
                  {COMPANY_INFO.addressPlaceholder}
                </p>
                <p className="text-sm text-[#EDF2F4]/72 leading-relaxed">
                  Coverage: {COMPANY_INFO.serviceArea}. Embed your verified business map
                  coordinates here when publishing live yard details.
                </p>
              </div>
              <div className="pt-4 border-t border-white/12 text-xs font-mono text-[#EDF2F4]/60">
                COORDINATES: [INSERT VERIFIED YARD LAT / LONG]
              </div>
            </div>

            {/* Clean Architectural Service Coverage Corridor Schematic */}
            <div className="lg:col-span-7 relative min-h-[280px] blueprint-grid-dark p-6 flex items-center justify-center">
              <svg
                viewBox="0 0 640 320"
                className="w-full h-full max-h-[300px]"
                role="img"
                aria-label="Schematic map showing central operations yard connected to construction, industrial park, warehouse, and infrastructure corridors"
              >
                {/* Radial coverage rings */}
                <circle cx="320" cy="160" r="135" fill="none" stroke="rgba(237,242,244,0.16)" strokeDasharray="5 5" />
                <circle cx="320" cy="160" r="82" fill="none" stroke="rgba(216,4,40,0.45)" strokeDasharray="4 4" />
                {/* Corridor routes */}
                <line x1="90" y1="75" x2="320" y2="160" stroke="rgba(237,242,244,0.35)" strokeWidth="1.5" />
                <line x1="540" y1="84" x2="320" y2="160" stroke="rgba(237,242,244,0.35)" strokeWidth="1.5" />
                <line x1="120" y1="255" x2="320" y2="160" stroke="rgba(237,242,244,0.35)" strokeWidth="1.5" />
                <line x1="530" y1="245" x2="320" y2="160" stroke="rgba(237,242,244,0.35)" strokeWidth="1.5" />
                {/* Central Operations Hub */}
                <rect x="304" y="144" width="32" height="32" fill="#D80428" />
                <circle cx="320" cy="160" r="5" fill="#FFFFFF" />
                <text x="320" y="198" textAnchor="middle" fill="#F8F8FA" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  OPERATIONS YARD
                </text>
                {/* Sector Nodes */}
                {[
                  { x: 90, y: 75, label: 'COMMERCIAL SITES' },
                  { x: 540, y: 84, label: 'INDUSTRIAL PARKS' },
                  { x: 120, y: 255, label: 'CIVIL CORRIDORS' },
                  { x: 530, y: 245, label: 'LOGISTICS HUBS' },
                ].map((node) => (
                  <g key={node.label}>
                    <rect x={node.x - 6} y={node.y - 6} width="12" height="12" fill="#252625" stroke="#EDF2F4" strokeWidth="1.5" />
                    <text
                      x={node.x}
                      y={node.y - 14}
                      textAnchor="middle"
                      fill="#EDF2F4"
                      opacity="0.75"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </section>

      <EnquirySection
        id="contact-enquiry"
        presetService={quotePreset.service}
        presetEquipment={quotePreset.equipment}
      />
    </div>
  );
}

/* ============================================================================
   ADDITIONAL PAGES – FAQ, RESOURCES / BLOG, ARTICLE, PRIVACY, TERMS, 404
============================================================================ */
export function FaqPage({ onRequestQuote }: PageCommonProps) {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);
  const [selectedCat, setSelectedCat] = useState('All');
  const categories = ['All', ...Array.from(new Set(FAQS.map((f) => f.category)))];
  const visible =
    selectedCat === 'All' ? FAQS : FAQS.filter((f) => f.category === selectedCat);

  return (
    <div>
      <PageHero
        kicker="Frequently Asked Questions"
        title="Crane Rental & Lifting Coordination Answers"
        subtitle="Key operational answers covering crane selection, quote preparation, construction materials, industrial machinery, and site planning."
        actionLabel="Still Have a Question? Contact Us"
        onAction={() => onRequestQuote()}
      />

      <section className="bg-[#F8F8FA] py-16 lg:py-24">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 text-xs font-semibold cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-[#D80428] text-white'
                    : 'bg-[#EDF2F4] text-[#3F403F] hover:bg-[#3F403F] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="divide-y divide-[#3F403F]/14 border-y border-[#3F403F]/14">
            {visible.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div>
                      <span className="font-mono text-[11px] uppercase text-[#D80428] block mb-1">
                        {item.category}
                      </span>
                      <span className="font-display text-lg font-bold text-[#3F403F]">
                        {item.question}
                      </span>
                    </div>
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-[#D80428] shrink-0" />
                    ) : (
                      <Plus className="w-5 h-5 text-[#3F403F] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="pb-6 text-sm sm:text-base text-[#3F403F]/80 leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <EnquirySection id="faq-enquiry" compact />
    </div>
  );
}

export function ResourcesPage({ onNavigate, onRequestQuote }: PageCommonProps) {
  return (
    <div>
      <PageHero
        kicker="Resources & Planning Guides"
        title="Practical Engineering Guides for Smarter Lift Planning"
        subtitle="Actionable pre-lift checklists and operational considerations written for project managers, site engineers, and facility operators."
      />

      <section className="bg-[#F8F8FA] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {RESOURCE_ARTICLES.map((art) => (
            <article
              key={art.slug}
              className="group bg-white border border-[#3F403F]/12 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <ServiceTechnicalScene
                  variant={art.visual}
                  alt={art.title}
                  aspectClass="aspect-[4/3]"
                />
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#3F403F]/60">
                    <span className="text-[#D80428] font-semibold">{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.readTime}</span>
                  </div>
                  <h2 className="font-display text-xl font-extrabold text-[#3F403F] leading-snug">
                    {art.title}
                  </h2>
                  <p className="text-sm text-[#3F403F]/78 leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-[#3F403F]/10">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'article', slug: art.slug })}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D80428] hover:text-[#8A0000] cursor-pointer"
                >
                  <span>Read Technical Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <EnquirySection id="resources-enquiry" compact />
    </div>
  );
}

export function ArticleDetailPage({
  slug,
  onNavigate,
  onRequestQuote,
}: PageCommonProps & { slug: string }) {
  const article = RESOURCE_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return <NotFoundPage onNavigate={onNavigate} onRequestQuote={onRequestQuote} />;
  }

  return (
    <div>
      <section className="bg-[#252625] text-white py-14 lg:py-20">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 space-y-6">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'resources' })}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#EDF2F4]/70 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#D80428]" />
            <span>All Resources</span>
          </button>
          <div className="flex items-center gap-2 text-xs font-mono text-[#E0003F]">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#EDF2F4]/70">{article.readTime}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-[#EDF2F4]/82 leading-relaxed">
            {article.excerpt}
          </p>
        </div>
      </section>

      <article className="bg-[#F8F8FA] py-16">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 space-y-10">
          <ServiceTechnicalScene
            variant={article.visual}
            alt={article.title}
            aspectClass="aspect-[16/9]"
          />

          <div className="bg-[#EDF2F4] border border-[#3F403F]/12 p-6 sm:p-8 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#D80428]">
              Key Operational Takeaways
            </p>
            <ul className="space-y-2 text-sm text-[#3F403F]">
              {article.keyTakeaways.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#D80428] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-display text-2xl font-extrabold text-[#3F403F]">
                  {sec.heading}
                </h2>
                <p className="text-base text-[#3F403F]/82 leading-relaxed">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          <div className="pt-6 border-t border-[#3F403F]/14 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm font-semibold text-[#3F403F]">
              Need assistance reviewing an upcoming lift?
            </p>
            <button
              type="button"
              onClick={() => onRequestQuote()}
              className="px-6 py-3 bg-[#D80428] hover:bg-[#E0003F] text-white text-sm font-bold cursor-pointer"
            >
              Discuss Your Lifting Requirements
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';
  return (
    <div>
      <PageHero
        kicker="Legal Documentation"
        title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        subtitle={
          isPrivacy
            ? 'How project enquiry information submitted through this website is handled and protected.'
            : 'General terms governing website usage, project quote discussions, and crane rental enquiries.'
        }
      />
      <section className="bg-[#F8F8FA] py-16">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 space-y-8 text-sm sm:text-base text-[#3F403F]/82 leading-relaxed">
          {isPrivacy ? (
            <>
              <div className="space-y-2">
                <h2 className="font-display text-xl font-extrabold text-[#3F403F]">
                  1. Information Collected Through Project Enquiries
                </h2>
                <p>
                  When you submit a crane rental enquiry, we collect the contact and
                  project details you voluntarily provide—including name, company, phone
                  number, email address, project location, and lifting description—solely
                  to evaluate your requirements and respond to your enquiry.
                </p>
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-xl font-extrabold text-[#3F403F]">
                  2. Use &amp; Confidentiality of Project Information
                </h2>
                <p>
                  Submitted load sheets, site photographs, and schedules are used
                  exclusively for operational scoping and rental quotations. We do not
                  sell or rent client contact data to third parties.
                </p>
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-xl font-extrabold text-[#3F403F]">
                  3. Data Updates &amp; Contact
                </h2>
                <p>
                  To request correction or removal of enquiry records, contact{' '}
                  <span className="font-semibold text-[#3F403F]">
                    {COMPANY_INFO.email}
                  </span>
                  . Update this template with your jurisdiction-specific legal counsel
                  text before live launch.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <h2 className="font-display text-xl font-extrabold text-[#3F403F]">
                  1. Enquiries &amp; Non-Binding Estimates
                </h2>
                <p>
                  Submitting an online enquiry initiates a project discussion and does
                  not constitute a confirmed crane booking. All rental schedules,
                  equipment allocations, and pricing are confirmed in writing following
                  site, load, and availability review.
                </p>
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-xl font-extrabold text-[#3F403F]">
                  2. Site Readiness &amp; Accurate Load Information
                </h2>
                <p>
                  Clients are responsible for providing accurate load weights, access
                  clearances, and known ground or overhead conditions prior to crane
                  mobilisation. Formal hire contracts govern all on-site operations.
                </p>
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-xl font-extrabold text-[#3F403F]">
                  3. Equipment Availability
                </h2>
                <p>
                  Equipment categories displayed on this website illustrate operational
                  capabilities subject to fleet schedule availability and formal lift
                  planning. Replace this overview with your company&apos;s formal hire
                  conditions prior to commercial operation.
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export function NotFoundPage({ onNavigate, onRequestQuote }: PageCommonProps) {
  return (
    <section className="bg-[#252625] text-white py-28 blueprint-grid-dark">
      <div className="max-w-[780px] mx-auto px-4 sm:px-6 text-center space-y-6">
        <p className="font-mono text-sm uppercase tracking-[0.25em] text-[#D80428]">
          Error 404 · Page Outside Working Radius
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white">
          The Page You Requested Could Not Be Located
        </h1>
        <p className="text-base text-[#EDF2F4]/78 max-w-lg mx-auto">
          The link may have moved or the URL may be incomplete. Return to our homepage or
          go directly to our crane rental services.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="px-6 py-3 bg-[#D80428] hover:bg-[#E0003F] text-white text-sm font-bold cursor-pointer"
          >
            Return to Homepage
          </button>
          <button
            type="button"
            onClick={() => onRequestQuote()}
            className="px-6 py-3 border border-white/25 hover:border-white text-white text-sm font-semibold cursor-pointer"
          >
            Request a Crane Quote
          </button>
        </div>
      </div>
    </section>
  );
}
