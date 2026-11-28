export interface CompanyItem {
  id: string;
  name: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  accentColor: string;
}

export const COMPANIES: CompanyItem[] = [
  {
    id: 'intel',
    name: 'Intel',
    role: 'Software Graduate Intern',
    period: '2024 — Present',
    location: 'Bangalore, India',
    summary:
      'Building internal developer workflows, hardware-telemetry interfaces, and responsive engineering tools across high-throughput validation teams.',
    highlights: [
      'Streamlined diagnostic dashboards for hardware engineering teams',
      'Built modular TypeScript UI components with strict accessibility',
    ],
    accentColor: '#0068B5',
  },
  {
    id: 'kuberns',
    name: 'KUBERNS',
    role: 'Lead Product Designer',
    period: '2023 — 2024',
    location: 'Remote',
    summary:
      'Designed the end-to-end cloud deployment platform experience — simplifying server provisioning, CI/CD pipelines, and resource monitoring into a cohesive interface.',
    highlights: [
      'Redesigned core deployment dashboard and onboarding flow',
      'Established a unified component system adopted across web consoles',
    ],
    accentColor: '#0066FF',
  },
  {
    id: 'astrik',
    name: 'Astrik',
    role: 'Product & UI Designer',
    period: '2023',
    location: 'Freelance / Studio',
    summary:
      'Crafted bold brand visuals, interactive marketing pages, and responsive SaaS product experiences with high-energy motion choreography.',
    highlights: [
      'Delivered conversion-focused landing systems & design tokens',
      'Prototyped custom interactive micro-animations in Framer & React',
    ],
    accentColor: '#4D9F28',
  },
  {
    id: 'insidefpv',
    name: 'INSIDE FPV',
    role: 'UI/UX & Drone Configurator Designer',
    period: '2022 — 2023',
    location: 'Surat / Remote',
    summary:
      'Helped reimagine custom FPV drone ordering through an intuitive part-by-part configurator and e-commerce experience tailored for pilots.',
    highlights: [
      'Architected interactive drone component compatibility UX',
      'Elevated storefront conversion with crisp technical specs',
    ],
    accentColor: '#E11D48',
  },
];

export interface ProjectCartridge {
  id: string;
  slug: string;
  title: string;
  shortLabel: string;
  category: string;
  year: string;
  role: string;
  description: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  accentBg: string;
  accentText: string;
  badgeStyle: 'aai' | 'respos' | 'instatickets' | 'delight' | 'insidefpv';
  liveUrl: string;
}

export const PROJECTS: ProjectCartridge[] = [
  {
    id: 'aai',
    slug: 'aai-skyflow',
    title: 'AAI Terminal Ops',
    shortLabel: 'AAI',
    category: 'Aviation Systems · UX Architecture',
    year: '2024',
    role: 'Product Designer',
    description:
      'Modernized passenger navigation and real-time terminal gate operations for Airports Authority of India, cutting gate-check latency and improving clarity.',
    challenge:
      'Legacy airport operations displays suffered from visual noise and slow turnaround across high-traffic regional terminals.',
    solution:
      'Built a high-contrast departure board grammar, streamlined baggage status trackers, and unified ground-crew mobile alerts.',
    outcomes: [
      'Unified terminal wayfinding across 14 screen formats',
      'Reduced operator scan time with tabular flight metrics',
    ],
    accentBg: '#1D4ED8',
    accentText: '#FFFFFF',
    badgeStyle: 'aai',
    liveUrl: 'https://www.aai.aero',
  },
  {
    id: 'respos',
    slug: 'respos-cloud',
    title: 'RESPOS',
    shortLabel: 'RESPOS',
    category: 'Hospitality SaaS · POS System',
    year: '2023',
    role: 'Lead UI/UX Designer',
    description:
      'Designed an ultra-fast point-of-sale and kitchen display platform for busy restaurants, built for single-thumb speed during peak dinner service.',
    challenge:
      'Waitstaff lost minutes navigating nested modifier dialogs during rush hours, causing order bottlenecks.',
    solution:
      'Introduced one-tap table heatmaps, instant split-bill sliders, and zero-latency keyboard/touch shortcuts.',
    outcomes: [
      'Cut average order entry from 9 taps to 3 taps',
      'Adopted across multi-outlet dining groups',
    ],
    accentBg: '#062C22',
    accentText: '#4ADE80',
    badgeStyle: 'respos',
    liveUrl: '#projects',
  },
  {
    id: 'instatickets',
    slug: 'instatickets',
    title: 'INSTATICKETS',
    shortLabel: 'INSTATICKETS',
    category: 'Live Events · Consumer Mobile & Web',
    year: '2024',
    role: 'Product Designer & Frontend Dev',
    description:
      'Designed discovery and booking flows from scratch, applying user journey mapping and responsive UI principles to deliver a seamless web and mobile experience.',
    challenge:
      'Concert and theater buyers abandoned checkouts because seat selection, pass tiers, and instant QR passes felt disjointed.',
    solution:
      'Crafted an energetic dark-contrast event discovery hub paired with a 3-step seat picker and animated Apple-wallet-ready passes.',
    outcomes: [
      'End-to-end design system with 45+ responsive components',
      'Sub-60 second discovery-to-ticket booking journey',
    ],
    accentBg: '#DC2626',
    accentText: '#FFFFFF',
    badgeStyle: 'instatickets',
    liveUrl: '#projects',
  },
  {
    id: 'delight',
    slug: 'delight-corner',
    title: 'Delight Corner',
    shortLabel: 'Delight Corner',
    category: 'Food & Brand Identity · Ordering Web',
    year: '2023',
    role: 'Brand & Web Designer',
    description:
      'Created a warm artisan bakery & dessert storefront blending rich editorial menu storytelling with effortless custom cake & box ordering.',
    challenge:
      'Local patisserie customers struggled to customize gift assortments and schedule same-day pickups online.',
    solution:
      'Built an interactive flavor box builder with tactile micro-motion, dietary clarity, and instant slot checkout.',
    outcomes: [
      'Complete visual identity, packaging & web storefront',
      'Interactive gift box configurator with live pricing',
    ],
    accentBg: '#5C1111',
    accentText: '#FDE8E8',
    badgeStyle: 'delight',
    liveUrl: '#projects',
  },
  {
    id: 'insidefpv',
    slug: 'inside-fpv-configurator',
    title: 'InsideFPV Builder',
    shortLabel: 'InsideFPV',
    category: 'Hardware Configurator · 3D Web',
    year: '2023',
    role: 'UI/UX & Frontend Architect',
    description:
      'Engineered an interactive custom FPV drone configurator allowing pilots to pair frames, motors, flight controllers, and LiPo batteries without compatibility errors.',
    challenge:
      'First-time FPV builders frequently ordered mismatched ESC voltages, propeller sizes, and frame mounts.',
    solution:
      'Designed real-time compatibility guardrails, weight-to-thrust readouts, and an interactive spec sheet.',
    outcomes: [
      'Eliminated incompatible component combinations at checkout',
      'Interactive live weight & flight-time estimator',
    ],
    accentBg: '#18181B',
    accentText: '#F43F5E',
    badgeStyle: 'insidefpv',
    liveUrl: '#projects',
  },
];

export interface MarathonPhoto {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  location: string;
  theme: 'marathon' | 'vit' | 'studio' | 'pondicherry';
  caption: string;
}

export const MARATHON_PHOTOS: MarathonPhoto[] = [
  {
    id: 'photo-1',
    title: 'Bangalore Midnight Half Marathon',
    subtitle: 'Bib #4187 · 21.1 KM',
    date: 'Since May 2003',
    location: 'Bangalore, IN',
    theme: 'marathon',
    caption: 'Pushing past mile 12 — discipline on the road mirrors discipline in craft.',
  },
  {
    id: 'photo-2',
    title: 'IEEECS & Riviera 23 Design Lead',
    subtitle: 'VIT Vellore Cultural & Tech Fest',
    date: 'Term 2023 — 2024',
    location: 'Vellore, IN',
    theme: 'vit',
    caption: 'Leading a 25-member design crew shipping stage visuals, merch, and apps.',
  },
  {
    id: 'photo-3',
    title: 'Late-Night Shader & Motion Lab',
    subtitle: 'Three.js · GSAP · WebGL',
    date: '2:15 AM Studio',
    location: 'Desk Setup',
    theme: 'studio',
    caption: 'Where raw prototypes turn into buttery 60fps interactive experiences.',
  },
  {
    id: 'photo-4',
    title: 'Pondicherry Promenade Dawn',
    subtitle: 'Roots & Coastal Mornings',
    date: 'Hometown',
    location: 'Pondicherry, IN',
    theme: 'pondicherry',
    caption: 'Quiet French-quarter mornings that shaped my eye for color and calm.',
  },
];

export interface RideGalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  style: 'painting' | 'browser' | 'gameboy' | 'poster' | 'shader' | 'type' | 'mobile' | 'camera';
  accent: string;
  description: string;
}

export const RIDE_GALLERY_ITEMS: RideGalleryItem[] = [
  {
    id: 'ride-1',
    title: 'Renaissance Frame Study',
    subtitle: 'Classical Composition',
    category: 'Visual Study',
    style: 'painting',
    accent: '#92400E',
    description: 'Studying classical chiaroscuro lighting and ornate balance to inform modern UI depth.',
  },
  {
    id: 'ride-2',
    title: 'Kuberns Cloud Console',
    subtitle: 'Deployment Telemetry',
    category: 'SaaS Product',
    style: 'browser',
    accent: '#2563EB',
    description: 'Clean real-time cluster topology, build logs, and instant zero-downtime rollbacks.',
  },
  {
    id: 'ride-3',
    title: 'Pocket Arcade UI',
    subtitle: 'Tactile Hardware',
    category: '4o Experiment',
    style: 'gameboy',
    accent: '#EA580C',
    description: 'Translating nostalgic handheld ergonomics into keyboard-driven web navigation.',
  },
  {
    id: 'ride-4',
    title: 'Swiss Brutalist Poster',
    subtitle: 'Grid & Rhythm',
    category: 'Typography',
    style: 'poster',
    accent: '#DC2626',
    description: 'Tight typographic tension pairing classical italic serifs with Swiss geometric grids.',
  },
  {
    id: 'ride-5',
    title: 'Iridescent Shader Field',
    subtitle: 'GLSL Fragment',
    category: 'WebGL Lab',
    style: 'shader',
    accent: '#7C3AED',
    description: 'Real-time simplex noise distortion responding fluidly to cursor velocity.',
  },
  {
    id: 'ride-6',
    title: 'Monograph Editorial',
    subtitle: 'Kinetic Serif',
    category: 'Brand Direction',
    style: 'type',
    accent: '#0F766E',
    description: 'High-contrast magazine spreads engineered for fluid viewport scaling.',
  },
  {
    id: 'ride-7',
    title: 'Instatickets Pass Flow',
    subtitle: 'Mobile Ticketing',
    category: 'Case Study',
    style: 'mobile',
    accent: '#E11D48',
    description: 'Tap-to-book live concert passes with smooth spring transitions and dynamic QR.',
  },
  {
    id: 'ride-8',
    title: 'Leica 35mm Monochrome',
    subtitle: 'Street Frame',
    category: 'Photography',
    style: 'camera',
    accent: '#27272A',
    description: 'High-contrast documentary framing capturing rhythm, shadow, and human motion.',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  avatarBg: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      '"Shahriar brings exceptional product understanding, customer empathy, and market insight. His initiative and design leadership at Kuberns resulted in highly praised UI/UX. His work consistently elevated our product experience and became a key factor in customer satisfaction and success."',
    name: 'Harsh',
    role: 'CEO',
    company: 'Kuberns',
    initials: 'HP',
    avatarBg: '#1E293B',
  },
  {
    id: 't2',
    quote:
      '"Worked with Shahriar on Kuberns and a few freelance projects — super easy to work with, always came up with clean and smart designs. Definitely someone you can rely on."',
    name: 'Jevin',
    role: 'CTO',
    company: 'Kuberns',
    initials: 'JV',
    avatarBg: '#0F172A',
  },
  {
    id: 't3',
    quote:
      '"Shahriar brought a unique perspective and thoughtful design solutions to our project. His attention to detail, user-first mindset, and eagerness to learn made a great impact on the project. He is a hard working individual and will surely be a valuable asset to any design team."',
    name: 'Imad Ahmad',
    role: 'Founder',
    company: 'Dusk Security',
    initials: 'IA',
    avatarBg: '#312E81',
  },
  {
    id: 't4',
    quote:
      '"We hired Shahriar to work on redesigning our existing site and we were impressed by his creativity, dedication, and talent. He is hardworking, sincere, and consistently delivers high-quality work. We\'re looking forward to launch our website soon with his contributions and highly recommend him."',
    name: 'Divya R',
    role: 'Head of Product',
    company: 'Computational Systems',
    initials: 'DR',
    avatarBg: '#3F3F46',
  },
];

export const SKILLS_MATRIX = {
  know: ['TypeScript', 'JavaScript', 'HTML & CSS', 'C/C++', 'Java', 'Python', 'SQL'],
  use: ['React', 'Next JS', 'Angular', 'Tailwind', 'Express', 'SanityJS'],
  with: ['VS Code', 'Git & Github', 'Framer Motion', 'Docker', 'MySQL', 'MongoDB', 'Firebase'],
};

export const GREATEST_LIST = [
  { label: 'The Inglorious B*stards', category: 'Film', icon: 'film' as const },
  { label: 'Crime & Punishment', category: 'Book', icon: 'book' as const },
  { label: 'Dimitri Bivol', category: 'Boxer', icon: 'glove' as const },
  { label: 'Abel Tesfaye', category: 'Artist', icon: 'music' as const },
];

export const CREATION_STEPS = [
  {
    id: 'research',
    label: 'Research it',
    detail: 'Audit user friction, competitive mental models, and real product constraints before opening Figma.',
  },
  {
    id: 'engineer',
    label: 'Engineer it',
    detail: 'Map information architecture, edge cases, and state transitions as deterministic system flows.',
  },
  {
    id: 'systemize',
    label: 'Systemize it',
    detail: 'Codify spacing ratios, typography hierarchy, and reusable component tokens that scale cleanly.',
  },
  {
    id: 'build',
    label: 'Build it',
    detail: 'Translate pixels into semantic, accessible TypeScript & React with GPU-accelerated motion.',
  },
  {
    id: 'perfect',
    label: 'Perfect it',
    detail: 'Refine spring physics, micro-copy, and response timing until every click feels effortless.',
  },
];
