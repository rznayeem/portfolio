import type {
  EducationItem,
  ExperienceItem,
  ProcessStep,
} from "@/types/portfolio";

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

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "architecture",
    iconKey: "search",
    title: "Architecture & Domain Design",
    description:
      "I begin by modeling core business invariants—multi-tenant boundaries, RBAC permissions, anti-fraud rules, and database/queue architecture—before writing UI code.",
  },
  {
    id: "engineering",
    iconKey: "pen-tool",
    title: "Full-Stack & Editor Engineering",
    description:
      "I engineer clean, type-safe APIs alongside tactile interfaces—from visual landing page builders and canvas editors to native Figma, Adobe, and Canva plugins.",
  },
  {
    id: "scale",
    iconKey: "rocket",
    title: "Harden, Ship & Scale",
    description:
      "With encrypted vaults, rate-limited checkout shields, BullMQ worker clusters, Docker, Nginx, and AWS S3/CloudFront, every system ships reliable and observable.",
  },
];
