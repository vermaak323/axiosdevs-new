export type CategoryFilter = "all" | "web" | "mobile" | "design";

export interface ServiceItem {
  id: string;
  idx: string;
  category: Exclude<CategoryFilter, "all">;
  badge: string;
  badgeVariant: "live" | "soon";
  featured?: boolean;
  title: string;
  desc: string;
  chips: string[];
}

export interface BlueprintSpec {
  id: "web" | "mobile" | "design";
  eyebrow: string;
  title: string;
  img: string;
  alt: string;
  summary: string;
  shortDesc: string;
  stack: string;
  gate: string;
  cadence: string;
  scopeValue: string;
}

export const STUDIO_CONTACT = {
  brand: "AxiosDevs",
  email: "dev@axiosdevs.online",
  phone: "+91 9204093574",
  phoneHref: "tel:+919204093574",
  location: "Bhopal, Madhya Pradesh, India",
  tagline: "We craft digital legacies. No templates. No shortcuts. No compromises.",
} as const;

export const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "services", label: "Services" },
  { id: "architecture", label: "Architecture" },
  { id: "method", label: "Method" },
  { id: "contact", label: "Contact" },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "svc-web",
    idx: "01 // CORE PRACTICE",
    category: "web",
    badge: "Flagship",
    badgeVariant: "live",
    featured: true,
    title: "Web Development",
    desc: "High-performance, scalable web applications built on Next.js, TypeScript, and edge-first architecture—engineered for sub-second loads, accessibility, and Core Web Vitals mastery.",
    chips: ["Next.js", "TypeScript", "Edge Caching", "Core Web Vitals"],
  },
  {
    id: "svc-mobile",
    idx: "02 // CROSS-PLATFORM",
    category: "mobile",
    badge: "Active",
    badgeVariant: "live",
    title: "Mobile Apps",
    desc: "Native-grade iOS and Android experiences engineered with React Native and Flutter—delivering fluid 60fps gestures, offline-resilient state, and unified release pipelines.",
    chips: ["React Native", "Flutter", "iOS & Android", "60fps Motion"],
  },
  {
    id: "svc-design",
    idx: "03 // PRODUCT CRAFT",
    category: "design",
    badge: "Active",
    badgeVariant: "live",
    title: "UI/UX Design",
    desc: "User research, tokenized design systems, and purposeful interaction design centered around reducing cognitive friction and lifting conversion rates.",
    chips: ["User Research", "Design Systems", "Interaction Design", "Conversion UX"],
  },
  {
    id: "svc-marketing",
    idx: "04 // BRAND GROWTH",
    category: "design",
    badge: "Launching Soon",
    badgeVariant: "soon",
    title: "Digital Marketing & Content Creation",
    desc: "Structured growth architecture and editorial content production engineered to scale brand presence and compound post-launch product adoption.",
    chips: ["Brand Positioning", "Content Systems", "Growth Strategy"],
  },
];

export const BLUEPRINTS: BlueprintSpec[] = [
  {
    id: "web",
    eyebrow: "01 // WEB ARCHITECTURE",
    title: "Flagship Web Platforms",
    img: "/assets/work-web-platform.png",
    alt: "Dark obsidian web platform interface showing emerald green highlight cards and performance bar telemetry",
    shortDesc:
      "Edge-rendered Next.js & TypeScript applications engineered for instant interaction and strict Core Web Vitals.",
    summary:
      "Production web applications engineered with Next.js, strict TypeScript, and edge-first caching. Every route is tuned for sub-second Largest Contentful Paint, clean semantic HTML, and zero template overhead.",
    stack: "Next.js, TypeScript, Edge CDN, Headless APIs",
    gate: "Core Web Vitals 99+, WCAG 2.1 AA, Automated CI/CD",
    cadence: "Weekly Staging Releases & Telemetry Review",
    scopeValue: "Web Development",
  },
  {
    id: "mobile",
    eyebrow: "02 // MOBILE ENGINEERING",
    title: "Native-Grade Mobile Suites",
    img: "/assets/work-mobile-suite.png",
    alt: "Dual obsidian and mint mobile application frames displaying live audio waveforms and emerald green CTAs",
    shortDesc:
      "Cross-platform React Native & Flutter builds with native responsiveness, offline persistence, and store readiness.",
    summary:
      "Cross-platform iOS and Android apps built using React Native and Flutter. Architected around 60fps interaction physics, resilient offline state sync, and streamlined store deployment.",
    stack: "React Native, Flutter, Typed State, Secure Auth",
    gate: "60fps Frame Target, Multi-Device QA Matrix",
    cadence: "TestFlight & Play Console Beta Drops",
    scopeValue: "Mobile Apps",
  },
  {
    id: "design",
    eyebrow: "03 // DESIGN SYSTEMS",
    title: "Tokenized Design Systems",
    img: "/assets/work-design-system.png",
    alt: "Layered dark bento component system cards in obsidian black, emerald green, and high-contrast white",
    shortDesc:
      "Accessible component primitives, contrast-verified color architectures, and rapid design-to-code parity.",
    summary:
      "User-research-backed flows and multi-surface design token libraries built for clarity and conversion. Eliminates UI drift between design files and production frontends.",
    stack: "Figma Tokens, CSS Custom Properties, Component Specs",
    gate: "Contrast Verified, Reduced-Motion & Keyboard Audit",
    cadence: "Component Library + Production Code Handoff",
    scopeValue: "UI/UX Design",
  },
];

export const FILTER_TABS: { key: CategoryFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "web", label: "Web" },
  { key: "mobile", label: "Mobile" },
  { key: "design", label: "UI/UX" },
];

export const STACK_PILLARS_LEFT = [
  { title: "Next.js App Router", sub: "SSR, ISR & Edge Streaming" },
  { title: "Strict TypeScript", sub: "End-to-End Type Safety" },
  { title: "Core Web Vitals", sub: "Sub-Second LCP & Zero CLS" },
  { title: "WCAG 2.1 AA+", sub: "Contrast & Keyboard Verified" },
];

export const STACK_PILLARS_RIGHT = [
  { title: "React Native", sub: "Fluid Native Mobile UX" },
  { title: "Flutter Engine", sub: "Unified iOS & Android Builds" },
  { title: "Design Tokens", sub: "Scalable UI Foundations" },
  { title: "CI/CD & Peer Review", sub: "Production-Ready Reliability" },
];
