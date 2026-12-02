import type { CapabilityPillar, SkillGroup } from "@/types/portfolio";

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

export const TECH_META: Record<string, { group: string; iconKey: string }> = {
  "Next.js 16": { group: "Frontend & Interactive Editors", iconKey: "layers" },
  "React 19": { group: "Frontend & Interactive Editors", iconKey: "zap" },
  "React Compiler": { group: "Frontend & Interactive Editors", iconKey: "cpu" },
  TypeScript: { group: "Frontend & Interactive Editors", iconKey: "code" },
  "Tailwind CSS v4": {
    group: "Frontend & Interactive Editors",
    iconKey: "palette",
  },
  "GSAP & Lenis": {
    group: "Frontend & Interactive Editors",
    iconKey: "sparkles",
  },
  "NestJS 11": { group: "Backend, Data & Queues", iconKey: "server" },
  "Node.js": { group: "Backend, Data & Queues", iconKey: "terminal" },
  "Express 5": { group: "Backend, Data & Queues", iconKey: "workflow" },
  PostgreSQL: { group: "Backend, Data & Queues", iconKey: "database" },
  "Prisma 7": { group: "Backend, Data & Queues", iconKey: "boxes" },
  MongoDB: { group: "Backend, Data & Queues", iconKey: "database" },
  "Redis & BullMQ": { group: "Backend, Data & Queues", iconKey: "zap" },
  "Socket.IO": { group: "Backend, Data & Queues", iconKey: "radio" },
  "Better Auth & NextAuth": { group: "Backend, Data & Queues", iconKey: "key" },
  Stripe: { group: "Commerce, Fraud & Payments", iconKey: "credit" },
  "bKash & SSLCommerz": {
    group: "Commerce, Fraud & Payments",
    iconKey: "credit",
  },
  "Xenova Transformers AI": {
    group: "Commerce, Fraud & Payments",
    iconKey: "cpu",
  },
  Turborepo: { group: "Plugins, DevOps & Tooling", iconKey: "boxes" },
  "AWS S3 & CloudFront": {
    group: "Plugins, DevOps & Tooling",
    iconKey: "cloud",
  },
  "Docker & VPS": { group: "Plugins, DevOps & Tooling", iconKey: "container" },
  "Nginx & Apache2": { group: "Plugins, DevOps & Tooling", iconKey: "globe" },
  "Figma Plugins": { group: "Plugins, DevOps & Tooling", iconKey: "puzzle" },
  "Adobe UXP Plugins": {
    group: "Plugins, DevOps & Tooling",
    iconKey: "palette",
  },
  "Canva & Webflow Apps": {
    group: "Plugins, DevOps & Tooling",
    iconKey: "layers",
  },
  "npm Package Dev": { group: "Plugins, DevOps & Tooling", iconKey: "package" },
};

export const SKILL_GROUPS: SkillGroup[] = [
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
