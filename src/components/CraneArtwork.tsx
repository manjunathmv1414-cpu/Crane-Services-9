import React, { useState } from 'react';
import { GENERATED_CRANE_PHOTO, VisualVariant, PlanningStage } from '../data/siteData';

/**
 * Architectural crane boom truss silhouette backdrop (pure geometry, zero text watermarks)
 */
export function SubtleCraneBackdrop({
  tone = 'dark',
  className = '',
}: {
  tone?: 'dark' | 'light' | 'crimson';
  className?: string;
}) {
  const stroke =
    tone === 'crimson'
      ? 'rgba(255,255,255,0.13)'
      : tone === 'dark'
        ? 'rgba(248,248,250,0.08)'
        : 'rgba(63,64,63,0.08)';
  const accentStroke =
    tone === 'crimson'
      ? 'rgba(255,255,255,0.22)'
      : 'rgba(216,4,40,0.28)';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 720"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      preserveAspectRatio="xMaxYMid slice"
    >
      {/* Engineering elevation axis lines */}
      <line x1="80" y1="640" x2="1160" y2="640" stroke={stroke} strokeWidth="1" />
      <line x1="1080" y1="40" x2="1080" y2="660" stroke={stroke} strokeWidth="1" strokeDasharray="4 6" />
      {/* Diagonal lattice crane boom silhouette */}
      <g stroke={stroke} strokeWidth="1.5">
        <line x1="470" y1="640" x2="1010" y2="75" />
        <line x1="535" y1="640" x2="1045" y2="110" />
        {/* Lattice cross-bracing */}
        <polyline points="470,640 535,585 520,570 585,515 570,500 635,445 620,430 685,375 670,360 735,305 720,290 785,235 770,220 835,165 820,150 885,95 940,120 1010,75" />
        <line x1="535" y1="640" x2="520" y2="570" />
        <line x1="585" y1="515" x2="570" y2="500" />
        <line x1="685" y1="375" x2="670" y2="360" />
        <line x1="785" y1="235" x2="770" y2="220" />
        {/* Guy ropes */}
        <line x1="1010" y1="75" x2="1010" y2="410" stroke={accentStroke} strokeWidth="1.5" />
        <line x1="1024" y1="88" x2="1024" y2="410" stroke={stroke} strokeWidth="1" />
        {/* Radius arc */}
        <path d="M 520 640 A 490 490 0 0 1 1010 150" stroke={accentStroke} strokeWidth="1" strokeDasharray="6 6" />
      </g>
      {/* Suspended hook block silhouette */}
      <g stroke={accentStroke} strokeWidth="1.75">
        <rect x="998" y="410" width="36" height="44" />
        <circle cx="1016" cy="428" r="7" />
        <path d="M1016 454 v14 c0 12 16 14 16 26 c0 10 -8 18 -18 18 c-9 0 -15 -6 -15 -14" />
      </g>
    </svg>
  );
}

/**
 * Animated subtle suspended crane lifting-hook technical gauge for Hero
 */
export function HeroLiftingHookGraphic({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none flex flex-col items-center ${className}`}
    >
      <svg viewBox="0 0 120 340" className="w-24 h-64 overflow-visible" fill="none">
        {/* Measurement vertical ruler */}
        <line x1="16" y1="0" x2="16" y2="310" stroke="rgba(248,248,250,0.22)" strokeWidth="1" />
        {[20, 60, 100, 140, 180, 220, 260, 300].map((y, idx) => (
          <g key={y}>
            <line
              x1="10"
              y1={y}
              x2={idx % 2 === 0 ? '24' : '18'}
              y2={y}
              stroke={idx === 4 ? '#D80428' : 'rgba(248,248,250,0.3)'}
              strokeWidth={idx === 4 ? '1.5' : '1'}
            />
          </g>
        ))}

        {/* Twin hoisting cables */}
        <line x1="68" y1="0" x2="68" y2="178" stroke="rgba(248,248,250,0.55)" strokeWidth="1.5" />
        <line x1="80" y1="0" x2="80" y2="178" stroke="rgba(248,248,250,0.35)" strokeWidth="1.5" />

        {/* Animated hook block assembly */}
        <g className="animate-hook-bob">
          {/* Sheave housing */}
          <rect
            x="54"
            y="174"
            width="40"
            height="48"
            fill="#252625"
            stroke="#D80428"
            strokeWidth="1.75"
          />
          {/* Diagonal industrial stripe on hook block */}
          <path d="M54 210 L94 186 M54 222 L94 198" stroke="#D80428" strokeWidth="2.5" opacity="0.8" />
          <circle cx="74" cy="196" r="8" fill="#3F403F" stroke="#F8F8FA" strokeWidth="1.5" />
          {/* Swivel & Heavy Forged Hook */}
          <rect x="69" y="222" width="10" height="10" fill="#F8F8FA" />
          <path
            d="M74 232 V246 C74 256 91 259 91 273 C91 285 82 293 70 293 C58 293 51 285 51 275 C51 269 55 266 59 266"
            stroke="#F8F8FA"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* Safety latch */}
          <line x1="60" y1="266" x2="74" y2="249" stroke="#D80428" strokeWidth="2" />
          {/* Measurement crosshair */}
          <line x1="24" y1="273" x2="45" y2="273" stroke="#D80428" strokeWidth="1" strokeDasharray="2 2" className="animate-measure-line" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Interactive Blueprint Illustration for Section 09: Safety & Operational Planning
 */
export function EngineeringBlueprintLift({
  stages,
  activeStageId,
  onSelectStage,
}: {
  stages: PlanningStage[];
  activeStageId: string;
  onSelectStage: (id: string) => void;
}) {
  return (
    <div className="relative w-full bg-[#252625] border border-white/10 overflow-hidden">
      {/* Subtle Blueprint Grid */}
      <div className="absolute inset-0 blueprint-grid-dark opacity-90" />

      {/* Technical Scale Header */}
      <div className="relative z-10 flex items-center justify-between px-5 py-3 border-b border-white/10 text-xs font-mono text-[#EDF2F4]/70">
        <span>LIFT ELEVATION SCHEMATIC · PLAN VIEW REFERENCE</span>
        <span className="tabular-nums">SCALE: DIAGRAMMATIC · NOT FOR FIELD CALCULATION</span>
      </div>

      <div className="relative z-10 aspect-[16/10] w-full p-4 sm:p-6">
        <svg
          viewBox="0 0 960 560"
          className="w-full h-full"
          role="img"
          aria-label="Engineering blueprint schematic illustrating a mobile crane hoisting a suspended structural load with six operational planning checkpoints"
        >
          {/* Ground datum line & soil hatching */}
          <line x1="30" y1="470" x2="930" y2="470" stroke="#EDF2F4" strokeWidth="2" opacity="0.65" />
          {Array.from({ length: 36 }).map((_, i) => (
            <line
              key={i}
              x1={40 + i * 25}
              y1="470"
              x2={26 + i * 25}
              y2="486"
              stroke="#EDF2F4"
              strokeWidth="1"
              opacity="0.22"
            />
          ))}

          {/* Working Radius Arc */}
          <path
            d="M 270 400 A 380 380 0 0 1 614 95"
            fill="none"
            stroke="#D80428"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            opacity="0.7"
          />

          {/* Vertical & Horizontal Dimension Lines */}
          <g stroke="#EDF2F4" strokeWidth="1" opacity="0.35">
            {/* Radius dimension */}
            <line x1="270" y1="510" x2="614" y2="510" />
            <line x1="270" y1="496" x2="270" y2="522" />
            <line x1="614" y1="496" x2="614" y2="522" />
            {/* Height dimension */}
            <line x1="870" y1="95" x2="870" y2="470" />
            <line x1="856" y1="95" x2="884" y2="95" />
            <line x1="856" y1="470" x2="884" y2="470" />
            {/* Ground pad dimension */}
            <line x1="120" y1="485" x2="365" y2="485" stroke="#D80428" opacity="0.65" />
          </g>

          <text x="442" y="530" textAnchor="middle" fill="#EDF2F4" opacity="0.7" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            WORKING LIFT RADIUS (SITE VERIFIED)
          </text>
          <text
            x="894"
            y="282"
            textAnchor="middle"
            fill="#EDF2F4"
            opacity="0.7"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
            transform="rotate(-90 894 282)"
          >
            HOOK HEIGHT &amp; CLEARANCE
          </text>

          {/* Outrigger Load Distribution Mats */}
          <rect x="112" y="458" width="52" height="12" fill="#D80428" opacity="0.85" />
          <rect x="330" y="458" width="52" height="12" fill="#D80428" opacity="0.85" />

          {/* Mobile Crane Carrier Chassis */}
          <g stroke="#EDF2F4" strokeWidth="1.75" fill="#2F302F">
            {/* Outrigger jacks */}
            <rect x="129" y="420" width="18" height="38" />
            <rect x="347" y="420" width="18" height="38" />
            {/* Main chassis frame */}
            <rect x="118" y="392" width="260" height="30" />
            {/* Driver cab front right */}
            <path d="M 352 392 L 385 392 L 402 414 L 402 422 L 352 422 Z" />
            {/* 4 multi-axle wheels */}
            {[164, 212, 276, 324].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="436" r="20" fill="#252625" stroke="#EDF2F4" strokeWidth="2" />
                <circle cx={cx} cy="436" r="8" fill="#3F403F" stroke="#D80428" strokeWidth="1.5" />
              </g>
            ))}
          </g>

          {/* Upper Slew Turret, Counterweight & Operator Cabin */}
          <g stroke="#EDF2F4" strokeWidth="1.75" fill="#3A3B3A">
            {/* Slew ring */}
            <rect x="234" y="378" width="66" height="14" />
            {/* Counterweight stack */}
            <rect x="132" y="324" width="64" height="52" />
            <line x1="132" y1="340" x2="196" y2="340" stroke="#D80428" strokeWidth="2" />
            <line x1="132" y1="358" x2="196" y2="358" stroke="#EDF2F4" strokeWidth="1" opacity="0.5" />
            {/* Turret engine housing */}
            <rect x="196" y="336" width="104" height="42" />
            {/* Crane operator cabin */}
            <path d="M 294 328 L 336 328 L 348 358 L 348 378 L 294 378 Z" fill="#252625" />
            <path d="M 304 336 L 330 336 L 338 356 L 304 356 Z" stroke="#D80428" strokeWidth="1.25" fill="rgba(216,4,40,0.12)" />
          </g>

          {/* Telescopic Boom Sections */}
          <g>
            {/* Main Boom */}
            <polygon
              points="232,340 258,358 518,176 498,154"
              fill="#3A3B3A"
              stroke="#EDF2F4"
              strokeWidth="2"
            />
            {/* Telescopic Stage 2 */}
            <polygon
              points="498,156 516,174 624,98 612,82"
              fill="#D80428"
              fillOpacity="0.88"
              stroke="#EDF2F4"
              strokeWidth="1.75"
            />
            {/* Boom Lift Hydraulic Cylinder */}
            <line x1="292" y1="364" x2="386" y2="246" stroke="#EDF2F4" strokeWidth="6" strokeLinecap="round" />
            <line x1="292" y1="364" x2="386" y2="246" stroke="#252625" strokeWidth="2.5" strokeLinecap="round" />
            {/* Boom Head Sheave */}
            <circle cx="614" cy="95" r="14" fill="#252625" stroke="#EDF2F4" strokeWidth="2" />
            <circle cx="614" cy="95" r="5" fill="#D80428" />
          </g>

          {/* Hoist Wire Ropes, Hook Block, Spreader Beam & Suspended Structural Load */}
          <g>
            {/* Reeving wire ropes */}
            <line x1="609" y1="108" x2="609" y2="210" stroke="#EDF2F4" strokeWidth="1.5" />
            <line x1="619" y1="108" x2="619" y2="210" stroke="#EDF2F4" strokeWidth="1.5" />

            {/* Hook Block */}
            <rect x="601" y="210" width="26" height="30" fill="#D80428" stroke="#EDF2F4" strokeWidth="1.5" />
            <path d="M 614 240 V 252 C 614 259 624 261 624 269 C 624 275 619 279 613 279 C 607 279 603 275 603 270" fill="none" stroke="#EDF2F4" strokeWidth="2.5" />

            {/* Top Rigging Slings */}
            <line x1="614" y1="274" x2="532" y2="306" stroke="#EDF2F4" strokeWidth="1.75" />
            <line x1="614" y1="274" x2="696" y2="306" stroke="#EDF2F4" strokeWidth="1.75" />

            {/* Spreader Beam */}
            <rect x="518" y="306" width="192" height="12" fill="#3F403F" stroke="#D80428" strokeWidth="1.75" />

            {/* Vertical Lower Slings */}
            <line x1="538" y1="318" x2="538" y2="352" stroke="#EDF2F4" strokeWidth="1.75" />
            <line x1="690" y1="318" x2="690" y2="352" stroke="#EDF2F4" strokeWidth="1.75" />

            {/* Structural Steel / Industrial Load Assembly */}
            <rect x="498" y="352" width="232" height="44" fill="#323332" stroke="#EDF2F4" strokeWidth="2" />
            <line x1="498" y1="364" x2="730" y2="364" stroke="#EDF2F4" strokeWidth="1" opacity="0.5" />
            <line x1="498" y1="384" x2="730" y2="384" stroke="#EDF2F4" strokeWidth="1" opacity="0.5" />
            {/* Centre of gravity symbol */}
            <circle cx="614" cy="374" r="7" fill="none" stroke="#D80428" strokeWidth="1.5" />
            <path d="M 614 367 A 7 7 0 0 1 621 374 L 614 374 Z" fill="#D80428" />
            <path d="M 614 381 A 7 7 0 0 1 607 374 L 614 374 Z" fill="#D80428" />

            {/* Landing Foundation Plinths Below */}
            <rect x="506" y="446" width="46" height="24" fill="none" stroke="#EDF2F4" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.65" />
            <rect x="676" y="446" width="46" height="24" fill="none" stroke="#EDF2F4" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.65" />
            {/* Descent path guide */}
            <line x1="529" y1="398" x2="529" y2="442" stroke="#D80428" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="699" y1="398" x2="699" y2="442" stroke="#D80428" strokeWidth="1" strokeDasharray="3 3" />
          </g>
        </svg>

        {/* Interactive Engineering Checkpoints overlaid cleanly */}
        {stages.map((stage) => {
          const isActive = stage.id === activeStageId;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => onSelectStage(stage.id)}
              style={{
                left: `${stage.blueprintCoords.x}%`,
                top: `${stage.blueprintCoords.y}%`,
              }}
              aria-label={`Inspect planning stage: ${stage.title}`}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 font-mono text-[11px] font-semibold transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer ${
                isActive
                  ? 'bg-[#D80428] text-white scale-110 ring-4 ring-[#D80428]/35'
                  : 'bg-[#252625]/95 text-[#F8F8FA] border border-white/40 hover:border-[#D80428] hover:bg-[#3F403F]'
              }`}
            >
              {stage.code.replace('PL-', '')}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Rich, resilient editorial visual showcase component combining our verified generated
 * crane photography (with deliberate focal composition) and bespoke engineering technical drawings.
 * Guaranteed zero broken images across every page and card.
 */
export function ServiceTechnicalScene({
  variant,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: {
  variant: VisualVariant;
  alt: string;
  className?: string;
  aspectClass?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  // Use our high-resolution generated twin-crane photograph for photographic hero & marquee infrastructure/construction slots
  const photoVariants: Record<
    string,
    { objectPos: string; overlay: string; tag: string }
  > = {
    'hero-bridge': {
      objectPos: 'object-[70%_42%]',
      overlay: 'from-[#252625]/92 via-[#252625]/62 to-[#8A0000]/20',
      tag: 'HEAVY LIFT OPERATIONS',
    },
    'infrastructure-girder': {
      objectPos: 'object-center',
      overlay: 'from-[#252625]/70 via-transparent to-transparent',
      tag: 'INFRASTRUCTURE LIFTING',
    },
    'construction-materials': {
      objectPos: 'object-[22%_40%]',
      overlay: 'from-[#252625]/72 via-[#252625]/15 to-transparent',
      tag: 'SITE LIFTING SUPPORT',
    },
    'equip-allterrain': {
      objectPos: 'object-[82%_55%]',
      overlay: 'from-[#252625]/75 via-transparent to-transparent',
      tag: 'ALL-TERRAIN PLATFORM',
    },
  };

  if (variant in photoVariants && !imgFailed) {
    const cfg = photoVariants[variant];
    return (
      <div className={`relative overflow-hidden bg-[#252625] ${aspectClass} ${className}`}>
        <img
          src={GENERATED_CRANE_PHOTO}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover ${cfg.objectPos} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
        />
        <div className={`absolute inset-0 bg-gradient-to-tr ${cfg.overlay}`} />
        {/* Subtle technical corner alignment ticks */}
        <div aria-hidden="true" className="absolute top-3 left-3 w-4 h-4 border-t border-l border-white/40" />
        <div aria-hidden="true" className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-white/40" />
      </div>
    );
  }

  // Bespoke high-contrast industrial editorial architectural CAD elevations for every specialized equipment & service category
  const isLightTheme = variant === 'equip-accessories' || variant === 'factory-warehouse';

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden ${
        isLightTheme
          ? 'bg-[#EDF2F4] text-[#3F403F]'
          : 'bg-[#2C2D2C] text-[#F8F8FA]'
      } ${aspectClass} ${className}`}
    >
      <div
        className={`absolute inset-0 ${
          isLightTheme ? 'blueprint-grid-light' : 'blueprint-grid-dark'
        }`}
      />
      {/* Corner alignment ticks */}
      <div
        aria-hidden="true"
        className={`absolute top-3 left-3 w-3.5 h-3.5 border-t border-l ${
          isLightTheme ? 'border-[#3F403F]/30' : 'border-white/30'
        }`}
      />
      <div
        aria-hidden="true"
        className={`absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r ${
          isLightTheme ? 'border-[#D80428]/70' : 'border-[#D80428]'
        }`}
      />

      <svg
        viewBox="0 0 640 440"
        className="relative z-10 w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        fill="none"
      >
        {/* Datum Ground Line */}
        <line
          x1="36"
          y1="376"
          x2="604"
          y2="376"
          stroke={isLightTheme ? '#3F403F' : '#EDF2F4'}
          strokeWidth="1.5"
          opacity="0.45"
        />

        {(variant === 'structural-steel' || variant === 'equip-mobile') && (
          <g>
            {/* Architectural Steel Building Frame */}
            <g stroke={isLightTheme ? '#3F403F' : '#EDF2F4'} strokeWidth="1.5" opacity="0.35">
              <line x1="365" y1="376" x2="365" y2="128" strokeWidth="3" />
              <line x1="555" y1="376" x2="555" y2="128" strokeWidth="3" />
              <line x1="365" y1="296" x2="555" y2="296" strokeWidth="2" />
              <line x1="365" y1="216" x2="555" y2="216" strokeWidth="2" />
              <line x1="365" y1="296" x2="555" y2="216" strokeDasharray="4 4" />
            </g>
            {/* Mobile Crane Left */}
            <rect x="76" y="330" width="166" height="22" fill="#3F403F" stroke="#F8F8FA" strokeWidth="1.5" />
            <rect x="64" y="352" width="28" height="24" fill="#D80428" />
            <rect x="220" y="352" width="28" height="24" fill="#D80428" />
            {[112, 148, 198].map((cx) => (
              <circle key={cx} cx={cx} cy="360" r="14" fill="#252625" stroke="#F8F8FA" strokeWidth="1.75" />
            ))}
            <rect x="114" y="294" width="76" height="36" fill="#252625" stroke="#F8F8FA" strokeWidth="1.5" />
            <rect x="84" y="286" width="32" height="44" fill="#D80428" />
            {/* Extended Boom */}
            <polygon points="154,308 172,320 468,86 456,72" fill="#D80428" stroke="#F8F8FA" strokeWidth="1.5" />
            <line x1="462" y1="86" x2="462" y2="152" stroke="#F8F8FA" strokeWidth="1.5" />
            <rect x="454" y="152" width="16" height="18" fill="#D80428" stroke="#F8F8FA" strokeWidth="1.2" />
            {/* Suspended Structural I-Beam Girder */}
            <line x1="462" y1="170" x2="394" y2="206" stroke="#F8F8FA" strokeWidth="1.5" />
            <line x1="462" y1="170" x2="530" y2="206" stroke="#F8F8FA" strokeWidth="1.5" />
            <rect x="372" y="206" width="180" height="18" fill="#F8F8FA" />
            <line x1="372" y1="215" x2="552" y2="215" stroke="#D80428" strokeWidth="3" />
          </g>
        )}

        {(variant === 'industrial-machinery' ||
          variant === 'machinery-positioning' ||
          variant === 'equip-industrial') && (
          <g>
            {/* Factory Bay Truss Roof */}
            <g stroke="#EDF2F4" strokeWidth="1.25" opacity="0.28">
              <line x1="60" y1="78" x2="580" y2="78" />
              <line x1="60" y1="108" x2="580" y2="108" />
              <polyline points="60,108 112,78 164,108 216,78 268,108 320,78 372,108 424,78 476,108 528,78 580,108" />
              <line x1="60" y1="78" x2="60" y2="376" strokeWidth="2.5" />
              <line x1="580" y1="78" x2="580" y2="376" strokeWidth="2.5" />
            </g>
            {/* Hoisting Trolley & Dual Slings */}
            <rect x="276" y="108" width="88" height="22" fill="#D80428" stroke="#F8F8FA" strokeWidth="1.5" />
            <line x1="312" y1="130" x2="312" y2="184" stroke="#F8F8FA" strokeWidth="1.5" />
            <line x1="328" y1="130" x2="328" y2="184" stroke="#F8F8FA" strokeWidth="1.5" />
            <rect x="304" y="184" width="32" height="26" fill="#252625" stroke="#D80428" strokeWidth="1.75" />
            {/* Spreader Frame */}
            <line x1="320" y1="210" x2="216" y2="238" stroke="#F8F8FA" strokeWidth="1.5" />
            <line x1="320" y1="210" x2="424" y2="238" stroke="#F8F8FA" strokeWidth="1.5" />
            <rect x="200" y="238" width="240" height="12" fill="#D80428" />
            <line x1="224" y1="250" x2="224" y2="274" stroke="#F8F8FA" strokeWidth="1.5" />
            <line x1="416" y1="250" x2="416" y2="274" stroke="#F8F8FA" strokeWidth="1.5" />
            {/* Heavy Industrial Press / Turbine Assembly */}
            <rect x="196" y="274" width="248" height="72" fill="#3F403F" stroke="#F8F8FA" strokeWidth="2" />
            <rect x="220" y="290" width="82" height="40" fill="#252625" stroke="#EDF2F4" strokeWidth="1.2" opacity="0.8" />
            <circle cx="378" cy="310" r="22" fill="#252625" stroke="#D80428" strokeWidth="2" />
            <circle cx="378" cy="310" r="8" fill="#EDF2F4" />
            {/* Alignment Plinth & Anchor Targets */}
            <rect x="190" y="362" width="260" height="14" fill="#EDF2F4" fillOpacity="0.16" stroke="#EDF2F4" strokeWidth="1.2" />
            <line x1="220" y1="346" x2="220" y2="362" stroke="#D80428" strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1="420" y1="346" x2="420" y2="362" stroke="#D80428" strokeWidth="1.5" strokeDasharray="3 2" />
          </g>
        )}

        {(variant === 'loading-unloading' ||
          variant === 'heavy-relocation' ||
          variant === 'equip-truck' ||
          variant === 'equip-hydraulic') && (
          <g>
            {/* Flatbed Transport Trailer Right */}
            <g stroke="#EDF2F4" strokeWidth="1.5">
              <rect x="348" y="328" width="212" height="16" fill="#3F403F" />
              <path d="M 522 328 L 522 292 L 560 292 L 576 314 L 576 344 L 522 344 Z" fill="#252625" />
              {[382, 414, 544].map((cx) => (
                <circle key={cx} cx={cx} cy="360" r="14" fill="#252625" stroke="#EDF2F4" strokeWidth="1.75" />
              ))}
            </g>
            {/* Hydraulic Truck Crane Left */}
            <g>
              <rect x="64" y="322" width="186" height="24" fill="#3F403F" stroke="#F8F8FA" strokeWidth="1.5" />
              <path d="M 218 322 L 218 286 L 250 286 L 266 310 L 266 346 L 218 346 Z" fill="#252625" stroke="#F8F8FA" strokeWidth="1.5" />
              {[96, 134, 184, 240].map((cx) => (
                <circle key={cx} cx={cx} cy="360" r="14" fill="#252625" stroke="#F8F8FA" strokeWidth="1.75" />
              ))}
              {/* Hydraulic Outriggers */}
              <rect x="74" y="346" width="14" height="30" fill="#D80428" />
              <rect x="196" y="346" width="14" height="30" fill="#D80428" />
              {/* Slew Turret & Telescopic Boom */}
              <rect x="108" y="286" width="76" height="36" fill="#252625" stroke="#F8F8FA" strokeWidth="1.5" />
              <polygon points="148,298 164,312 436,120 422,104" fill="#D80428" stroke="#F8F8FA" strokeWidth="1.5" />
              {/* Hoist & Suspended Industrial Container/Equipment */}
              <line x1="429" y1="118" x2="429" y2="196" stroke="#F8F8FA" strokeWidth="1.5" />
              <rect x="421" y="196" width="16" height="18" fill="#D80428" stroke="#F8F8FA" strokeWidth="1.2" />
              <line x1="429" y1="214" x2="370" y2="246" stroke="#F8F8FA" strokeWidth="1.5" />
              <line x1="429" y1="214" x2="488" y2="246" stroke="#F8F8FA" strokeWidth="1.5" />
              <rect x="364" y="246" width="130" height="58" fill="#252625" stroke="#F8F8FA" strokeWidth="2" />
              <line x1="364" y1="275" x2="494" y2="275" stroke="#D80428" strokeWidth="2" />
              {/* Transfer arc */}
              <path d="M 429 314 Q 360 326 300 356" stroke="#D80428" strokeWidth="1.5" strokeDasharray="5 4" />
            </g>
          </g>
        )}

        {(variant === 'factory-warehouse' || variant === 'equip-accessories') && (
          <g>
            {/* Warehouse Structural Columns & Rigging Schematic */}
            <rect x="74" y="96" width="492" height="280" stroke="#3F403F" strokeWidth="1.5" opacity="0.22" />
            {/* Spreader Beam & Multi-Point Rigging Elevation */}
            <line x1="320" y1="68" x2="320" y2="138" stroke="#3F403F" strokeWidth="2" />
            <rect x="304" y="138" width="32" height="36" fill="#3F403F" />
            <circle cx="320" cy="156" r="7" fill="#D80428" />
            {/* Heavy Shackles & Sling Geometry */}
            <line x1="320" y1="174" x2="178" y2="232" stroke="#D80428" strokeWidth="2.5" />
            <line x1="320" y1="174" x2="462" y2="232" stroke="#D80428" strokeWidth="2.5" />
            {/* Engineered Spreader Beam */}
            <rect x="148" y="232" width="344" height="22" fill="#3F403F" />
            <line x1="148" y1="243" x2="492" y2="243" stroke="#D80428" strokeWidth="3" />
            {/* Drop Slings & Warehouse Crate / Coil Load */}
            <line x1="196" y1="254" x2="196" y2="294" stroke="#3F403F" strokeWidth="2" />
            <line x1="444" y1="254" x2="444" y2="294" stroke="#3F403F" strokeWidth="2" />
            <rect x="174" y="294" width="292" height="62" fill="#FFFFFF" stroke="#3F403F" strokeWidth="2" />
            <line x1="256" y1="294" x2="256" y2="356" stroke="#3F403F" strokeWidth="1.2" opacity="0.35" />
            <line x1="384" y1="294" x2="384" y2="356" stroke="#3F403F" strokeWidth="1.2" opacity="0.35" />
            {/* Sling Angle Indicator */}
            <path d="M 278 192 A 48 48 0 0 0 362 192" stroke="#3F403F" strokeWidth="1.2" strokeDasharray="3 3" />
          </g>
        )}
      </svg>
    </div>
  );
}
