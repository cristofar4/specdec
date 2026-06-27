/* ============================================================
   SPECKDEC CONSTRUCTIONS CO. LTD, CONTENT LAYER
   Single source of truth for copy, navigation and case studies.
   ============================================================ */

export const COMPANY = {
  name: "Speckdec Constructions Co. Ltd",
  short: "Speckdec",
  tagline: "Building Nigeria with Engineering Precision",
  founded: 2004,
  rcNumber: "RC 678142",
  email: "projects@speckdec.com",
  careersEmail: "careers@speckdec.com",
  phone: "+234 803 000 0000",
  phone2: "+234 705 000 0000",
  address: {
    line1: "Plot 14, Mbiama Yenagoa Road",
    line2: "Yenagoa, Bayelsa State",
    country: "Nigeria",
    lat: 4.8189849,
    lng: 6.977743,
  },
  hours: [
    { day: "Monday to Friday", time: "08:00 to 18:00" },
    { day: "Saturday", time: "09:00 to 15:00" },
    { day: "Sunday", time: "Closed" },
  ],
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "X / Twitter", href: "#" },
    { label: "Facebook", href: "#" },
  ],
};

export type NavItem = { label: string; href: string; blurb?: string };

export const NAV: NavItem[] = [
  { label: "About", href: "/about", blurb: "Two decades of engineering excellence" },
  { label: "Services", href: "/services", blurb: "Twelve disciplines, one standard" },
  { label: "Projects", href: "/projects", blurb: "Landmarks across West Africa" },
  { label: "Industries", href: "/industries", blurb: "Sectors we shape" },
  { label: "Safety", href: "/safety", blurb: "Zero harm culture" },
  { label: "Sustainability", href: "/sustainability", blurb: "Building responsibly" },
  { label: "Careers", href: "/careers", blurb: "Build your future with us" },
  { label: "News", href: "/news", blurb: "Insights and announcements" },
  { label: "Gallery", href: "/gallery", blurb: "Sites, drone and progress" },
];

/* ---- Imagery (real construction / architecture photography) ----
   Rendered through <Media/> which degrades to a branded gradient
   if a source is unreachable, so the layout never breaks. */
const U = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMG = {
  heroPoster: U("1503387762-592deb58ef4e", 2000),
  crane: U("1503387762-592deb58ef4e"),
  tower: U("1486406146926-c627a92ad1ab"),
  bridge: U("1517089152318-42ec560349c0"),
  road: U("1590644365607-1c5a0d2c40fc"),
  engineers: U("1581094794329-c8112a89af12"),
  blueprint: U("1503387762-592deb58ef4e"),
  site: U("1504307651254-35680f356dfd"),
  facade: U("1541888946425-d81bb19240f5"),
  interior: U("1497366216548-37526070297c"),
  worker: U("1574359411659-15573a27fd0c"),
  highrise: U("1486718448742-163732cd1544"),
  concrete: U("1565008447742-97f6f38c985c"),
  glassTower: U("1448630360428-65456885c650"),
  steel: U("1581092580497-e0d23cbdf1dc"),
  hospital: U("1519494026892-80bbd2d6fd0d"),
  warehouse: U("1565793298595-6a879b1d9492"),
  campus: U("1562774053-701939374585"),
  hotel: U("1551882547-ff40c63fe5fa"),
  oilgas: U("1605000797499-95a51c5269ae"),
};

export const HERO_VIDEO =
  "https://videos.pexels.com/video-files/3214448/3214448-uhd_2560_1440_25fps.mp4";

/* Per-section hero footage. Each <PageHeader/> plays one of these as a muted,
   looping background and falls back to its poster image if the source is
   unreachable, so every navbar section gets a cinematic video hero. */
export const HERO_VIDEOS = {
  default: HERO_VIDEO,
  city: "https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4",
  crane: "https://videos.pexels.com/video-files/2169880/2169880-uhd_2560_1440_30fps.mp4",
  site: "https://videos.pexels.com/video-files/4488669/4488669-uhd_2560_1440_25fps.mp4",
  road: "https://videos.pexels.com/video-files/2034115/2034115-uhd_2560_1440_30fps.mp4",
  team: "https://videos.pexels.com/video-files/3196586/3196586-uhd_2560_1440_25fps.mp4",
  drone: "https://videos.pexels.com/video-files/2099568/2099568-uhd_2560_1440_30fps.mp4",
};

/* ----------------------- STATISTICS ----------------------- */
export const STATS = [
  { label: "Years of Experience", value: 21, suffix: "+", hint: "Since 2004" },
  { label: "Completed Projects", value: 480, suffix: "+", hint: "Across 9 states" },
  { label: "Professional Engineers", value: 240, suffix: "+", hint: "COREN certified" },
  { label: "Satisfied Clients", value: 320, suffix: "+", hint: "Public & private" },
  { label: "Safety Record", value: 99.4, suffix: "%", hint: "Incident free hours" },
];

/* ------------------------- SERVICES ----------------------- */
export type Service = {
  slug: string;
  title: string;
  excerpt: string;
  description: string;
  capabilities: string[];
  image: string;
  icon: string; // lucide icon name
};

export const SERVICES: Service[] = [
  {
    slug: "commercial-construction",
    title: "Commercial Construction",
    excerpt: "Offices, retail and mixed use developments built to perform.",
    description:
      "From corporate headquarters to retail destinations, we deliver commercial assets that balance commercial viability with architectural ambition, on programme and on budget.",
    capabilities: ["Corporate HQs", "Retail & malls", "Mixed use", "Fit out & MEP"],
    image: IMG.facade,
    icon: "Building2",
  },
  {
    slug: "residential-construction",
    title: "Residential Construction",
    excerpt: "Estates and premium homes engineered for everyday living.",
    description:
      "We build housing estates, luxury residences and high density apartments with a relentless focus on quality of finish, livability and lifecycle value.",
    capabilities: ["Housing estates", "Luxury homes", "Apartments", "Gated communities"],
    image: IMG.interior,
    icon: "Home",
  },
  {
    slug: "industrial-construction",
    title: "Industrial Construction",
    excerpt: "Plants, warehouses and process facilities at scale.",
    description:
      "Heavy industrial builds demand precision logistics and uncompromising tolerances. We deliver factories, warehouses and process facilities ready for production day one.",
    capabilities: ["Factories", "Warehouses", "Cold storage", "Process plants"],
    image: IMG.warehouse,
    icon: "Factory",
  },
  {
    slug: "infrastructure-development",
    title: "Infrastructure Development",
    excerpt: "The backbone projects that move economies forward.",
    description:
      "Large scale infrastructure that connects communities, drainage, water, power corridors and public works delivered with civil engineering rigour.",
    capabilities: ["Drainage", "Water systems", "Public works", "Utilities"],
    image: IMG.bridge,
    icon: "Network",
  },
  {
    slug: "civil-engineering",
    title: "Civil Engineering",
    excerpt: "Ground up civil works grounded in geotechnical science.",
    description:
      "Earthworks, foundations and site development underpinned by detailed geotechnical investigation and value engineering.",
    capabilities: ["Earthworks", "Foundations", "Geotechnics", "Site development"],
    image: IMG.site,
    icon: "Compass",
  },
  {
    slug: "road-construction",
    title: "Road Construction",
    excerpt: "Durable highways and urban roads built to last.",
    description:
      "Asphalt and rigid pavements, interchanges and urban road networks engineered for Nigeria's climate and traffic loads.",
    capabilities: ["Highways", "Urban roads", "Interchanges", "Asphalt & rigid pavement"],
    image: IMG.road,
    icon: "Route",
  },
  {
    slug: "bridge-construction",
    title: "Bridge Construction",
    excerpt: "Spanning rivers, gorges and growth.",
    description:
      "Prestressed, composite and cable stayed bridges delivered with advanced formwork and load modelling expertise.",
    capabilities: ["Prestressed beams", "Composite decks", "River crossings", "Flyovers"],
    image: IMG.bridge,
    icon: "Spline",
  },
  {
    slug: "project-management",
    title: "Project Management",
    excerpt: "Single point of accountability, end to end.",
    description:
      "Integrated programme, cost and quality management using BIM driven coordination and lean construction principles.",
    capabilities: ["Programme control", "Cost management", "BIM coordination", "Risk control"],
    image: IMG.engineers,
    icon: "ClipboardCheck",
  },
  {
    slug: "renovation",
    title: "Renovation",
    excerpt: "Renewing assets without losing a day of value.",
    description:
      "Phased refurbishment and adaptive reuse that modernise ageing assets while keeping facilities operational.",
    capabilities: ["Refurbishment", "Adaptive reuse", "Phased works", "Heritage care"],
    image: IMG.highrise,
    icon: "Hammer",
  },
  {
    slug: "building-maintenance",
    title: "Building Maintenance",
    excerpt: "Lifecycle care that protects your investment.",
    description:
      "Planned preventive and reactive maintenance backed by digital asset registers and 24/7 response teams.",
    capabilities: ["Planned maintenance", "Facilities mgmt", "MEP servicing", "24/7 response"],
    image: IMG.glassTower,
    icon: "Wrench",
  },
  {
    slug: "structural-engineering",
    title: "Structural Engineering",
    excerpt: "Confidence engineered into every connection.",
    description:
      "Analysis and design of steel, concrete and composite structures, with peer reviewed calculations and digital twins.",
    capabilities: ["Steel design", "RC design", "Seismic", "Digital twins"],
    image: IMG.steel,
    icon: "Frame",
  },
  {
    slug: "design-and-build",
    title: "Design and Build",
    excerpt: "One contract, one team, one standard of excellence.",
    description:
      "Fully integrated design and build delivery that compresses programmes and removes the interface risk between designer and contractor.",
    capabilities: ["Concept to handover", "Integrated teams", "Value engineering", "Single contract"],
    image: IMG.tower,
    icon: "PencilRuler",
  },
];

/* ------------------------- PROJECTS ----------------------- */
export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  location: string;
  year: number;
  value: string;
  duration: string;
  status: "Completed" | "Ongoing";
  summary: string;
  scope: string[];
  results: { label: string; value: string }[];
  timeline: { phase: string; detail: string }[];
  cover: string;
  gallery: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "azure-heights-tower",
    title: "Azure Heights Tower",
    client: "Meridian Capital Group",
    category: "Commercial",
    location: "Victoria Island, Lagos",
    year: 2024,
    value: "₦18.4B",
    duration: "32 months",
    status: "Completed",
    summary:
      "A 28-storey Grade A office tower with a triple height sky lobby, achieving one of the fastest core and shell programmes on the island.",
    scope: ["Design & Build", "Structural", "MEP", "Curtain wall", "Fit out"],
    results: [
      { label: "Storeys", value: "28" },
      { label: "GFA", value: "46,000 m²" },
      { label: "Ahead of schedule", value: "6 weeks" },
      { label: "Safety incidents", value: "0" },
    ],
    timeline: [
      { phase: "Mobilisation", detail: "Site establishment & deep piling" },
      { phase: "Substructure", detail: "3-level basement, top down method" },
      { phase: "Superstructure", detail: "Jump form core, 4-day floor cycle" },
      { phase: "Envelope & fit out", detail: "Unitised curtain wall & handover" },
    ],
    cover: IMG.glassTower,
    gallery: [IMG.glassTower, IMG.facade, IMG.highrise, IMG.interior],
  },
  {
    slug: "niger-delta-crossing",
    title: "Niger Delta Crossing",
    client: "Bayelsa State Government",
    category: "Infrastructure",
    location: "Yenagoa, Bayelsa",
    year: 2023,
    value: "₦26.1B",
    duration: "40 months",
    status: "Completed",
    summary:
      "A 1.6 km prestressed concrete bridge and approach roads connecting two riverine communities, transforming regional mobility.",
    scope: ["Civil", "Bridge", "Road", "Drainage"],
    results: [
      { label: "Span", value: "1.6 km" },
      { label: "Piers", value: "34" },
      { label: "Communities linked", value: "12" },
      { label: "Jobs created", value: "900+" },
    ],
    timeline: [
      { phase: "Survey & design", detail: "Hydrographic & geotechnical survey" },
      { phase: "Piling", detail: "Marine bored piles to 42 m" },
      { phase: "Decking", detail: "Prestressed segmental launch" },
      { phase: "Approaches", detail: "Embankments & rigid pavement" },
    ],
    cover: IMG.bridge,
    gallery: [IMG.bridge, IMG.road, IMG.site, IMG.concrete],
  },
  {
    slug: "harmony-gardens-estate",
    title: "Harmony Gardens Estate",
    client: "Harmony Living Devco",
    category: "Residential",
    location: "Abuja",
    year: 2025,
    value: "₦12.8B",
    duration: "28 months",
    status: "Ongoing",
    summary:
      "A 320-unit gated estate with district cooling, solar microgrid and smart home infrastructure across 18 hectares.",
    scope: ["Residential", "Infrastructure", "MEP", "Landscape"],
    results: [
      { label: "Units", value: "320" },
      { label: "Hectares", value: "18" },
      { label: "Solar capacity", value: "2.4 MW" },
      { label: "Green space", value: "35%" },
    ],
    timeline: [
      { phase: "Enabling works", detail: "Bulk earthworks & roads" },
      { phase: "Infrastructure", detail: "Wet & dry services, microgrid" },
      { phase: "Build", detail: "Phased unit construction" },
      { phase: "Handover", detail: "Landscaping & commissioning" },
    ],
    cover: IMG.interior,
    gallery: [IMG.interior, IMG.facade, IMG.tower, IMG.highrise],
  },
  {
    slug: "delta-logistics-park",
    title: "Delta Logistics Park",
    client: "TransWest Logistics",
    category: "Industrial",
    location: "Warri, Delta",
    year: 2024,
    value: "₦9.6B",
    duration: "20 months",
    status: "Completed",
    summary:
      "A 54,000 m² automated distribution centre with high bay racking, cross docking and a dedicated 11kV substation.",
    scope: ["Industrial", "Civil", "MEP", "Hardstanding"],
    results: [
      { label: "Footprint", value: "54,000 m²" },
      { label: "Clear height", value: "14 m" },
      { label: "Dock doors", value: "48" },
      { label: "Power", value: "11 kV" },
    ],
    timeline: [
      { phase: "Earthworks", detail: "Ground improvement & piling" },
      { phase: "Frame", detail: "Portal steel frame erection" },
      { phase: "Envelope", detail: "Composite cladding & roofing" },
      { phase: "Fit out", detail: "Racking, MHE & commissioning" },
    ],
    cover: IMG.warehouse,
    gallery: [IMG.warehouse, IMG.steel, IMG.site, IMG.concrete],
  },
  {
    slug: "lakeside-medical-centre",
    title: "Lakeside Medical Centre",
    client: "Federal Ministry of Health",
    category: "Healthcare",
    location: "Port Harcourt, Rivers",
    year: 2023,
    value: "₦15.2B",
    duration: "30 months",
    status: "Completed",
    summary:
      "A 240-bed tertiary hospital with theatres, diagnostic imaging and a resilient medical-gas and power backbone.",
    scope: ["Healthcare", "MEP", "Medical gas", "Fit out"],
    results: [
      { label: "Beds", value: "240" },
      { label: "Theatres", value: "9" },
      { label: "Backup uptime", value: "100%" },
      { label: "Departments", value: "22" },
    ],
    timeline: [
      { phase: "Design", detail: "Clinical planning & validation" },
      { phase: "Structure", detail: "Vibration controlled frame" },
      { phase: "Services", detail: "Medical gas, HVAC, power" },
      { phase: "Commissioning", detail: "Clinical commissioning & handover" },
    ],
    cover: IMG.hospital,
    gallery: [IMG.hospital, IMG.interior, IMG.facade, IMG.glassTower],
  },
  {
    slug: "summit-business-campus",
    title: "Summit Business Campus",
    client: "Summit Holdings",
    category: "Commercial",
    location: "Lekki, Lagos",
    year: 2025,
    value: "₦21.7B",
    duration: "34 months",
    status: "Ongoing",
    summary:
      "A LEED targeted corporate campus of four interlinked blocks around a landscaped civic plaza and conference centre.",
    scope: ["Design & Build", "Structural", "MEP", "Landscape"],
    results: [
      { label: "Blocks", value: "4" },
      { label: "GFA", value: "62,000 m²" },
      { label: "LEED target", value: "Gold" },
      { label: "Parking", value: "1,100" },
    ],
    timeline: [
      { phase: "Enabling", detail: "Diaphragm walls & dewatering" },
      { phase: "Cores", detail: "Slip formed cores" },
      { phase: "Frames", detail: "Post tensioned slabs" },
      { phase: "Plaza", detail: "Landscape & water features" },
    ],
    cover: IMG.tower,
    gallery: [IMG.tower, IMG.facade, IMG.campus, IMG.glassTower],
  },
];

/* ------------------------ INDUSTRIES ---------------------- */
export type Industry = {
  slug: string;
  name: string;
  blurb: string;
  image: string;
  stat: string;
};

export const INDUSTRIES: Industry[] = [
  { slug: "commercial", name: "Commercial", blurb: "Workplaces and retail that build brands.", image: IMG.facade, stat: "120+ assets" },
  { slug: "residential", name: "Residential", blurb: "Homes and estates engineered for living.", image: IMG.interior, stat: "4,200+ units" },
  { slug: "healthcare", name: "Healthcare", blurb: "Resilient, life critical environments.", image: IMG.hospital, stat: "8 hospitals" },
  { slug: "education", name: "Education", blurb: "Campuses that inspire learning.", image: IMG.campus, stat: "30+ facilities" },
  { slug: "industrial", name: "Industrial", blurb: "Plants and logistics at production scale.", image: IMG.warehouse, stat: "1.2M m²" },
  { slug: "hospitality", name: "Hospitality", blurb: "Hotels and resorts that delight guests.", image: IMG.hotel, stat: "11 hotels" },
  { slug: "government", name: "Government", blurb: "Public works that serve communities.", image: IMG.bridge, stat: "45+ contracts" },
  { slug: "oil-and-gas", name: "Oil and Gas", blurb: "Civil and structural for energy assets.", image: IMG.oilgas, stat: "16 sites" },
  { slug: "infrastructure", name: "Infrastructure", blurb: "Roads, bridges and the public backbone.", image: IMG.road, stat: "680 km roads" },
];

/* ------------------------ TESTIMONIALS -------------------- */
export const TESTIMONIALS = [
  {
    quote:
      "Speckdec delivered our headquarters six weeks early with zero safety incidents. Their engineering discipline is genuinely world class.",
    name: "Adaeze Okonkwo",
    role: "MD, Meridian Capital Group",
  },
  {
    quote:
      "The Niger Delta Crossing changed life for twelve communities. Speckdec brought transparency and rigour to a complex public project.",
    name: "Hon. Ebiere Diri",
    role: "Commissioner for Works, Bayelsa",
  },
  {
    quote:
      "From design to commissioning, the hospital programme was managed with a precision we rarely see. An exceptional partner.",
    name: "Dr. Tunde Adeyemi",
    role: "Project Director, Federal Ministry of Health",
  },
  {
    quote:
      "Our logistics park went live on day one without a single defect notice. That reliability is why we keep coming back.",
    name: "Grace Mbeki",
    role: "COO, TransWest Logistics",
  },
];

export const PARTNERS = [
  "Meridian Capital",
  "TransWest",
  "Summit Holdings",
  "Harmony Living",
  "Bayelsa State",
  "Federal MoH",
  "Delta Energy",
  "Lekki Free Zone",
];

/* ------------------------- VALUES ------------------------- */
export const VALUES = [
  { title: "Safety First", body: "A zero harm culture where every worker returns home safe, every single day." },
  { title: "Engineering Precision", body: "Millimetre tolerances, peer reviewed design and BIM coordinated delivery." },
  { title: "Integrity", body: "Transparent pricing, honest reporting and accountable governance." },
  { title: "Innovation", body: "Lean methods, digital twins and modern materials that outperform." },
  { title: "Reliability", body: "On programme, on budget, a promise our clients can build on." },
  { title: "Sustainability", body: "Lower carbon construction that respects communities and the environment." },
];

export const TIMELINE = [
  { year: "2004", title: "Founded in Yenagoa", body: "Speckdec is established as a civil works contractor in Bayelsa State." },
  { year: "2009", title: "First major bridge", body: "Delivery of our first state commissioned river crossing." },
  { year: "2014", title: "Lagos expansion", body: "Opened a regional office and entered the commercial high rise market." },
  { year: "2018", title: "ISO certification", body: "Achieved ISO 9001, 14001 and 45001 integrated management certification." },
  { year: "2021", title: "Digital delivery", body: "Company wide BIM and digital twin adoption across all major projects." },
  { year: "2025", title: "480+ projects", body: "Recognised among Nigeria's leading construction and infrastructure firms." },
];

export const LEADERSHIP = [
  { name: "Engr. Solomon Eze", role: "Managing Director", bio: "Chartered civil engineer with 30 years across infrastructure and high rise delivery.", image: IMG.engineers },
  { name: "Engr. Fatima Bello", role: "Director, Engineering", bio: "Structural specialist leading our design, BIM and digital twin practice.", image: IMG.worker },
  { name: "Mr. Chidi Nwosu", role: "Director, Operations", bio: "Drives programme certainty and lean delivery across all live sites.", image: IMG.engineers },
  { name: "Mrs. Amaka Obi", role: "Head of HSE", bio: "Champions our zero harm culture and integrated safety systems.", image: IMG.worker },
];

/* --------------------------- SAFETY ----------------------- */
export const SAFETY_STATS = [
  { label: "Lost time injury rate", value: 0.12, suffix: "", hint: "per 200k hours" },
  { label: "Safe man hours", value: 14, suffix: "M+", hint: "and counting" },
  { label: "HSE training hours", value: 52000, suffix: "+", hint: "delivered yearly" },
  { label: "Audit compliance", value: 99.4, suffix: "%", hint: "across all sites" },
];

export const CERTIFICATIONS = [
  { code: "ISO 9001", name: "Quality Management" },
  { code: "ISO 14001", name: "Environmental Management" },
  { code: "ISO 45001", name: "Occupational Health & Safety" },
  { code: "COREN", name: "Registered Engineering Practice" },
  { code: "BORPN", name: "Registered Builders" },
  { code: "LEED", name: "Green Building Accreditation" },
];

export const SAFETY_PILLARS = [
  { title: "Certifications", body: "Triple ISO certified management systems independently audited every year." },
  { title: "Training", body: "Mandatory inductions, toolbox talks and 52,000+ HSE training hours annually." },
  { title: "Quality Assurance", body: "ITPs, hold points and digital quality records on every work package." },
  { title: "Risk Management", body: "Live risk registers, JSAs and permit to work governing high risk activity." },
];

/* ----------------------- SUSTAINABILITY ------------------- */
export const SUSTAINABILITY = [
  { title: "Lower Carbon Concrete", body: "Supplementary cementitious materials cutting embodied carbon by up to 40%.", metric: "−40%", metricLabel: "embodied CO₂" },
  { title: "Renewable Energy", body: "Solar microgrids and energy efficient MEP designed into our developments.", metric: "2.4 MW", metricLabel: "solar deployed" },
  { title: "Water Stewardship", body: "Rainwater harvesting and recycling integrated across major sites.", metric: "60%", metricLabel: "water reused" },
  { title: "Circular Materials", body: "Construction waste diverted from landfill through reuse and recycling.", metric: "82%", metricLabel: "waste diverted" },
];

/* -------------------------- CAREERS ----------------------- */
export const JOBS = [
  { title: "Senior Structural Engineer", dept: "Engineering", location: "Lagos", type: "Full time" },
  { title: "Project Manager, Infrastructure", dept: "Operations", location: "Yenagoa", type: "Full time" },
  { title: "HSE Officer", dept: "Health & Safety", location: "Port Harcourt", type: "Full time" },
  { title: "BIM Coordinator", dept: "Digital Delivery", location: "Lagos", type: "Full time" },
  { title: "Quantity Surveyor", dept: "Commercial", location: "Abuja", type: "Full time" },
  { title: "Site Engineer (Graduate)", dept: "Engineering", location: "Multiple", type: "Graduate" },
];

export const CAREER_BENEFITS = [
  "COREN & professional development sponsorship",
  "Industry leading HSE standards",
  "Performance bonuses & profit share",
  "Health insurance for you and family",
  "Structured graduate pathway",
  "Work on landmark national projects",
];

/* ---------------------------- NEWS ------------------------ */
export const NEWS = [
  {
    slug: "azure-heights-handover",
    title: "Azure Heights Tower handed over six weeks ahead of schedule",
    category: "Project",
    date: "2026-05-18",
    excerpt: "Lagos' newest Grade A office tower completes core and shell with a perfect safety record.",
    image: IMG.glassTower,
  },
  {
    slug: "iso-recertification-2026",
    title: "Speckdec retains triple ISO certification for 2026",
    category: "Company",
    date: "2026-04-02",
    excerpt: "Independent audit reaffirms our integrated quality, environmental and safety systems.",
    image: IMG.engineers,
  },
  {
    slug: "solar-microgrid-milestone",
    title: "2.4 MW of solar deployed across residential developments",
    category: "Sustainability",
    date: "2026-02-21",
    excerpt: "A milestone in our roadmap to lower carbon, energy resilient communities.",
    image: IMG.tower,
  },
  {
    slug: "graduate-engineer-intake",
    title: "40 graduate engineers join the 2026 Speckdec academy",
    category: "Careers",
    date: "2026-01-15",
    excerpt: "Our structured pathway develops Nigeria's next generation of builders.",
    image: IMG.worker,
  },
  {
    slug: "delta-logistics-live",
    title: "Delta Logistics Park goes live with zero defect notices",
    category: "Project",
    date: "2025-11-30",
    excerpt: "A 54,000 m² automated distribution centre commissioned on day one.",
    image: IMG.warehouse,
  },
  {
    slug: "bridge-award-2025",
    title: "Niger Delta Crossing wins national infrastructure award",
    category: "Award",
    date: "2025-10-09",
    excerpt: "Recognised for engineering excellence and community impact.",
    image: IMG.bridge,
  },
];

/* -------------------------- GALLERY ----------------------- */
export const GALLERY = [
  { src: IMG.crane, caption: "Tower crane at Azure Heights", tag: "Site" },
  { src: IMG.bridge, caption: "Niger Delta Crossing deck launch", tag: "Drone" },
  { src: IMG.road, caption: "Rigid pavement, approach roads", tag: "Progress" },
  { src: IMG.engineers, caption: "Engineering coordination", tag: "Team" },
  { src: IMG.facade, caption: "Unitised curtain wall", tag: "Detail" },
  { src: IMG.warehouse, caption: "High bay industrial frame", tag: "Site" },
  { src: IMG.highrise, caption: "Superstructure rising", tag: "Drone" },
  { src: IMG.steel, caption: "Structural steel erection", tag: "Detail" },
  { src: IMG.interior, caption: "Premium residential fit out", tag: "Finish" },
  { src: IMG.concrete, caption: "Mass concrete pour", tag: "Progress" },
  { src: IMG.glassTower, caption: "Completed commercial tower", tag: "Handover" },
  { src: IMG.hospital, caption: "Healthcare commissioning", tag: "Finish" },
];

export const PROCESS = [
  { no: "01", title: "Discover", body: "We listen, survey and model the brief, site and constraints in detail." },
  { no: "02", title: "Engineer", body: "Peer reviewed design and BIM coordination remove risk before we build." },
  { no: "03", title: "Build", body: "Lean, safe and precise delivery with live programme and quality control." },
  { no: "04", title: "Sustain", body: "Commissioning, handover and lifecycle care that protects your asset." },
];
