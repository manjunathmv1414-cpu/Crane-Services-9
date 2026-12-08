import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, SERVICES, EQUIPMENT_CATEGORIES } from '../data/siteData';
import { SubtleCraneBackdrop } from './CraneArtwork';

interface EnquirySectionProps {
  id?: string;
  presetService?: string;
  presetEquipment?: string;
  compact?: boolean;
}

interface FormState {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  projectLocation: string;
  requiredService: string;
  equipmentRequirement: string;
  projectDescription: string;
  preferredDate: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  companyName: '',
  phone: '',
  email: '',
  projectLocation: '',
  requiredService: '',
  equipmentRequirement: '',
  projectDescription: '',
  preferredDate: '',
};

export function EnquirySection({
  id = 'quote-enquiry',
  presetService = '',
  presetEquipment = '',
  compact = false,
}: EnquirySectionProps) {
  const [form, setForm] = useState<FormState>({
    ...INITIAL_FORM,
    requiredService: presetService,
    equipmentRequirement: presetEquipment,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (presetService || presetEquipment) {
      setForm((prev) => ({
        ...prev,
        requiredService: presetService || prev.requiredService,
        equipmentRequirement: presetEquipment || prev.equipmentRequirement,
      }));
      setSubmittedRef(null);
    }
  }, [presetService, presetEquipment]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!form.projectLocation.trim()) {
      nextErrors.projectLocation = 'Please specify the site or city location.';
    }
    if (!form.requiredService) {
      nextErrors.requiredService = 'Please select the primary lifting service.';
    }
    if (!form.projectDescription.trim() || form.projectDescription.trim().length < 10) {
      nextErrors.projectDescription =
        'Please briefly describe the load, site access, or lifting scope.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refId = `ENQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  const inputClass = (field: keyof FormState) =>
    `w-full bg-[#F8F8FA] text-[#3F403F] placeholder-[#3F403F]/45 px-4 py-3 text-sm border transition-colors focus:outline-none focus:ring-2 focus:ring-[#D80428] ${
      errors[field] ? 'border-[#8A0000] bg-red-50/40' : 'border-[#3F403F]/18'
    }`;

  return (
    <section
      id={id}
      className={`relative bg-gradient-to-br from-[#D80428] via-[#B80321] to-[#8A0000] text-white overflow-hidden ${
        compact ? 'py-16' : 'py-20 lg:py-28'
      }`}
    >
      {/* Blueprint grid & technical crane boom illustration */}
      <div className="absolute inset-0 blueprint-grid-crimson pointer-events-none" />
      <SubtleCraneBackdrop
        tone="crimson"
        className="absolute right-0 top-0 w-[760px] h-full opacity-90"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative & Direct Desk Controls */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/80 mb-4">
                Project Enquiry Desk
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.1] text-white">
                Have a Lifting Requirement? Let&apos;s Discuss Your Project.
              </h2>
              <p className="mt-5 text-base sm:text-lg text-white/88 leading-relaxed">
                Tell us about your project, equipment requirements and lifting needs. Our
                team will help you discuss the next steps.
              </p>
            </div>

            {/* Direct Enquiry Channels */}
            <div className="space-y-4 pt-2 border-t border-white/20">
              <p className="font-mono text-xs uppercase tracking-wider text-white/75 pt-4">
                Immediate Operations Contact
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="group flex items-center justify-between p-4 bg-[#252625]/35 hover:bg-[#252625]/55 border border-white/20 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 bg-white text-[#D80428] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-white/75">Direct Telephone Enquiry</p>
                      <p className="font-display font-bold text-base text-white">
                        {COMPANY_INFO.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white/70 group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-4 bg-[#252625]/35 hover:bg-[#252625]/55 border border-white/20 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 bg-white/15 border border-white/30 text-white flex items-center justify-center shrink-0">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-white/75">Send Site Photos via WhatsApp</p>
                      <p className="font-display font-bold text-base text-white">
                        WhatsApp Operations Desk
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white/70 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Helpful Scoping Guidance */}
            <div className="p-5 bg-[#252625]/30 border border-white/15 space-y-2.5 text-sm text-white/85">
              <p className="font-semibold text-white">
                Helpful details for faster scope discussions:
              </p>
              <ul className="space-y-1.5 text-white/80 text-sm">
                <li>· Approximate weight and outer dimensions of the load</li>
                <li>· Horizontal distance from crane position to landing zone</li>
                <li>· Site access width, ground surface, and overhead clearances</li>
                <li>· Preferred mobilisation date or project schedule window</li>
              </ul>
            </div>
          </div>

          {/* Right Form Surface */}
          <div className="lg:col-span-7 bg-[#F8F8FA] text-[#3F403F] p-6 sm:p-8 lg:p-10 shadow-2xl">
            {submittedRef ? (
              <div className="py-10 text-center space-y-5">
                <div className="w-14 h-14 mx-auto bg-[#EDF2F4] text-[#D80428] flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#D80428]">
                    Enquiry Logged · Reference {submittedRef}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#3F403F]">
                    Thank You, {form.fullName}
                  </h3>
                  <p className="text-sm text-[#3F403F]/75 max-w-md mx-auto leading-relaxed">
                    Your lifting requirement for{' '}
                    <span className="font-semibold text-[#3F403F]">
                      {form.requiredService}
                    </span>{' '}
                    at{' '}
                    <span className="font-semibold text-[#3F403F]">
                      {form.projectLocation}
                    </span>{' '}
                    has been recorded for review by our coordination team.
                  </p>
                </div>

                <div className="max-w-md mx-auto text-left bg-[#EDF2F4] p-4 text-xs font-mono space-y-1.5 text-[#3F403F]/80">
                  <div>SERVICE: {form.requiredService}</div>
                  {form.equipmentRequirement && (
                    <div>EQUIPMENT: {form.equipmentRequirement}</div>
                  )}
                  {form.preferredDate && <div>TARGET DATE: {form.preferredDate}</div>}
                  <div>CONTACT: {form.phone} · {form.email}</div>
                </div>

                <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setSubmittedRef(null);
                    }}
                    className="px-5 py-2.5 bg-[#3F403F] hover:bg-[#252625] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="px-5 py-2.5 border border-[#3F403F]/25 hover:border-[#D80428] text-[#3F403F] text-sm font-semibold transition-colors"
                  >
                    Call Dispatch Desk
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#3F403F]/12 pb-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#3F403F]">
                      Project &amp; Crane Rental Enquiry
                    </h3>
                    <p className="text-xs text-[#3F403F]/65 mt-0.5">
                      Complete the project fields below so our operations desk can review your scope.
                    </p>
                  </div>
                  <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-wider text-[#D80428]">
                    Required *
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${id}-name`} className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id={`${id}-name`}
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="e.g. David Henderson"
                      className={inputClass('fullName')}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#8A0000] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={`${id}-company`} className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Company Name
                    </label>
                    <input
                      id={`${id}-company`}
                      name="companyName"
                      type="text"
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="Construction or Industrial Company"
                      className={inputClass('companyName')}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${id}-phone`} className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id={`${id}-phone`}
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+1 (000) 000-0000"
                      className={inputClass('phone')}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#8A0000] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={`${id}-email`} className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id={`${id}-email`}
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className={inputClass('email')}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#8A0000] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${id}-location`} className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Project Location *
                    </label>
                    <input
                      id={`${id}-location`}
                      name="projectLocation"
                      type="text"
                      value={form.projectLocation}
                      onChange={handleChange}
                      placeholder="Site address, industrial park, or city"
                      className={inputClass('projectLocation')}
                    />
                    {errors.projectLocation && (
                      <p className="mt-1 text-xs text-[#8A0000] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.projectLocation}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={`${id}-date`} className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      id={`${id}-date`}
                      name="preferredDate"
                      type="date"
                      value={form.preferredDate}
                      onChange={handleChange}
                      className={inputClass('preferredDate')}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${id}-service`} className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Required Service *
                    </label>
                    <select
                      id={`${id}-service`}
                      name="requiredService"
                      value={form.requiredService}
                      onChange={handleChange}
                      className={inputClass('requiredService')}
                    >
                      <option value="">Select lifting service</option>
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.number}. {svc.title}
                        </option>
                      ))}
                      <option value="General Crane Rental Discussion">
                        General Crane Rental Discussion
                      </option>
                    </select>
                    {errors.requiredService && (
                      <p className="mt-1 text-xs text-[#8A0000] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.requiredService}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={`${id}-equipment`} className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                      Equipment Requirement
                    </label>
                    <select
                      id={`${id}-equipment`}
                      name="equipmentRequirement"
                      value={form.equipmentRequirement}
                      onChange={handleChange}
                      className={inputClass('equipmentRequirement')}
                    >
                      <option value="">Unsure — Please advise after review</option>
                      {EQUIPMENT_CATEGORIES.map((eq) => (
                        <option key={eq.id} value={eq.name}>
                          {eq.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor={`${id}-desc`} className="block text-xs font-semibold text-[#3F403F] mb-1.5">
                    Project Description *
                  </label>
                  <textarea
                    id={`${id}-desc`}
                    name="projectDescription"
                    rows={4}
                    value={form.projectDescription}
                    onChange={handleChange}
                    placeholder="Share approximate load weight, dimensions, lift height/radius, site access notes, or scheduling constraints..."
                    className={inputClass('projectDescription')}
                  />
                  {errors.projectDescription && (
                    <p className="mt-1 text-xs text-[#8A0000] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.projectDescription}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3.5 bg-[#D80428] hover:bg-[#E0003F] active:bg-[#8A0000] text-white text-sm font-bold tracking-wide inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Request a Crane Rental Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-xs text-[#3F403F]/60">
                    All lifting recommendations are reviewed against site conditions and fleet availability.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
