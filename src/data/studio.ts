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
  location: "Bhopal, India",
  tagline: "No templates. No shortcuts. No compromises.",
} as const;

export const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "services", label: "Services" },
  { id: "architecture", label: "Work" },
  { id: "method", label: "Method" },
  { id: "contact", label: "Contact" },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "svc-web",
    idx: "01",
    category: "web",
    badge: "Core",
    badgeVariant: "live",
    featured: true,
    title: "Web Development",
    desc: "Fast, scalable Next.js and TypeScript web apps built for Core Web Vitals.",
    chips: ["Next.js", "TypeScript", "Edge"],
  },
  {
    id: "svc-mobile",
    idx: "02",
    category: "mobile",
    badge: "Active",
    badgeVariant: "live",
    title: "Mobile Apps",
    desc: "Native-grade iOS and Android apps built with React Native and Flutter.",
    chips: ["React Native", "Flutter", "iOS & Android"],
  },
  {
    id: "svc-design",
    idx: "03",
    category: "design",
    badge: "Active",
    badgeVariant: "live",
    title: "UI/UX Design",
    desc: "Research-backed interfaces and design systems built to convert.",
    chips: ["Research", "Design Systems", "UX"],
  },
  {
    id: "svc-marketing",
    idx: "04",
    category: "design",
    badge: "Launching Soon",
    badgeVariant: "soon",
    title: "Digital Marketing",
    desc: "Brand growth and content systems engineered to scale reach.",
    chips: ["Growth", "Content", "Analytics"],
  },
];

export const BLUEPRINTS: BlueprintSpec[] = [
  {
    id: "web",
    eyebrow: "01 // WEB",
    title: "Web Platforms",
    img: "/assets/work-web-platform.png",
    alt: "Dark obsidian web platform interface showing emerald green highlight cards and performance bar telemetry",
    shortDesc: "Edge-rendered Next.js & TypeScript apps built for instant loads.",
    summary:
      "Bespoke web platforms using Next.js and strict TypeScript, tuned for sub-second LCP and zero template bloat.",
    stack: "Next.js, TypeScript, Edge CDN",
    gate: "Core Web Vitals 99+, WCAG AA",
    cadence: "Weekly staging releases",
    scopeValue: "Web Development",
  },
  {
    id: "mobile",
    eyebrow: "02 // MOBILE",
    title: "Mobile Suites",
    img: "/assets/work-mobile-suite.png",
    alt: "Dual obsidian and mint mobile application frames displaying live audio waveforms and emerald green CTAs",
    shortDesc: "React Native & Flutter apps with fluid 60fps native feel.",
    summary:
      "Unified iOS and Android builds with offline state sync, smooth gestures, and store-ready CI/CD.",
    stack: "React Native, Flutter",
    gate: "60fps target, multi-device QA",
    cadence: "TestFlight & Play Console drops",
    scopeValue: "Mobile Apps",
  },
  {
    id: "design",
    eyebrow: "03 // DESIGN",
    title: "Design Systems",
    img: "/assets/work-design-system.png",
    alt: "Layered dark bento component system cards in obsidian black, emerald green, and high-contrast white",
    shortDesc: "Tokenized UI libraries with crisp contrast and code parity.",
    summary:
      "Accessible component tokens and conversion-focused user flows bridging design and production code.",
    stack: "Design Tokens, CSS, Figma",
    gate: "Contrast & keyboard verified",
    cadence: "Figma + production handoff",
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
  { title: "Next.js", sub: "SSR & Edge" },
  { title: "TypeScript", sub: "Type Safe" },
  { title: "Web Vitals", sub: "Sub-Second" },
  { title: "WCAG AA+", sub: "Accessible" },
];

export const STACK_PILLARS_RIGHT = [
  { title: "React Native", sub: "60fps Native" },
  { title: "Flutter", sub: "iOS & Android" },
  { title: "Tokens", sub: "UI Systems" },
  { title: "CI/CD", sub: "Peer Reviewed" },
];
