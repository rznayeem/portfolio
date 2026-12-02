export type ProjectCategory =
  | "All"
  | "Enterprise SaaS & ERP"
  | "E-Commerce Systems"
  | "Creative SaaS & Plugins"
  | "Web Platforms & AI";

export type ProjectVisualKey =
  | "biznex-erp"
  | "email-marketing"
  | "khamari-agro"
  | "axvoro-bd"
  | "mockuphive"
  | "iconiex"
  | "designxcnc"
  | "olynex-pms"
  | "scale-ranker"
  | "olynex";

export type ProjectVisualMode =
  | "studio-render"
  | "framed-screenshot"
  | "studio-3d-ui";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  visualKey: ProjectVisualKey;
  visualMode: ProjectVisualMode;
  accentGlow?: string;
  featured?: boolean;
  year: string;
  role: string;
  impactBadge: string;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  /** Local path under /images/projects/... */
  screenshot?: string;
  statusNote?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  achievements: {
    title: string;
    metric?: string;
    detail: string;
  }[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  details: string;
}

export interface CapabilityPillar {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
}

export const PROFILE = {
  name: "MD. Zannatun Nayeem",
  shortName: "Nayeem",
  monogram: "ZN",
  title: "Full-Stack Software Engineer",
  headlineTag: "SaaS · Multi-Tenant ERP · E-Commerce · Design Plugins",
  tagline:
    "Engineering production-grade multi-tenant ERPs, conversion-focused e-commerce ecosystems, ultra-optimized Next.js platforms, AI search, and cross-platform creative plugins.",
  location: "Bogura, Bangladesh",
  timezone: "UTC+6 · Open to Global Remote",
  phone: "+880 1618-781484",
  phoneHref: "tel:+8801618781484",
  whatsappHref: "https://wa.me/8801618781484",
  email: "zannatun.nayeem11@gmail.com",
  github: "https://github.com/rznayeem",
  linkedin: "https://www.linkedin.com/in/zannatun-nayeem",
  portraitSrc: "/images/nayeem-portrait.png",
  aboutPortraitSrc: "/images/nayeem-about.png",
  availability: "Available for Senior Full-Stack & Consulting Roles",
  heroStats: [
    { value: "10+", label: "Production Platforms Shipped" },
    { value: "7×", label: "Ops Workload Reduction" },
    { value: "+25%", label: "Plugin Conversion Lift" },
    { value: "6", label: "Plugin & SDK Ecosystems" },
  ],
} as const;

export const TECH_MARQUEE_ROW_1 = [
  "Next.js 16",
  "React 19",
  "React Compiler",
  "TypeScript",
  "NestJS 11",
  "Node.js",
  "Express 5",
  "PostgreSQL",
  "Prisma 7",
  "MongoDB",
  "Redis & BullMQ",
  "Turborepo",
  "Tailwind CSS v4",
];

export const TECH_MARQUEE_ROW_2 = [
  "GSAP & Lenis",
  "AWS S3 & CloudFront",
  "Docker & VPS",
  "Nginx & Apache2",
  "Stripe",
  "bKash & SSLCommerz",
  "Xenova Transformers AI",
  "Socket.IO",
  "Better Auth & NextAuth",
  "Figma Plugins",
  "Adobe UXP Plugins",
  "Canva & Webflow Apps",
  "npm Package Dev",
];

export const SKILL_GROUPS = [
  {
    category: "Frontend & Interactive Editors",
    skills: [
      "Next.js (App Router)",
      "React 19 & React Compiler",
      "Preact & TypeScript",
      "Redux Toolkit & Zustand",
      "Tailwind CSS v4",
      "GSAP · Lenis · Framer Motion",
      "Shadcn / Radix / Base UI",
      "MUI · AntD · PrimeReact",
      "Tiptap / MDX & DnD Builders",
    ],
  },
  {
    category: "Backend, Data & Queues",
    skills: [
      "NestJS 11",
      "Node.js & Express.js",
      "PostgreSQL & Prisma 7",
      "MongoDB & Mongoose",
      "Redis & BullMQ Workers",
      "REST / OpenAPI (Swagger)",
      "WebSockets (Socket.IO)",
      "Better Auth & NextAuth",
      "Zod & Integer Accounting",
    ],
  },
  {
    category: "Commerce, Fraud & Payments",
    skills: [
      "Stripe Subscriptions",
      "bKash & SSLCommerz",
      "Steadfast · Pathao · RedX",
      "BDCourier Fraud Intelligence",
      "IP Rate Limiting & OTP Shield",
      "AES-256-GCM Vault & HMAC",
      "Multi-Tenant RBAC & 2FA",
      "Xenova AI Image Embeddings",
    ],
  },
  {
    category: "Plugins, DevOps & Tooling",
    skills: [
      "Turborepo & pnpm Monorepos",
      "Docker & Docker Compose",
      "VPS · Nginx · Apache2",
      "AWS S3 & CloudFront CDN",
      "OpenSSL & Mkcert",
      "Figma · Adobe · Canva Plugins",
      "Webflow & MS Office Add-ins",
      "npm Package Authoring",
    ],
  },
];

export const CAPABILITIES: CapabilityPillar[] = [
  {
    id: "systems",
    eyebrow: "01 · SYSTEMS ARCHITECTURE",
    title: "Multi-Tenant SaaS & ERP Engineering",
    description:
      "Designing Turborepo modular monoliths and event-driven worker clusters with strict tenant isolation, RBAC, audit trails, and zero-float integer financial ledgers.",
    highlights: [
      "Turborepo + NestJS 11 + Next.js 16 + BullMQ/Redis",
      "Double-entry accounting (BIGINT poisha) & Trial Balance",
      "AES-256-GCM encrypted credential vaults & HMAC SDKs",
      "Fine-grained 7–10 role RBAC + TOTP 2FA",
    ],
  },
  {
    id: "commerce",
    eyebrow: "02 · CONVERSION & ANTI-FRAUD COMMERCE",
    title: "High-Conversion E-Commerce & Logistics",
    description:
      "Building revenue-focused storefronts, visual product landing page builders, checkout spam/fake-order shields, and automated multi-courier dispatch routers.",
    highlights: [
      "Visual landing page builder per product funnel",
      "Customer Shield: fake-order detection, IP & phone blocks",
      "Multi-courier dispatch (Steadfast, Pathao, RedX, BDCourier)",
      "Stripe, bKash & SSLCommerz monetization pipelines",
    ],
  },
  {
    id: "creative",
    eyebrow: "03 · CREATIVE TOOLS, MOTION & PLUGINS",
    title: "Canvas Editors, Performance Web & Plugins",
    description:
      "Shipping interactive browser editors, automated PSD parsing pipelines, React Compiler + Cache Component showcases, vector AI search, and native design plugins.",
    highlights: [
      "Figma, Adobe UXP, Canva, Webflow & MS Office plugins",
      "Automated PSD layer extraction to AWS S3 + JSON",
      "React Compiler, Cache Components, GSAP, Lenis & Cobe 3D",
      "Xenova Transformers embeddings & visual similarity search",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "biznex-erp",
    title: "Biznex ERP",
    subtitle: "Unified Multi-Tenant E-Commerce & Manufacturing ERP",
    category: "Enterprise SaaS & ERP",
    visualKey: "biznex-erp",
    visualMode: "studio-render",
    accentGlow: "rgba(16, 185, 129, 0.25)",
    featured: true,
    year: "2025 – 2026",
    role: "Lead Full-Stack Architect",
    impactBadge: "BIGINT Double-Entry Ledger · 25+ Domain Modules",
    summary:
      "Multi-tenant SaaS-ready Turborepo modular monolith built for multi-brand e-commerce, offline POS/showrooms, and manufacturing operations—from raw materials to real-time net profit.",
    problem:
      "Growing multi-brand businesses juggle disconnected spreadsheets, manual courier bookings, fraud-heavy COD orders, and error-prone accounting across separate warehouses and channels.",
    architecture:
      "Engineered a 6-package Turborepo monorepo: Next.js 16 + React 19 dashboard, NestJS 11 OpenAPI REST core (25+ modules), BullMQ + Redis worker cluster, Prisma 7 + Supabase PostgreSQL schema, Zod shared domain library, and a zero-dependency @biznex/connector-sdk with HMAC-SHA256 webhook verification.",
    highlights: [
      "Zero-hardcoded multi-business provisioning with 6 business templates (D2C, Manufacturing, Perishable FEFO, MTO/B2B, Wholesale, Service) atomically seeding warehouses & a 37-account Bangladesh Chart of Accounts.",
      "Integer-poisha (BIGINT) Double-Entry Accounting Engine enforcing SUM(debit) === SUM(credit) on every journal entry with live Trial Balance & real-time profit calculation.",
      "Live per-business module feature toggles (manufacturing, FEFO expiry, MTO jobs, courier COD, offline POS, B2B dealers, landed cost) without data loss.",
      "AES-256-GCM encrypted Credential Vault for Steadfast, Pathao, RedX, BDCourier, SMS, and payment gateway secrets.",
      "Organization-wide Mother Master + per-business Fraud Blacklist with Bangla-numeral phone normalization, plus 10 RBAC role presets & TOTP 2FA.",
    ],
    metrics: [
      { label: "Monorepo Workspaces", value: "6 Packages" },
      { label: "API Domain Modules", value: "25+ Modules" },
      { label: "Chart of Accounts", value: "37 Auto-Seeded" },
      { label: "Vault Encryption", value: "AES-256-GCM" },
    ],
    techStack: [
      "Turborepo",
      "Next.js 16",
      "React 19",
      "NestJS 11",
      "Prisma 7",
      "PostgreSQL",
      "BullMQ",
      "Redis",
      "TypeScript",
      "Zod",
      "Swagger/OpenAPI",
      "Docker",
    ],
    screenshot: "/images/projects/biznex-erp.jpg",
    githubUrl: "https://github.com/Olynex-Team/biznex-erp",
    statusNote: "Internal / Private Repository — No Public Live Demo",
  },
  {
    id: "mockuphive",
    title: "MockupHive",
    subtitle: "Automated PSD-Parsing Mockup SaaS & Creative Plugin Suite",
    category: "Creative SaaS & Plugins",
    visualKey: "mockuphive",
    visualMode: "studio-render",
    accentGlow: "rgba(132, 204, 22, 0.25)",
    featured: true,
    year: "2024 – Present",
    role: "Lead Full-Stack Developer @ Olynex",
    impactBadge: "100K+ Downloads · 56K+ Users · Profitable Day 1",
    summary:
      "Creative mockup generation platform serving 56K+ registered users with 2,000+ templates, direct PSD upload & automated layer extraction, an interactive smart-object editor, and revenue-generating Adobe & Figma plugins.",
    problem:
      "Designers waste hours opening heavy multi-gigabyte Photoshop files just to swap smart objects and export product mockups.",
    architecture:
      "Engineered a direct PSD ingestion and layer-parsing backend that decomposes PSD files into organized raster/mask assets uploaded to AWS S3 + CloudFront CDN, storing layer geometry as structured JSON for real-time browser rendering—unified with NextAuth & Stripe billing across web and design plugins.",
    highlights: [
      "Direct PSD upload & automated layer-parsing pipeline extracting organized layers to AWS S3 + CloudFront CDN with structured JSON metadata.",
      "Interactive browser-based smart-object editor enabling designers to drop artwork and export studio-grade mockups across 2,000+ templates.",
      "Built companion Adobe Express and Figma plugins synced via unified NextAuth & Stripe subscription plans—achieving 100K+ mockup downloads and profitability from launch.",
    ],
    metrics: [
      { label: "Mockups Downloaded", value: "100K+" },
      { label: "Registered Users", value: "56K+" },
      { label: "Template Library", value: "2,000+" },
      { label: "Plugin Channels", value: "Figma & Adobe" },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "NextAuth",
      "AWS S3",
      "CloudFront CDN",
      "Stripe",
      "Figma Plugin",
      "Adobe Plugin",
      "Framer Motion",
    ],
    screenshot: "/images/projects/mockuphive.jpg",
    liveUrl: "https://mockuphive.com/",
  },
  {
    id: "khamari-agro",
    title: "Khamari Agro",
    subtitle: "Conversion-First Agro E-Commerce, Landing Builder & Anti-Fraud Hub",
    category: "E-Commerce Systems",
    visualKey: "khamari-agro",
    visualMode: "framed-screenshot",
    accentGlow: "rgba(34, 197, 94, 0.25)",
    featured: true,
    year: "2025 – 2026",
    role: "Full-Stack Product Engineer",
    impactBadge: "10,000+ Orders · 4.8★ Reviews · Customer Shield",
    summary:
      "High-converting Bangladesh agro e-commerce platform serving 10,000+ orders by pairing a visual product landing page builder with automated fake-order detection, checkout spam shielding, courier auto-dispatch, and executive analytics.",
    problem:
      "Direct-response COD e-commerce in Bangladesh suffers heavily from fake/spam checkout attacks, slow multi-page funnels, manual courier entry, and poor visibility into true order quality.",
    architecture:
      "Built on Next.js 16 App Router & Server Actions with React 19, MongoDB/Mongoose, Better Auth, Zod validation, and Bangladesh District/Upazila geo-cascading. Designed modular landing-page sections with live visual customization, dual-window IP & CRM fraud gates, SMS OTP verification, and streamlined admin operations.",
    highlights: [
      "Visual Landing Page Builder: every product launches with a conversion-optimized single-page funnel (hero, social proof, dynamic pricing, sticky CTA, inline checkout) customizable via visual editor.",
      "Customer Shield & Fake-Order Detector: blocks spam checkouts with dual-window IP rate limiting (5-min & 24-hour auto-bans), automated fake-order filtering, CRM phone blacklisting, and SMS OTP confirmation.",
      "Auto-Dispatch Courier Workflow & Order Management: sequential order IDs (KAxxxx), automated status filtering, one-click courier booking, and full customer order history tracking.",
      "At-a-Glance Business Intelligence Dashboard: real-time order metrics, revenue breakdown, conversion funnel signals, and suspicious-order alerts for fast daily decisions.",
    ],
    metrics: [
      { label: "Orders Placed", value: "10,000+" },
      { label: "Customer Rating", value: "4.8★ (1,120+)" },
      { label: "Checkout Shield", value: "IP + OTP + CRM" },
      { label: "Fulfillment", value: "Auto-Dispatch Flow" },
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Better Auth",
      "Tailwind CSS v4",
      "Shadcn / Radix UI",
      "Framer Motion",
      "Zod",
      "SMS OTP",
      "Bangladesh Geo Data",
    ],
    screenshot: "/images/projects/khamari-agro.jpg",
    liveUrl: "https://khamariagro.com/",
  },
  {
    id: "scale-ranker",
    title: "Scale Ranker",
    subtitle: "Ultra-Optimized Agency Platform & Custom Tiptap CMS",
    category: "Web Platforms & AI",
    visualKey: "scale-ranker",
    visualMode: "studio-render",
    accentGlow: "rgba(139, 92, 246, 0.28)",
    featured: true,
    year: "2025 – 2026",
    role: "Full-Stack Performance Engineer",
    impactBadge: "React Compiler · Cache Components · GSAP + Matter.js",
    summary:
      "High-performance dark-mode digital marketing agency platform engineered with Next.js 16 React Compiler & Cache Components, physics-driven Matter.js & GSAP motion, and a custom Better Auth + Tiptap + Cloudinary CMS.",
    problem:
      "Marketing agencies need visually striking interactive animations without sacrificing Core Web Vitals, SEO crawlability, or autonomous content publishing.",
    architecture:
      "Built on Next.js 16.2 with reactCompiler: true and cacheComponents: true (Partial Prerendering), GSAP 3 + Matter.js + Motion animations, paired with a full Better Auth protected Admin Dashboard backed by MongoDB/Mongoose, Tiptap rich-text editor, and Cloudinary media pipelines.",
    highlights: [
      "Enabled Next.js 16 React Compiler and Cache Components (cacheComponents: true) for near-instant static shells with dynamic CMS hydration.",
      "Engineered tactile motion experiences combining GSAP timelines, Matter.js 2D physics interactions, and Motion transitions.",
      "Built an end-to-end Admin CMS (Better Auth) for publishing rich Tiptap blog articles, portfolio case studies, and categorized media via Cloudinary.",
    ],
    metrics: [
      { label: "Optimization", value: "React Compiler + PPR" },
      { label: "Motion Stack", value: "GSAP + Matter.js" },
      { label: "CMS Engine", value: "Tiptap + MongoDB" },
      { label: "Media Pipeline", value: "Cloudinary" },
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "React Compiler",
      "Cache Components",
      "GSAP",
      "Matter.js",
      "Better Auth",
      "MongoDB",
      "Tiptap CMS",
      "Cloudinary",
      "Tailwind CSS v4",
      "Shadcn",
    ],
    screenshot: "/images/projects/scale-ranker.jpg",
    liveUrl: "https://scaleranker.com/",
  },
  {
    id: "axvoro-bd",
    title: "Axvoro BD",
    subtitle: "Full-Stack Apparel E-Commerce, Courier Router & Editorial CMS",
    category: "E-Commerce Systems",
    visualKey: "axvoro-bd",
    visualMode: "framed-screenshot",
    accentGlow: "rgba(245, 158, 11, 0.22)",
    featured: true,
    year: "2025 – 2026",
    role: "Full-Stack Engineer",
    impactBadge: "Multi-Courier Factory · BDCourier Fraud Check · Tiptap CMS",
    summary:
      "Decoupled fashion & lifestyle e-commerce platform serving Bangladesh with a multi-courier dispatch factory, customer courier-history fraud intelligence, immutable inventory logging, and an integrated MDX/Tiptap editorial blog.",
    problem:
      "Apparel brands need high-speed storefront browsing with SEO content marketing while maintaining strict stock integrity across variants and unified parcel dispatch across multiple local courier networks.",
    architecture:
      "Decoupled Next.js 16 + React 19 (React Compiler) + Zustand + AWS S3 + Tiptap/MDX frontend paired with a hardened Express 5 + TypeScript + MongoDB/Mongoose + Better Auth + Helmet/Rate-Limit backend featuring an extensible Factory-pattern CourierManager.",
    highlights: [
      "Enterprise CourierManager (Factory & Dispatch Router): decouples core order workflows from Steadfast, Pathao, and RedX APIs with live parcel status sync and auto-generated tracking URLs.",
      "BDCourier Delivery-Score Integration: evaluates customer courier success/return ratios before dispatch to prevent costly COD returns.",
      "Complete Commerce Admin Suite: multi-variant product management, coupon engine, immutable stock-log audit trail, dynamic hero banners, verified customer reviews, and revenue reports.",
      "Built-in Tiptap Rich-Text & MDX Blog Engine with category routing and on-demand Next.js ISR cache revalidation (/api/revalidate) for organic SEO growth.",
    ],
    metrics: [
      { label: "Courier Partners", value: "Steadfast · Pathao · RedX" },
      { label: "Fraud Intel", value: "BDCourier API" },
      { label: "Content Engine", value: "Tiptap + MDX + ISR" },
      { label: "Backend Core", value: "Express 5 · 14 Modules" },
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "Express 5",
      "TypeScript",
      "MongoDB",
      "Better Auth",
      "Zustand",
      "AWS S3",
      "Tiptap & MDX",
      "Shadcn / Base UI",
      "Helmet & Rate Limit",
      "Tailwind CSS v4",
    ],
    screenshot: "/images/projects/axvoro-bd.jpg",
    liveUrl: "https://axvorobd.com/",
  },
  {
    id: "iconiex",
    title: "Iconiex",
    subtitle: "Subscription Icon Platform & 6-Ecosystem Design Plugin Suite",
    category: "Creative SaaS & Plugins",
    visualKey: "iconiex",
    visualMode: "framed-screenshot",
    accentGlow: "rgba(56, 189, 248, 0.25)",
    year: "2024 – Present",
    role: "Full-Stack & Plugin Developer @ Olynex",
    impactBadge: "+25% Subscription Conversions · 6 Plugin Ecosystems",
    summary:
      "Subscription-based icon and vector asset management platform with live editable SVG/PNG/EPS downloads, backed by native plugins spanning Figma, Adobe, Canva, Webflow, MS Office, and npm.",
    problem:
      "Creative teams abandon web asset libraries when switching contexts out of Figma, Adobe, or Canva slows down production.",
    architecture:
      "Built the Next.js storefront, contributor ingestion API, Stripe + Firebase billing/auth backbone, and a shared plugin architecture powering six distinct third-party host environments from one unified asset API.",
    highlights: [
      "Live vector customization engine supporting editable color, stroke, and instant SVG, PNG, and EPS exports.",
      "Engineered native plugins/extensions for Figma, Adobe, Canva, Webflow, MS Office Add-in, and a dedicated npm package.",
      "Plugin distribution directly inside designers' tools increased paid subscription conversions by 25%.",
    ],
    metrics: [
      { label: "Conversion Lift", value: "+25% Paid Subs" },
      { label: "Plugin Platforms", value: "6 Ecosystems" },
      { label: "Export Formats", value: "SVG · PNG · EPS" },
      { label: "Monetization", value: "Stripe + Firebase" },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe",
      "Firebase",
      "Figma Plugin",
      "Adobe Plugin",
      "Canva App",
      "Webflow Ext",
      "npm Package",
    ],
    screenshot: "/images/projects/iconiex.jpg",
    liveUrl: "https://iconiex.com/",
  },
  {
    id: "olynex-agency",
    title: "Olynex Agency Platform",
    subtitle: "High-Performance Global UI/UX Agency Showcase & CMS",
    category: "Web Platforms & AI",
    visualKey: "olynex",
    visualMode: "framed-screenshot",
    accentGlow: "rgba(20, 184, 166, 0.25)",
    featured: true,
    year: "2025 – 2026",
    role: "Lead Full-Stack Engineer @ Olynex",
    impactBadge: "4.8★ · 2k+ Projects · $10M+ Value · CloudFront CDN",
    summary:
      "Flagship global agency web platform engineered for peak Core Web Vitals with Next.js 16 React Compiler, Cache Components, Lenis + GSAP + Cobe 3D WebGL Globe, AWS S3/CloudFront CDN, and a full internal CMS.",
    problem:
      "A design-forward agency showcasing 2,000+ digital projects and rich animations needs buttery 60fps scroll/WebGL motion while keeping page loads lightning-fast worldwide.",
    architecture:
      "Next.js 16.2 (reactCompiler: true, cacheComponents: true) + MDX + GSAP + Lenis smooth scroll + Cobe WebGL 3D Globe, backed by MongoDB/Mongoose, Better Auth, AWS S3 + CloudFront CDN, Cloudinary, and an admin suite for projects, blogs (Tiptap), templates, services, and careers.",
    highlights: [
      "Engineered with Next.js 16 React Compiler, Cache Components, and AWS S3 + CloudFront global CDN delivery for maximum performance scores.",
      "Crafted signature motion design with GSAP ScrollTrigger, Lenis inertia scrolling, Framer Motion, and an interactive Cobe 3D globe.",
      "Built a comprehensive Admin Portal managing case studies, Tiptap/MDX blogs, downloadable templates, dynamic service pages, and job/careers listings.",
    ],
    metrics: [
      { label: "Client Rating", value: "4.8★ Positive" },
      { label: "Agency Track", value: "2k+ Projects" },
      { label: "Business Impact", value: "$10M+ Value" },
      { label: "Performance", value: "Compiler + CloudFront" },
    ],
    techStack: [
      "Next.js 16",
      "React Compiler",
      "Cache Components",
      "GSAP",
      "Lenis",
      "Cobe 3D",
      "MDX & Tiptap",
      "AWS S3",
      "CloudFront CDN",
      "MongoDB",
      "Better Auth",
      "Tailwind CSS v4",
    ],
    screenshot: "/images/projects/olynex.jpg",
    liveUrl: "https://olynex.com/",
  },
  {
    id: "email-marketing-platform",
    title: "Enterprise Email Marketing Engine",
    subtitle: "Self-Hosted Campaign Builder, Automation & Deliverability Platform",
    category: "Enterprise SaaS & ERP",
    visualKey: "email-marketing",
    visualMode: "studio-3d-ui",
    accentGlow: "rgba(34, 197, 94, 0.24)",
    featured: true,
    year: "2025 – 2026",
    role: "Full-Stack Systems Engineer",
    impactBadge: "26 API Modules · BullMQ Worker Cluster · DnD Editor",
    summary:
      "Production-grade, self-hosted email marketing and automation monorepo supporting drag-and-drop template authoring, audience segmentation, async BullMQ campaign delivery, domain DNS verification, and live tracking analytics.",
    problem:
      "Businesses scaling email campaigns face steep per-subscriber SaaS pricing and vendor lock-in while still needing reliable queuing, bounce/suppression hygiene, and multi-provider SMTP/API routing.",
    architecture:
      "Architected a Turborepo + pnpm monorepo separating apps/web (Next.js 16 + React 19 + @dnd-kit drag-and-drop builder), apps/api (NestJS 11 across 26 domain modules with @nestjs/throttler), apps/worker (NestJS + BullMQ + Redis), and 8 shared packages including a 20-file modular Prisma 7 PostgreSQL schema and provider-abstracted @repo/email package.",
    highlights: [
      "Visual Drag-and-Drop Email Template & Landing Page Editor (@dnd-kit) alongside embeddable web signup forms and PapaParse bulk CSV contact imports offloaded to background workers.",
      "Provider-abstracted email delivery layer supporting custom SMTP & third-party API providers, domain verification, sender identities, and automatic suppression lists (bounces, unsubscribes).",
      "Event-driven Automation Sequences, dynamic audience Segments, Lists, Tags, open/click/inbox tracking, transactional email endpoints, API keys, and outbound webhooks.",
      "Zero long-running HTTP blocking: campaign scheduling, batch sends, CSV imports, tracking ingestion, and webhook retries run asynchronously in dedicated BullMQ worker queues.",
    ],
    metrics: [
      { label: "API Modules", value: "26 Domains" },
      { label: "Prisma Schemas", value: "20+ Modular Files" },
      { label: "Worker Queues", value: "8 Async Processors" },
      { label: "Shared Packages", value: "8 Workspace Pkgs" },
    ],
    techStack: [
      "Turborepo",
      "Next.js 16",
      "React 19",
      "NestJS 11",
      "Prisma 7",
      "PostgreSQL",
      "BullMQ",
      "Redis",
      "@dnd-kit",
      "TypeScript",
      "Zod",
      "Docker",
    ],
    githubUrl: "https://github.com/Olynex-Team/email-marketing-test",
    statusNote: "Internal / Private Repository — No Public Live Demo",
  },
  {
    id: "designxcnc",
    title: "DesignXcnc",
    subtitle: "Multi-Vendor CNC Marketplace with AI Embedding Copyright Shield",
    category: "Web Platforms & AI",
    visualKey: "designxcnc",
    visualMode: "studio-3d-ui",
    accentGlow: "rgba(245, 158, 11, 0.22)",
    year: "2024 – 2025",
    role: "Full-Stack & AI Integration Engineer",
    impactBadge: "Xenova AI Visual Search · Auto Copyright Blocker",
    summary:
      "Multi-vendor CNC design marketplace using ML image embeddings to automatically block duplicate/copyrighted uploads and power fast visual similarity search, with full Bangladesh payment gateway support.",
    problem:
      "Digital design marketplaces struggle with contributors re-uploading stolen designs and buyers struggling to find matching geometric CNC patterns using text keywords alone.",
    architecture:
      "Integrated Xenova Transformers directly into the Node.js upload pipeline to compute vector image embeddings on-the-fly, indexing them in MongoDB for sub-second visual similarity search and duplicate rejection, paired with NextAuth, AWS storage, bKash, and SSLCommerz.",
    highlights: [
      "Automated Copyright Checker: computes image embeddings via Xenova Transformers during contributor upload to automatically detect and block duplicate/pirated designs.",
      "AI Visual Image Search: MongoDB-indexed vector embeddings let buyers upload a reference photo and immediately locate matching CNC designs.",
      "Flexible Multi-Tier Monetization: free tier, recurring subscriptions, single-asset purchases, and custom order workflows integrated with bKash and SSLCommerz.",
    ],
    metrics: [
      { label: "AI Pipeline", value: "Xenova Embeddings" },
      { label: "Copyright Shield", value: "Automated Blocking" },
      { label: "Payments", value: "bKash + SSLCommerz" },
      { label: "Marketplace Model", value: "Multi-Vendor" },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Xenova Transformers",
      "Redux",
      "NextAuth",
      "AWS",
      "bKash",
      "SSLCommerz",
      "Shadcn",
    ],
  },
  {
    id: "olynex-pms",
    title: "Olynex Enterprise PMS",
    subtitle: "7-Role RBAC Operations, Biometric Attendance & Payroll Suite",
    category: "Enterprise SaaS & ERP",
    visualKey: "olynex-pms",
    visualMode: "studio-3d-ui",
    accentGlow: "rgba(20, 184, 166, 0.24)",
    year: "2024 – Present",
    role: "Lead Full-Stack Developer @ Olynex",
    impactBadge: "7× Workload Reduction · Biometric Hardware Sync",
    summary:
      "Internal enterprise operations suite uniting project/task workflows, a 7-role RBAC permission model, real-time biometric attendance ingestion, automated payroll calculation, and executive reporting.",
    problem:
      "Managing task assignments across coordinators, PMs, HR, and leadership alongside manual attendance logs and monthly payroll calculations created massive administrative overhead.",
    architecture:
      "Built a full-stack React/Next.js + Node.js/Express + MongoDB + Socket.IO system featuring granular role-permission guards across 7 organizational tiers, hardware biometric attendance sync pipelines, and deterministic payroll & KPI report generation.",
    highlights: [
      "Granular 7-Role Permission Matrix (CEO, PM, Coordinator, HR, Team Leads, Contributors, etc.) isolating project boards, approvals, and sensitive compensation data.",
      "Biometric Device Integration: ingests live check-in/out logs directly from office biometric hardware into attendance & leave workflows.",
      "End-to-End Payroll Automation & Reporting: automatically computes monthly salaries, overtime, deductions, and executive reports—reducing operational workload by 7×.",
    ],
    metrics: [
      { label: "Efficiency Gain", value: "7× Less Workload" },
      { label: "Access Control", value: "7-Role RBAC" },
      { label: "Hardware Sync", value: "Biometric Device" },
      { label: "Finance Ops", value: "Auto Payroll" },
    ],
    techStack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Biometric Sync",
      "RBAC",
      "Tailwind CSS",
    ],
    statusNote: "Internal Production Platform @ Olynex LLC",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Olynex LLC",
    role: "Full-Stack Developer",
    period: "Aug 2024 – Present",
    location: "Bogura / Remote",
    summary:
      "Architecting and shipping production SaaS platforms, multi-tenant ERP & email automation monorepos, high-conversion e-commerce ecosystems, performance-optimized agency web apps, and cross-platform creative plugins.",
    achievements: [
      {
        title: "Biznex ERP & Enterprise Email Marketing Monorepos",
        metric: "Turborepo · NestJS 11 · BullMQ",
        detail:
          "Architected multi-tenant ERP (integer-poisha double-entry ledger, AES-256-GCM vault, 25+ modules) and a self-hosted email marketing & automation platform with Redis/BullMQ worker clusters.",
      },
      {
        title: "Olynex 7-Role Project Management, Biometric & Payroll Suite",
        metric: "7× Workload Reduction",
        detail:
          "Built end-to-end task orchestration, 7-tier RBAC, biometric device attendance integration, and automated payroll reporting, cutting operational workload by 7×.",
      },
      {
        title: "Iconiex SaaS & 6-Ecosystem Plugin Suite",
        metric: "+25% Conversion Lift",
        detail:
          "Engineered editable SVG/PNG/EPS icon platform with Stripe & Firebase plus Figma, Adobe, Canva, Webflow, MS Office, and npm integrations, lifting paid conversions by 25%.",
      },
      {
        title: "MockupHive PSD-Parsing Platform & Plugins",
        metric: "100K+ Downloads · 56K+ Users",
        detail:
          "Created automated PSD layer-extraction to AWS S3/CloudFront, interactive browser smart-object editor, and Adobe/Figma plugins driving daily subscriptions and profitability from launch.",
      },
      {
        title: "High-Conversion E-Commerce Platforms (Khamari Agro & Axvoro BD)",
        metric: "10,000+ Orders · Customer Shield",
        detail:
          "Delivered live D2C commerce systems featuring a visual product landing page builder, fake-order & IP/OTP Customer Shield, and Steadfast/Pathao/RedX/BDCourier auto-dispatch.",
      },
      {
        title: "Olynex Agency & Scale Ranker Performance Platforms",
        metric: "React Compiler · Cache Components",
        detail:
          "Built ultra-optimized Next.js 16 web platforms leveraging React Compiler, Partial Prerendering Cache Components, GSAP/Lenis/Matter.js/Cobe 3D motion, and Tiptap + CloudFront CMS pipelines.",
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Govt. Azizul Haque College, Bogura",
    degree: "Bachelor of Science (B.Sc.) in Mathematics",
    period: "Sep 2019 – Sep 2023",
    location: "Bogura, Bangladesh",
    details:
      "Strong analytical foundation in discrete mathematics, linear algebra, probability, and algorithmic problem-solving applied directly to accounting engines, vector embeddings, and distributed system design.",
  },
  {
    institution: "Programming Hero",
    degree: "Complete Web Development Course",
    period: "Professional Specialization",
    location: "Online",
    details:
      "Intensive full-stack JavaScript/MERN engineering track covering modern React architecture, RESTful Node.js APIs, authentication, and production web deployment.",
  },
];
