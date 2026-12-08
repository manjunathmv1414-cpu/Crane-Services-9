import projectInfrastructureBridgeImg from '../assets/images/project_infrastructure_bridge_1795268092568.jpg';

export type VisualVariant =
  | 'hero-bridge'
  | 'construction-materials'
  | 'industrial-machinery'
  | 'loading-unloading'
  | 'structural-steel'
  | 'heavy-relocation'
  | 'infrastructure-girder'
  | 'factory-warehouse'
  | 'machinery-positioning'
  | 'equip-mobile'
  | 'equip-hydraulic'
  | 'equip-truck'
  | 'equip-allterrain'
  | 'equip-industrial'
  | 'equip-accessories';

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  heroSummary: string;
  visual: VisualVariant;
  featuredLayout: 'hero-wide' | 'tall-split' | 'editorial-row' | 'dark-accent';
  applications: string[];
  projectRequirements: string[];
  operationalConsiderations: string[];
  relatedSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export interface ProcessStep {
  step: string;
  title: string;
  shortDesc: string;
  detail: string;
  deliverable: string;
}

export interface EquipmentCategory {
  id: string;
  code: string;
  name: string;
  categoryLabel: string;
  visual: VisualVariant;
  summary: string;
  capacityPlaceholder: string;
  boomPlaceholder: string;
  availabilityNote: string;
  specifications: { label: string; value: string }[];
  applications: string[];
}

export interface IndustryItem {
  id: string;
  number: string;
  name: string;
  summary: string;
  liftingFocus: string;
  typicalOperations: string[];
  visual: VisualVariant;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category:
    | 'Construction'
    | 'Industrial'
    | 'Infrastructure'
    | 'Machinery Relocation'
    | 'Material Handling';
  locationPlaceholder: string;
  description: string;
  equipmentUsed: string;
  liftingApplication: string;
  scopeHighlights: string[];
  beforeAfterNote: string;
  visual: VisualVariant;
}

export interface PlanningStage {
  id: string;
  code: string;
  title: string;
  description: string;
  blueprintCoords: { x: number; y: number };
}

export interface TestimonialSlot {
  id: string;
  category: string;
  projectScope: string;
  quoteSlot: string;
  clientNamePlaceholder: string;
  organisationPlaceholder: string;
  authorisationStatus: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface ResourceArticle {
  slug: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  visual: VisualVariant;
  keyTakeaways: string[];
  sections: { heading: string; body: string }[];
}

export const GENERATED_CRANE_PHOTO = projectInfrastructureBridgeImg;

export const COMPANY_INFO = {
  name: 'Ironcrest Crane & Lifting',
  shortName: 'Ironcrest',
  tagline: 'Powerful Lifting. Precise Execution. Reliable Project Support.',
  phoneDisplay: '+1 (000) 555-0194',
  phoneHref: 'tel:+10005550194',
  whatsappHref:
    'https://wa.me/10005550194?text=Hello%2C%20I%20would%20like%20to%20discuss%20a%20crane%20rental%20and%20heavy%20lifting%20requirement.',
  email: 'enquiries@ironcrestlifting.example',
  addressPlaceholder: 'Industrial Dispatch Yard & Operations Office — [Insert Verified Business Address]',
  hours: 'Operations Desk: Monday – Saturday, 06:00 – 19:00 | Scheduled Project Lifts by Arrangement',
  serviceArea: 'Commercial Construction Sites, Industrial Estates & Regional Infrastructure Corridors',
};

export const CAPABILITY_HIGHLIGHTS = [
  {
    code: '01',
    title: 'Heavy Lifting Support',
    detail: 'Structured crane coordination for complex site lifts and high-mass project components.',
  },
  {
    code: '02',
    title: 'Industrial Machinery Handling',
    detail: 'Controlled hoisting, shifting, and placement for production lines and plant machinery.',
  },
  {
    code: '03',
    title: 'Construction Lifting Operations',
    detail: 'Dependable site crane support aligned with commercial and civil build schedules.',
  },
  {
    code: '04',
    title: 'Equipment Positioning',
    detail: 'Measured alignment and final-millimetre setting of heavy industrial assemblies.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'heavy-construction-materials',
    number: '01',
    slug: 'heavy-construction-material-lifting',
    title: 'Lifting Heavy Construction Materials',
    shortTitle: 'Heavy Construction Material Lifting',
    summary:
      'Support construction activities by lifting and positioning heavy building materials, structural supplies and project components.',
    heroSummary:
      'Coordinated crane rental support to move high-mass building materials, precast elements, and structural supplies safely across active construction sites.',
    visual: 'construction-materials',
    featuredLayout: 'hero-wide',
    applications: [
      'Precast concrete panels, slabs, and architectural wall elements',
      'Bundled reinforcement steel, formwork systems, and scaffolding packs',
      'Roofing trusses, glazing crates, and elevated floor deliveries',
      'Bulk site material transfers across multi-level commercial builds',
    ],
    projectRequirements: [
      'Approximate component weights, dimensions, and pick-to-set radii',
      'Site gate access width, overhead clearance, and crane staging position',
      'Ground surface composition and load-bearing readiness for outriggers',
      'Site delivery window and sequencing with site supervisors',
    ],
    operationalConsiderations: [
      'Evaluating swing path clearances around existing structures and work zones',
      'Matching boom configuration and rigging hardware to material geometry',
      'Coordinating material staging zones to avoid idle hook time on site',
      'Reviewing weather exposure and wind conditions ahead of elevated picks',
    ],
    relatedSlugs: [
      'structural-component-installation',
      'equipment-loading-and-unloading',
      'infrastructure-project-support',
    ],
    faqs: [
      {
        question: 'What details help determine the right crane for construction material lifts?',
        answer:
          'Knowing the heaviest single pick weight, the horizontal distance from the crane setup point to the placement zone, and the required lift height allows our team to review suitable crane configurations.',
      },
      {
        question: 'Can crane operations be scheduled around material delivery trucks?',
        answer:
          'Yes. We coordinate crane arrival and setup windows with your site logistics schedule so materials can be unloaded and lifted directly into working zones.',
      },
    ],
  },
  {
    id: 'industrial-machinery-moving',
    number: '02',
    slug: 'industrial-machinery-moving',
    title: 'Moving Industrial Machinery',
    shortTitle: 'Industrial Machinery Moving',
    summary:
      'Provide lifting and relocation support for industrial machinery and heavy equipment.',
    heroSummary:
      'Methodical lifting and handling support for moving industrial machinery, manufacturing units, and plant systems within or between operational facilities.',
    visual: 'industrial-machinery',
    featuredLayout: 'tall-split',
    applications: [
      'CNC machining centres, stamping presses, and injection moulding equipment',
      'Industrial compressors, generators, boilers, and HVAC chiller units',
      'Processing tanks, filtration vessels, and heavy workshop equipment',
      'Decommissioning lifts and extraction of retired plant machinery',
    ],
    projectRequirements: [
      'Equipment gross weight, centre of gravity details, and certified lifting points',
      'Doorway, roof hatch, or bay clearances along the removal or entry path',
      'Floor load ratings and internal travel route clearances inside the facility',
      'Utility disconnection confirmation prior to rigging and lifting',
    ],
    operationalConsiderations: [
      'Selecting spreader beams or balanced rigging arrangements to protect machine frames',
      'Planning crane setup outside loading bays or within high-bay industrial spaces',
      'Coordinating smoothly with plant maintenance engineers to minimise operational disruption',
      'Securing clear exclusion zones around active manufacturing walkways',
    ],
    relatedSlugs: [
      'machinery-installation-and-positioning',
      'heavy-equipment-relocation',
      'factory-and-warehouse-material-handling',
    ],
    faqs: [
      {
        question: 'Can you assist when machinery must be extracted through a roof or loading bay?',
        answer:
          'Yes. During scope discussions we assess access openings, lifting radius, and rigging geometry to plan controlled extraction or placement.',
      },
      {
        question: 'Do we need manufacturer lifting points before scheduling a machinery move?',
        answer:
          'Manufacturer manuals or certified lifting-point drawings are strongly recommended so rigging attachments protect sensitive machine housings and maintain balance.',
      },
    ],
  },
  {
    id: 'equipment-loading-unloading',
    number: '03',
    slug: 'equipment-loading-and-unloading',
    title: 'Loading and Unloading Equipment',
    shortTitle: 'Equipment Loading and Unloading',
    summary:
      'Assist with loading and unloading heavy equipment and materials at construction and industrial locations.',
    heroSummary:
      'Efficient crane support for lifting heavy freight, plant equipment, and oversized deliveries off low-loaders, flatbeds, and transport trailers.',
    visual: 'loading-unloading',
    featuredLayout: 'editorial-row',
    applications: [
      'Offloading heavy industrial deliveries from flatbeds and low-bed trailers',
      'Loading plant machinery and structural assemblies onto outbound transport',
      'Containerised equipment transfers at industrial yards and project sites',
      'Direct truck-to-foundation or truck-to-staging-pad offloading',
    ],
    projectRequirements: [
      'Transport vehicle type, deck height, and arrival time window',
      'Package dimensions, crated weights, and slinging access on the trailer',
      'Available yard turning space for both transport vehicles and crane setup',
      'Laydown area readiness and dunnage availability on site',
    ],
    operationalConsiderations: [
      'Positioning the crane to minimise slewing arcs between trailer and laydown zone',
      'Inspecting lifting lugs, packing frames, and sling protection before lifting',
      'Aligning crane mobilisation with haulage arrival to prevent transport delays',
      'Maintaining clear ground control and visual signals throughout the transfer',
    ],
    relatedSlugs: [
      'heavy-construction-material-lifting',
      'factory-and-warehouse-material-handling',
      'heavy-equipment-relocation',
    ],
    faqs: [
      {
        question: 'Can you handle short-duration crane hire for single heavy deliveries?',
        answer:
          'We discuss flexible rental arrangements suited to single-delivery offloading as well as multi-load yard schedules. Contact our team with your delivery details to confirm availability.',
      },
      {
        question: 'What if the transport vehicle arrives with an uncrated irregular load?',
        answer:
          'Sharing photos and weight specifications ahead of arrival allows our team to review appropriate rigging accessories and slinging approaches before mobilisation.',
      },
    ],
  },
  {
    id: 'structural-component-installation',
    number: '04',
    slug: 'structural-component-installation',
    title: 'Installing Structural Components',
    shortTitle: 'Structural Component Installation',
    summary:
      'Support the positioning and installation of structural components during construction and infrastructure projects.',
    heroSummary:
      'Steady, controlled crane operations supporting erection crews during the hoisting and alignment of structural steelwork, beams, columns, and modular frames.',
    visual: 'structural-steel',
    featuredLayout: 'tall-split',
    applications: [
      'Primary structural steel columns, I-beam girders, and portal frames',
      'Precast stair cores, lintels, bridge bearings, and roof deck modules',
      'Steel walkways, mezzanine frameworks, and industrial pipe racks',
      'Architectural canopies, facade assemblies, and rooftop plant frames',
    ],
    projectRequirements: [
      'Erection sequence drawings and individual member weight schedules',
      'Maximum lift height, hook reach, and hold-duration expectations during bolting',
      'Coordination protocol with steel erection crews and site lift supervisors',
      'Confirmed ground conditions along crane setup corridors',
    ],
    operationalConsiderations: [
      'Maintaining steady load control while installation teams complete connections',
      'Planning crane repositioning points as the structural frame progresses',
      'Accounting for boom clearance over partially erected bays and parapets',
      'Following site-specific communication protocols between operator and riggers',
    ],
    relatedSlugs: [
      'heavy-construction-material-lifting',
      'infrastructure-project-support',
      'machinery-installation-and-positioning',
    ],
    faqs: [
      {
        question: 'How does crane planning work for multi-day structural erection?',
        answer:
          'We review your erection sequence and site layout in advance so crane placement, reach coverage, and daily lifting sequences match your steelwork schedule.',
      },
      {
        question: 'Can cranes hold components in position while connection bolts are secured?',
        answer:
          'Yes, structural installation involves controlled load positioning while qualified installation personnel secure mechanical fixings under agreed site procedures.',
      },
    ],
  },
  {
    id: 'heavy-equipment-relocation',
    number: '05',
    slug: 'heavy-equipment-relocation',
    title: 'Relocating Heavy Equipment',
    shortTitle: 'Heavy Equipment Relocation',
    summary:
      'Assist businesses with moving large equipment between operational locations and project sites.',
    heroSummary:
      'Structured lifting support at both origin and destination sites when relocating major plant assets, industrial units, and heavy operational equipment.',
    visual: 'heavy-relocation',
    featuredLayout: 'editorial-row',
    applications: [
      'Factory-to-factory equipment transfers and facility expansions',
      'Relocating site generators, crushers, batching components, and tanks',
      'Reconfiguring heavy machinery bays across multi-building industrial parks',
      'Coordinated lift-out, transport loading, and destination offloading',
    ],
    projectRequirements: [
      'Site condition details for both the pickup location and receiving site',
      'Complete asset inventory with individual weights and outer dimensions',
      'Haulage schedule alignment between dismantling and reinstallation teams',
      'Access permissions, overhead line clearances, and surface protection needs',
    ],
    operationalConsiderations: [
      'Synchronising crane availability across both ends of the relocation timeline',
      'Reviewing differences in ground bearing and spatial clearance between sites',
      'Ensuring rigging accessories suit repeated lifting cycles without asset damage',
      'Establishing clear handoff checkpoints between crane, haulage, and millwright teams',
    ],
    relatedSlugs: [
      'industrial-machinery-moving',
      'equipment-loading-and-unloading',
      'machinery-installation-and-positioning',
    ],
    faqs: [
      {
        question: 'Can you coordinate lifting at both the origin and destination sites?',
        answer:
          'Yes. During project scoping we plan crane arrangements for both extraction/loading and unloading/placement so the relocation remains aligned.',
      },
      {
        question: 'How early should we initiate relocation discussions?',
        answer:
          'Engaging early during facility planning allows adequate time to assess site access, confirm equipment availability, and coordinate with transport partners.',
      },
    ],
  },
  {
    id: 'infrastructure-project-support',
    number: '06',
    slug: 'infrastructure-project-support',
    title: 'Supporting Infrastructure Projects',
    shortTitle: 'Infrastructure Project Support',
    summary:
      'Provide crane rental and lifting support for infrastructure development and construction operations.',
    heroSummary:
      'Dependable heavy lifting support for civil engineering corridors, utility installations, bridge components, and public infrastructure developments.',
    visual: 'infrastructure-girder',
    featuredLayout: 'dark-accent',
    applications: [
      'Bridge deck segments, precast culverts, and highway structural elements',
      'Water treatment vessels, pumping station equipment, and utility chambers',
      'Energy substation transformers, switchgear housings, and structural gantries',
      'Rail corridor, port facility, and civil drainage component installation',
    ],
    projectRequirements: [
      'Civil site access plans, temporary road alignments, and traffic management windows',
      'Load schedules, lift radius plans, and required crane positioning pads',
      'Site-specific safety induction and operational permit requirements',
      'Coordination windows for night shifts, lane closures, or phased civil works',
    ],
    operationalConsiderations: [
      'Evaluating compacted temporary ground pads and proximity to excavations or embankments',
      'Coordinating crane setup within restricted highway or utility corridor footprints',
      'Supporting phased lifting sequences alongside civil contractors and engineers',
      'Maintaining strict communication and site procedure adherence throughout operations',
    ],
    relatedSlugs: [
      'structural-component-installation',
      'heavy-construction-material-lifting',
      'heavy-equipment-relocation',
    ],
    faqs: [
      {
        question: 'Can crane rental support be arranged for scheduled civil work windows?',
        answer:
          'Yes. We discuss project schedules, phased access windows, and equipment requirements directly with civil project managers during pre-lift planning.',
      },
      {
        question: 'What ground information is needed near civil excavations?',
        answer:
          'Proximity to trenches, slopes, or underground utilities must be identified by site engineers so outrigger placement and ground support are assessed properly.',
      },
    ],
  },
  {
    id: 'factory-warehouse-handling',
    number: '07',
    slug: 'factory-and-warehouse-material-handling',
    title: 'Factory and Warehouse Material Handling',
    shortTitle: 'Factory & Warehouse Material Handling',
    summary:
      'Support material handling requirements in factories, industrial facilities and warehouses.',
    heroSummary:
      'Practical lifting solutions for moving heavy stock, oversized coils, storage systems, and plant materials inside and around industrial warehousing facilities.',
    visual: 'factory-warehouse',
    featuredLayout: 'editorial-row',
    applications: [
      'Handling heavy steel coils, fabricated assemblies, and bulk industrial crates',
      'Assisting with warehouse racking frames, dock levellers, and mezzanines',
      'Transferring oversized production materials between yard storage and factory bays',
      'Supporting maintenance shutdown lifts when overhead bridge cranes are unavailable',
    ],
    projectRequirements: [
      'Internal roof truss height, bay width, and floor slab bearing details',
      'Door opening dimensions and external loading apron turning space',
      'Load dimensions, handling points, and staging zones inside the warehouse',
      'Facility operating hours and pedestrian/forklift segregation rules',
    ],
    operationalConsiderations: [
      'Selecting compact or maneuverable lifting equipment suited to confined clearances',
      'Protecting finished industrial floors using appropriate setup pads and routing',
      'Scheduling lifts during low-traffic facility windows to maintain warehouse flow',
      'Maintaining clear visual sightlines around racking aisles and dock doors',
    ],
    relatedSlugs: [
      'equipment-loading-and-unloading',
      'industrial-machinery-moving',
      'machinery-installation-and-positioning',
    ],
    faqs: [
      {
        question: 'Can lifting support be arranged inside operational warehouses?',
        answer:
          'Where doorway access, overhead height, and floor bearing allow, suitable equipment can be discussed and planned to support indoor or loading-bay lifts.',
      },
      {
        question: 'Do you support scheduled plant shutdown lifting requirements?',
        answer:
          'Yes. Share your shutdown window and task list early so our team can coordinate equipment availability and lifting schedules.',
      },
    ],
  },
  {
    id: 'machinery-installation-positioning',
    number: '08',
    slug: 'machinery-installation-and-positioning',
    title: 'Machinery Installation and Positioning',
    shortTitle: 'Machinery Installation & Positioning',
    summary:
      'Assist with carefully positioning industrial machinery and equipment during installation activities.',
    heroSummary:
      'Precision hoisting and measured final placement to align industrial equipment accurately onto anchor bolts, concrete plinths, and structural foundations.',
    visual: 'machinery-positioning',
    featuredLayout: 'tall-split',
    applications: [
      'Setting heavy production machines onto pre-cast anchor bolts and leveling pads',
      'Positioning rooftop air-handling units, chillers, and industrial exhaust stacks',
      'Installing packaging lines, silos, mixers, and process equipment modules',
      'Aligning modular plant skids and heavy electrical enclosures onto plinths',
    ],
    projectRequirements: [
      'Foundation layout, anchor bolt orientation, and final alignment tolerances',
      'Exact machine weight, eccentric centre-of-gravity data, and lifting geometry',
      'Required lifting accessories such as spreader frames or adjustable rigging',
      'On-site presence of installation engineers or OEM commissioning personnel',
    ],
    operationalConsiderations: [
      'Using controlled, incremental hoisting movements during final bolt-hole alignment',
      'Balancing asymmetric loads to keep baseplates level during descent',
      'Coordinating direct communication between crane operator and positioning lead',
      'Verifying structural plinth readiness and clear clearance prior to hook release',
    ],
    relatedSlugs: [
      'industrial-machinery-moving',
      'structural-component-installation',
      'heavy-equipment-relocation',
    ],
    faqs: [
      {
        question: 'How are off-centre or irregular industrial machines kept level during installation?',
        answer:
          'Reviewing the equipment centre of gravity in advance enables appropriate slinging configurations and spreader arrangements so the unit descends evenly.',
      },
      {
        question: 'Will our installation engineers work directly alongside the lifting team?',
        answer:
          'Yes. Clear pre-lift coordination ensures the crane operator, rigger, and your installation engineers follow one agreed positioning sequence.',
      },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Share Your Requirements',
    shortDesc: 'Send load details, site location, and target schedule.',
    detail:
      'Provide initial project parameters including approximate load weight, lift dimensions, site address, and preferred dates through our enquiry form or operations desk.',
    deliverable: 'Initial Project Brief',
  },
  {
    step: '02',
    title: 'Discuss the Project Scope',
    shortDesc: 'Clarify access, ground conditions, and lift sequence.',
    detail:
      'Our coordination team reviews site access routes, overhead clearances, ground conditions, and operational constraints with your project manager or site supervisor.',
    deliverable: 'Site & Access Review',
  },
  {
    step: '03',
    title: 'Review Equipment Requirements',
    shortDesc: 'Match suitable crane category and lifting accessories.',
    detail:
      'Based on load parameters and reach requirements, we discuss appropriate crane categories, rigging configurations, and scheduling options aligned with fleet availability.',
    deliverable: 'Equipment Recommendation',
  },
  {
    step: '04',
    title: 'Coordinate Lifting Operations',
    shortDesc: 'Confirm site readiness, safety steps, and arrival timing.',
    detail:
      'We align mobilisation timing, crane setup location, ground protection needs, and site communication protocols so all personnel are ready ahead of arrival.',
    deliverable: 'Operational Plan Alignment',
  },
  {
    step: '05',
    title: 'Execute the Project',
    shortDesc: 'Controlled setup, disciplined lifting, and clean completion.',
    detail:
      'Equipment arrives as scheduled for safe outrigger deployment, controlled lifting and positioning, and orderly demobilisation upon completion of the lift.',
    deliverable: 'Completed Lifting Support',
  },
];

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    id: 'mobile-cranes',
    code: 'EQ-01',
    name: 'Mobile Cranes',
    categoryLabel: 'Versatile Site Lifting',
    visual: 'equip-mobile',
    summary:
      'Adaptable mobile lifting solutions suited to commercial construction sites, material hoisting, and short-to-medium duration project lifts where efficient setup is essential.',
    capacityPlaceholder: 'Capacity range — [Confirm against current fleet schedule]',
    boomPlaceholder: 'Boom length & reach — [Confirm per available unit]',
    availabilityNote: 'Fleet availability and exact unit specifications confirmed upon project enquiry.',
    specifications: [
      { label: 'Lifting Capacity', value: '[Insert Verified Fleet Capacity Range]' },
      { label: 'Main Boom Reach', value: '[Insert Verified Boom Specification]' },
      { label: 'Setup Footprint', value: 'Assessed during site access review' },
      { label: 'Rental Basis', value: 'Project-specific hire discussions' },
    ],
    applications: [
      'General construction material lifting',
      'Steel frame and precast component placement',
      'Heavy delivery loading and offloading',
    ],
  },
  {
    id: 'hydraulic-cranes',
    code: 'EQ-02',
    name: 'Hydraulic Cranes',
    categoryLabel: 'Smooth Telescopic Control',
    visual: 'equip-hydraulic',
    summary:
      'Hydraulic telescopic crane options designed for smooth, controlled load hoisting and responsive boom extension across varied construction and industrial work zones.',
    capacityPlaceholder: 'Capacity range — [Confirm against current fleet schedule]',
    boomPlaceholder: 'Telescopic configuration — [Confirm per available unit]',
    availabilityNote: 'Subject to current fleet scheduling and site suitability review.',
    specifications: [
      { label: 'Lifting Capacity', value: '[Insert Verified Fleet Capacity Range]' },
      { label: 'Boom System', value: 'Hydraulic telescopic boom' },
      { label: 'Control Profile', value: 'Precision hydraulic load handling' },
      { label: 'Site Deployment', value: 'Rapid mobilisation & staging' },
    ],
    applications: [
      'Industrial plant maintenance and component lifts',
      'Equipment positioning onto prepared foundations',
      'Commercial rooftop unit placement',
    ],
  },
  {
    id: 'truck-mounted-cranes',
    code: 'EQ-03',
    name: 'Truck-Mounted Cranes',
    categoryLabel: 'Road-Ready Mobilisation',
    visual: 'equip-truck',
    summary:
      'Road-travel capable crane configurations engineered for direct transit between job sites, efficient setup on paved surfaces, and responsive turnaround on scheduled lifts.',
    capacityPlaceholder: 'Capacity range — [Confirm against current fleet schedule]',
    boomPlaceholder: 'Working radius — [Confirm per available unit]',
    availabilityNote: 'Ideal for multi-site schedules and urban commercial access; confirm availability on enquiry.',
    specifications: [
      { label: 'Lifting Capacity', value: '[Insert Verified Fleet Capacity Range]' },
      { label: 'Mobility', value: 'Direct highway & urban road transit' },
      { label: 'Outrigger Setup', value: 'Confirmed against site ground pad' },
      { label: 'Typical Use', value: 'Single-day & multi-stop lifts' },
    ],
    applications: [
      'Urban commercial site deliveries and hoisting',
      'Loading and unloading heavy freight vehicles',
      'Utility and municipal installation support',
    ],
  },
  {
    id: 'all-terrain-cranes',
    code: 'EQ-04',
    name: 'All-Terrain Cranes',
    categoryLabel: 'High-Reach & Varied Ground',
    visual: 'equip-allterrain',
    summary:
      'Multi-axle lifting platforms combining road mobility with strong site manoeuvrability for complex infrastructure corridors, industrial facilities, and demanding reach profiles.',
    capacityPlaceholder: 'Capacity range — [Confirm against current fleet schedule]',
    boomPlaceholder: 'Extended boom / jib options — [Confirm per unit]',
    availabilityNote: 'Matched to project scope, lift radius, and site ground assessment.',
    specifications: [
      { label: 'Lifting Capacity', value: '[Insert Verified Fleet Capacity Range]' },
      { label: 'Drive & Steering', value: 'Multi-axle all-terrain manoeuvrability' },
      { label: 'Reach Profile', value: '[Insert Verified Max Radius / Height]' },
      { label: 'Planning Requirement', value: 'Pre-lift site & ground review' },
    ],
    applications: [
      'Infrastructure girder and structural placement',
      'Heavy industrial plant and substation lifts',
      'Long-radius commercial construction picks',
    ],
  },
  {
    id: 'industrial-lifting-equipment',
    code: 'EQ-05',
    name: 'Industrial Lifting Equipment',
    categoryLabel: 'Factory & Confined Bay Support',
    visual: 'equip-industrial',
    summary:
      'Focused lifting equipment options suited for factory environments, machinery bays, and warehouse material handling where clearance and controlled movement are critical.',
    capacityPlaceholder: 'Capacity range — [Confirm against current fleet schedule]',
    boomPlaceholder: 'Clearance profile — [Confirm against facility bay]',
    availabilityNote: 'Equipment selection follows review of doorway dimensions, overhead height, and floor ratings.',
    specifications: [
      { label: 'Lifting Capacity', value: '[Insert Verified Equipment Range]' },
      { label: 'Operating Environment', value: 'Factories, warehouses & plant bays' },
      { label: 'Maneuverability', value: 'Suited to restricted industrial spaces' },
      { label: 'Coordination', value: 'Aligned with facility operations' },
    ],
    applications: [
      'Machinery relocation within manufacturing plants',
      'Warehouse heavy crate and coil handling',
      'Equipment setting onto factory floor mounts',
    ],
  },
  {
    id: 'specialised-lifting-accessories',
    code: 'EQ-06',
    name: 'Specialised Lifting Accessories',
    categoryLabel: 'Rigging & Load Stability',
    visual: 'equip-accessories',
    summary:
      'Purpose-matched rigging hardware and load-handling accessories—discussed alongside crane rental to support balanced, secure lifting of irregular or sensitive assemblies.',
    capacityPlaceholder: 'Working load limits — [Matched to verified load brief]',
    boomPlaceholder: 'Accessory configurations — [Confirmed during lift review]',
    availabilityNote: 'Accessories are matched to specific load geometry and confirmed during project scoping.',
    specifications: [
      { label: 'Rigging Hardware', value: 'Slings, shackles & load-balancing gear' },
      { label: 'Spreader Systems', value: 'Assessed for wide or sensitive loads' },
      { label: 'Ground Protection', value: 'Outrigger mats & load distribution pads' },
      { label: 'Selection Basis', value: 'Matched to certified load parameters' },
    ],
    applications: [
      'Protecting finished machinery frames during hoisting',
      'Stabilising long structural steel beams and precast panels',
      'Distributing crane outrigger loads on prepared surfaces',
    ],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'construction-building',
    number: '01',
    name: 'Construction & Building',
    summary:
      'Supporting main contractors and structural teams with dependable material hoisting, steel erection, and multi-stage site lifting.',
    liftingFocus: 'Structural steel, precast panels, roof assemblies, and heavy site deliveries.',
    typicalOperations: [
      'Structural beam and column erection',
      'Precast concrete wall and slab placement',
      'Elevated material distribution across active sites',
    ],
    visual: 'construction-materials',
  },
  {
    id: 'infrastructure-development',
    number: '02',
    name: 'Infrastructure Development',
    summary:
      'Coordinated crane rental support for civil engineering contractors executing transport corridors, drainage, bridges, and utility installations.',
    liftingFocus: 'Precast culverts, bridge elements, utility chambers, and civil plant.',
    typicalOperations: [
      'Bridge and viaduct component positioning',
      'Substation and utility equipment lifts',
      'Phased highway corridor lifting windows',
    ],
    visual: 'infrastructure-girder',
  },
  {
    id: 'manufacturing-industries',
    number: '03',
    name: 'Manufacturing Industries',
    summary:
      'Precision hoisting support for production line expansions, press installations, and scheduled maintenance across manufacturing facilities.',
    liftingFocus: 'CNC machinery, fabrication presses, vessels, and production skids.',
    typicalOperations: [
      'New production line equipment offloading and setting',
      'Plant machinery extraction and bay reconfiguration',
      'Scheduled maintenance shutdown lifts',
    ],
    visual: 'industrial-machinery',
  },
  {
    id: 'factories-warehouses',
    number: '04',
    name: 'Factories & Warehouses',
    summary:
      'Practical material handling and heavy-item positioning designed around facility clearances, loading aprons, and active warehouse workflows.',
    liftingFocus: 'Heavy crates, coils, racking structures, and dock equipment.',
    typicalOperations: [
      'Heavy freight unloading at warehouse aprons',
      'Mezzanine steel and storage structure assembly',
      'Internal heavy equipment transfers',
    ],
    visual: 'factory-warehouse',
  },
  {
    id: 'industrial-engineering',
    number: '05',
    name: 'Industrial Engineering',
    summary:
      'Partnering with engineering contractors to execute technical lifts for mechanical systems, fabricated structures, and process assemblies.',
    liftingFocus: 'Fabricated steelworks, industrial ducting, tanks, and mechanical skids.',
    typicalOperations: [
      'Heavy fabricated vessel installation',
      'Pipe rack and industrial platform erection',
      'Precision multi-point load positioning',
    ],
    visual: 'structural-steel',
  },
  {
    id: 'commercial-developments',
    number: '06',
    name: 'Commercial Developments',
    summary:
      'Responsive crane scheduling for commercial builds, retail centres, office complexes, and urban rooftop plant installations.',
    liftingFocus: 'HVAC chillers, facade units, generators, and commercial structural frames.',
    typicalOperations: [
      'Rooftop mechanical plant lifting',
      'Architectural glazing and facade frame hoisting',
      'Coordinated urban-access lift schedules',
    ],
    visual: 'equip-truck',
  },
  {
    id: 'machinery-installation',
    number: '07',
    name: 'Machinery Installation',
    summary:
      'Dedicated crane positioning support alongside OEM engineers and millwrights to set heavy industrial assets cleanly onto foundations.',
    liftingFocus: 'Anchor-bolt alignment, plinth setting, and balanced machinery hoisting.',
    typicalOperations: [
      'Final alignment of heavy process machinery',
      'Balanced lifting of offset-centre-of-gravity units',
      'Coordinated commissioning day lifts',
    ],
    visual: 'machinery-positioning',
  },
  {
    id: 'logistics-material-handling',
    number: '08',
    name: 'Logistics & Material Handling',
    summary:
      'Streamlined heavy loading and unloading operations across freight yards, industrial depots, and project staging hubs.',
    liftingFocus: 'Low-loader transshipment, heavy crate handling, and yard staging.',
    typicalOperations: [
      'Trailer-to-trailer heavy cargo transshipment',
      'Oversized crate offloading and staging',
      'Scheduled depot equipment mobilisation',
    ],
    visual: 'loading-unloading',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-viaduct-girder',
    code: 'PRJ-01',
    title: 'Infrastructure Corridor Structural Girder Placement',
    category: 'Infrastructure',
    locationPlaceholder: '[Verified Project Location — Editable]',
    description:
      'Coordinated crane lifting support for hoisting and positioning heavy precast civil structural elements across prepared concrete piers within an active corridor.',
    equipmentUsed: 'All-Terrain Crane Configuration [Update with Verified Unit]',
    liftingApplication: 'Infrastructure Structural Positioning',
    scopeHighlights: [
      'Pre-lift ground pad verification and outrigger mat placement',
      'Synchronised hoisting sequence aligned with civil engineering crew',
      'Controlled descent onto prepared structural bearing seats',
    ],
    beforeAfterNote:
      'Site staging transitioned from transport arrival corridor to positioned structural span — ready for verified before/after company imagery.',
    visual: 'infrastructure-girder',
  },
  {
    id: 'proj-steel-frame',
    code: 'PRJ-02',
    title: 'Commercial Multi-Bay Structural Steel Erection',
    category: 'Construction',
    locationPlaceholder: '[Verified Project Location — Editable]',
    description:
      'Phased crane rental support for lifting primary steel columns, roof girders, and mezzanine frame components across a commercial construction footprint.',
    equipmentUsed: 'Mobile Hydraulic Crane [Update with Verified Unit]',
    liftingApplication: 'Structural Component Installation',
    scopeHighlights: [
      'Coordinated daily lifting sequence with steel fabrication deliveries',
      'Managed reach envelopes across tight commercial site boundaries',
      'Steady load holding during bolt-up and structural alignment',
    ],
    beforeAfterNote:
      'Documented progression from foundation slab to erected primary steel frame — editable slot for verified project photography.',
    visual: 'structural-steel',
  },
  {
    id: 'proj-plant-press',
    code: 'PRJ-03',
    title: 'Manufacturing Facility Heavy Press Positioning',
    category: 'Industrial',
    locationPlaceholder: '[Verified Project Location — Editable]',
    description:
      'Controlled offloading, rigging coordination, and foundation alignment for an industrial production press entering an active manufacturing facility.',
    equipmentUsed: 'Industrial Lifting & Hydraulic Crane Support [Update Unit]',
    liftingApplication: 'Machinery Installation & Positioning',
    scopeHighlights: [
      'Balanced rigging review matched to machine lifting points',
      'Coordinated plant bay clearance and floor protection',
      'Incremental lowering onto pre-prepared anchor plinths',
    ],
    beforeAfterNote:
      'Transition from flatbed arrival to anchored production bay installation — editable slot for verified facility photographs.',
    visual: 'industrial-machinery',
  },
  {
    id: 'proj-facility-relocation',
    code: 'PRJ-04',
    title: 'Multi-Unit Plant Equipment Relocation Support',
    category: 'Machinery Relocation',
    locationPlaceholder: '[Verified Project Location — Editable]',
    description:
      'Origin lift-out, flatbed loading, and destination offloading support for relocating heavy production units between operational industrial sites.',
    equipmentUsed: 'Truck-Mounted & Mobile Crane Support [Update Unit]',
    liftingApplication: 'Heavy Equipment Relocation',
    scopeHighlights: [
      'Aligned crane schedules across both pickup and receiving facilities',
      'Protected delicate machine frames using spreader rigging',
      'Completed phased transfer within the client operational window',
    ],
    beforeAfterNote:
      'Decommissioned origin bay cleared and units staged at new facility — ready for authorised client-approved visuals.',
    visual: 'heavy-relocation',
  },
  {
    id: 'proj-warehouse-handling',
    code: 'PRJ-05',
    title: 'Industrial Warehouse Heavy Crate & Steel Handling',
    category: 'Material Handling',
    locationPlaceholder: '[Verified Project Location — Editable]',
    description:
      'Scheduled yard and apron crane support for unloading oversized industrial shipments and transferring heavy components into warehouse staging bays.',
    equipmentUsed: 'Mobile Crane & Specialised Rigging Accessories [Update Unit]',
    liftingApplication: 'Loading, Unloading & Material Handling',
    scopeHighlights: [
      'Direct trailer-to-laydown transfers minimising haulage wait time',
      'Clear ground exclusion controls around active loading bays',
      'Flexible coordination across sequential delivery arrivals',
    ],
    beforeAfterNote:
      'Structured yard laydown and transfer workflow — editable slot for genuine site photography.',
    visual: 'loading-unloading',
  },
  {
    id: 'proj-rooftop-hvac',
    code: 'PRJ-06',
    title: 'Commercial Rooftop Mechanical Plant Installation',
    category: 'Construction',
    locationPlaceholder: '[Verified Project Location — Editable]',
    description:
      'Extended-radius mobile crane lifting to hoist commercial HVAC chillers and steel plant enclosures onto an elevated roof structure.',
    equipmentUsed: 'All-Terrain / Hydraulic Mobile Crane [Update Unit]',
    liftingApplication: 'Elevated Equipment Positioning',
    scopeHighlights: [
      'Pre-lift radius and parapet clearance assessment',
      'Scheduled low-traffic street staging coordination',
      'Precise placement onto vibration-isolated roof frames',
    ],
    beforeAfterNote:
      'Roof deck prepared prior to scheduled morning hoist — ready for verified project imagery.',
    visual: 'machinery-positioning',
  },
];

export const WHY_CHOOSE_VALUES = [
  {
    number: '01',
    title: 'Project-Focused Service Coordination',
    detail: 'Every crane enquiry is reviewed around your site timeline, lifting sequence, and delivery milestones.',
  },
  {
    number: '02',
    title: 'Equipment Suited to the Lifting Requirement',
    detail: 'Recommendations are matched to actual load weights, working radii, and site access constraints.',
  },
  {
    number: '03',
    title: 'Professional Operational Planning',
    detail: 'Methodical pre-lift discussions align setup positions, rigging approaches, and site responsibilities.',
  },
  {
    number: '04',
    title: 'Clear Communication',
    detail: 'Direct contact with our operations desk from initial scope review through mobilisation and lift completion.',
  },
  {
    number: '05',
    title: 'Flexible Rental Discussions',
    detail: 'Practical scheduling conversations tailored to single lifts, phased deliveries, or extended project periods.',
  },
  {
    number: '06',
    title: 'Attention to Site Conditions',
    detail: 'Careful consideration of access width, overhead obstructions, ground stability, and surrounding work zones.',
  },
  {
    number: '07',
    title: 'Practical Lifting Support',
    detail: 'Grounded, solution-oriented field coordination focused on moving real project loads efficiently.',
  },
  {
    number: '08',
    title: 'Customer-Focused Service',
    detail: 'Responsive scheduling and accountable execution built to support project managers and site teams.',
  },
];

export const PLANNING_STAGES: PlanningStage[] = [
  {
    id: 'load-requirements',
    code: 'PL-01',
    title: 'Understanding Load Requirements',
    description:
      'Confirming accurate load weights, overall dimensions, centre of gravity, and designated lifting points before selecting equipment.',
    blueprintCoords: { x: 64, y: 54 },
  },
  {
    id: 'site-ground',
    code: 'PL-02',
    title: 'Assessing Site Access and Ground Conditions',
    description:
      'Reviewing entry gates, turning space, underground services, slopes, and ground bearing readiness for crane travel and outrigger pads.',
    blueprintCoords: { x: 24, y: 80 },
  },
  {
    id: 'equipment-selection',
    code: 'PL-03',
    title: 'Selecting Suitable Equipment',
    description:
      'Matching crane category, boom reach, counterweight configuration, and rigging accessories to the actual pick-and-set radius.',
    blueprintCoords: { x: 35, y: 45 },
  },
  {
    id: 'lifting-arrangements',
    code: 'PL-04',
    title: 'Evaluating Lifting Arrangements',
    description:
      'Confirming sling angles, spreader beam requirements, hook travel clearances, and load orientation throughout the lift path.',
    blueprintCoords: { x: 64, y: 31 },
  },
  {
    id: 'site-coordination',
    code: 'PL-05',
    title: 'Coordinating Site Operations',
    description:
      'Establishing exclusion zones, clear signalling responsibilities, delivery timing, and coordination with surrounding site trades.',
    blueprintCoords: { x: 48, y: 74 },
  },
  {
    id: 'safety-procedures',
    code: 'PL-06',
    title: 'Following Applicable Safety Procedures',
    description:
      'Conducting pre-lift briefings, verifying weather and wind suitability, and adhering strictly to site safety and operational protocols.',
    blueprintCoords: { x: 54, y: 17 },
  },
];

// Strictly non-fictional, transparent editable client feedback slots per prompt instructions.
export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'slot-construction',
    category: 'Commercial Construction',
    projectScope: 'Structural Steel & Precast Material Hoisting',
    quoteSlot:
      '[Verified Client Feedback Slot — Insert authorised quotation from a commercial construction project manager detailing schedule coordination, site readiness, and lifting execution.]',
    clientNamePlaceholder: '[Authorised Client Contact Name]',
    organisationPlaceholder: '[Verified Construction Company Name]',
    authorisationStatus: 'Ready for Verified Publication',
  },
  {
    id: 'slot-industrial',
    category: 'Industrial Machinery Installation',
    projectScope: 'Manufacturing Equipment Offloading & Positioning',
    quoteSlot:
      '[Verified Client Feedback Slot — Insert authorised feedback from an industrial facility engineer covering machinery rigging care, confined-bay coordination, and final placement accuracy.]',
    clientNamePlaceholder: '[Authorised Facility Manager Name]',
    organisationPlaceholder: '[Verified Manufacturing Partner]',
    authorisationStatus: 'Ready for Verified Publication',
  },
  {
    id: 'slot-infrastructure',
    category: 'Infrastructure Support',
    projectScope: 'Civil Engineering Component Placement',
    quoteSlot:
      '[Verified Client Feedback Slot — Insert authorised review from an infrastructure contractor highlighting pre-lift communication, ground setup planning, and disciplined site operations.]',
    clientNamePlaceholder: '[Authorised Project Director Name]',
    organisationPlaceholder: '[Verified Civil Engineering Contractor]',
    authorisationStatus: 'Ready for Verified Publication',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'General Services',
    question: 'What types of crane rental services do you provide?',
    answer:
      'We provide crane rental and heavy lifting support across heavy construction material lifting, industrial machinery moving, equipment loading and unloading, structural component installation, heavy equipment relocation, infrastructure project support, factory and warehouse material handling, and machinery installation and positioning.',
  },
  {
    id: 'faq-2',
    category: 'Construction',
    question: 'Can you assist with lifting heavy construction materials?',
    answer:
      'Yes. We support construction teams with lifting and placing structural supplies, precast concrete panels, steelwork bundles, roof components, and other heavy building materials in line with your site schedule.',
  },
  {
    id: 'faq-3',
    category: 'Industrial',
    question: 'Do you provide industrial machinery relocation support?',
    answer:
      'Yes. We assist businesses with lifting heavy industrial machinery for internal plant reconfiguration as well as coordinated lift-out, transport loading, and destination offloading between sites.',
  },
  {
    id: 'faq-4',
    category: 'Facilities',
    question: 'Can cranes be arranged for factory and warehouse operations?',
    answer:
      'Yes. Following a review of site entry clearances, overhead height, floor conditions, and load dimensions, we discuss suitable lifting equipment for warehouse aprons, yards, and accessible industrial bays.',
  },
  {
    id: 'faq-5',
    category: 'Logistics',
    question: 'Do you assist with loading and unloading heavy equipment?',
    answer:
      'Yes. We regularly coordinate crane support to safely offload heavy equipment, machinery crates, and structural deliveries from flatbeds and low-loaders, as well as loading outbound plant assets.',
  },
  {
    id: 'faq-6',
    category: 'Structural',
    question: 'Can you support structural component installation?',
    answer:
      'Yes. We provide steady, controlled lifting support alongside steel erection and construction teams to hoist and position columns, beams, trusses, precast elements, and modular frames.',
  },
  {
    id: 'faq-7',
    category: 'Enquiries',
    question: 'What information is required to request a crane rental quote?',
    answer:
      'To prepare an accurate rental discussion, please share the approximate load weight and dimensions, pickup and placement distances (working radius), required lift height, site location, site access notes, and your preferred lifting date.',
  },
  {
    id: 'faq-8',
    category: 'Planning',
    question: 'How is the appropriate crane selected for a project?',
    answer:
      'Crane suitability is evaluated using the gross load weight (including rigging), horizontal lift radius from the crane setup point, required boom height, overhead clearances, and site ground conditions.',
  },
  {
    id: 'faq-9',
    category: 'Infrastructure',
    question: 'Can you assist with infrastructure lifting requirements?',
    answer:
      'Yes. We coordinate with civil contractors and project managers to support lifting operations for culverts, utility chambers, bridge elements, substation units, and infrastructure site equipment.',
  },
  {
    id: 'faq-10',
    category: 'Contact',
    question: 'How can I discuss my project requirements?',
    answer:
      'You can submit your project details through our online enquiry form, call our operations desk directly, or send a WhatsApp enquiry with site photos and load specifications to begin scoping your lift.',
  },
];

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    slug: 'pre-lift-planning-checklist-for-project-managers',
    category: 'Operational Planning',
    readTime: '5 min read',
    title: 'Pre-Lift Planning Checklist: Essential Information Before Booking a Crane',
    excerpt:
      'Preparing accurate load weights, lift radii, and site access drawings early streamlines equipment selection and prevents costly mobilisation delays.',
    visual: 'construction-materials',
    keyTakeaways: [
      'Confirm gross load weight including packaging, beams, and rigging hardware.',
      'Measure horizontal distance from the actual crane setup point—not the building edge.',
      'Identify overhead cables, parapet heights, and underground services before arrival.',
    ],
    sections: [
      {
        heading: '1. Verify True Load Weight and Dimensions',
        body: 'Crane capacity depends directly on load mass combined with rigging gear. Obtain manufacturer specification sheets or shipping manifests rather than relying on visual estimates, and note whether the centre of gravity is offset.',
      },
      {
        heading: '2. Map the Pick and Placement Radius',
        body: 'Working radius—the horizontal distance from the crane slew centre to the load centre—is often the decisive factor in selecting equipment. Measuring both the pickup point (such as a delivery trailer) and the final landing point prevents under-sizing.',
      },
      {
        heading: '3. Review Site Access and Staging Windows',
        body: 'Check entry gate widths, turning circles, road gradients, and overhead obstructions. Coordinating crane setup timing with material transport arrivals keeps site operations productive and orderly.',
      },
    ],
  },
  {
    slug: 'ground-conditions-and-outrigger-preparation-guide',
    category: 'Site Readiness',
    readTime: '4 min read',
    title: 'Preparing Site Ground Conditions for Safe Mobile Crane Setup',
    excerpt:
      'Why ground stability, underground utility identification, and proper load-spreading mats form the foundation of every disciplined lifting operation.',
    visual: 'infrastructure-girder',
    keyTakeaways: [
      'Outrigger point loads concentrate significant force over compact surface areas.',
      'Backfilled trenches, drainage runs, and soft verges must be identified prior to setup.',
      'Level, compacted staging pads improve setup speed and operational stability.',
    ],
    sections: [
      {
        heading: 'Understanding Outrigger Load Concentration',
        body: 'Even moderate lifts transfer substantial force through extended crane outriggers. Evaluating whether the crane will stand on reinforced concrete, compacted engineered fill, or asphalt helps determine appropriate load-distribution mats.',
      },
      {
        heading: 'Identifying Sub-Surface Hazards',
        body: 'Before establishing a crane pad, site supervisors should highlight buried pipework, inspection chambers, basements, or recent excavations so setup coordinates avoid compromised ground.',
      },
      {
        heading: 'Maintaining Clear Setup and Swing Zones',
        body: 'Ensure sufficient perimeter width for full outrigger deployment and clear tail-swing clearance away from perimeter fencing, parked vehicles, and pedestrian routes.',
      },
    ],
  },
  {
    slug: 'coordinating-industrial-machinery-relocation',
    category: 'Industrial Handling',
    readTime: '6 min read',
    title: 'Coordinating Heavy Machinery Moves Without Disrupting Plant Operations',
    excerpt:
      'Practical coordination practices for plant engineers planning equipment extraction, loading, and precise placement inside active facilities.',
    visual: 'industrial-machinery',
    keyTakeaways: [
      'Confirm electrical, pneumatic, and fluid disconnections before rigging teams arrive.',
      'Align doorway clearances, floor ratings, and rigging points during early scoping.',
      'Synchronise crane scheduling with haulage and OEM installation engineers.',
    ],
    sections: [
      {
        heading: 'Early Facility Walkthrough and Clearance Audit',
        body: 'Industrial machinery moves often face tight roof trusses, overhead pipework, or narrow loading bays. Documenting exact opening heights and floor transition slopes ensures the chosen lifting approach matches real facility geometry.',
      },
      {
        heading: 'Protecting Sensitive Assemblies During Hoisting',
        body: 'Machine housings, control cabinets, and hydraulic manifolds require thoughtful sling routing or spreader frames so lifting loads act only through designated structural points.',
      },
      {
        heading: 'Synchronising Origin, Transport, and Destination',
        body: 'Treating extraction, transport loading, and final foundation positioning as one linked schedule keeps millwrights, hauliers, and crane operators working cleanly to the same milestones.',
      },
    ],
  },
];
