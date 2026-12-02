"use client";

import React, { useMemo, useRef, useState } from "react";
import { Layout, Server, ShieldCheck, Puzzle } from "lucide-react";
import {
  SKILL_GROUPS,
  TECH_MARQUEE_ROW_1,
  TECH_MARQUEE_ROW_2,
} from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import {
  LogoLoop3D,
  type LogoLoopItem,
  type LogoLoopRow,
} from "@/components/ui/LogoLoop3D";
import { SpotlightBentoCard } from "@/components/ui/SpotlightBentoCard";

const TECH_META: Record<string, { group: string; iconKey: string }> = {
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

const PILLAR_ICONS = [Layout, Server, ShieldCheck, Puzzle];

function mapItems(list: string[]): LogoLoopItem[] {
  return list.map((name) => {
    const meta = TECH_META[name] ?? {
      group: "Frontend & Interactive Editors",
      iconKey: "code",
    };
    return {
      name,
      group: meta.group,
      iconKey: meta.iconKey,
    };
  });
}

export function Stack() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null);
  const [pinnedGroup, setPinnedGroup] = useState<string | null>(null);

  const activeGroup = hoveredGroup ?? pinnedGroup;

  const loopRows: LogoLoopRow[] = useMemo(
    () => [
      {
        items: mapItems(TECH_MARQUEE_ROW_1),
        direction: "left",
        baseSpeed: 42,
      },
      {
        items: mapItems(TECH_MARQUEE_ROW_2),
        direction: "right",
        baseSpeed: 36,
      },
    ],
    []
  );

  return (
    <section
      id="stack"
      className="relative border-y border-white/10 pt-24 pb-24 overflow-hidden"
    >
      {/* Subtle atmospheric emerald/indigo aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 h-48 w-[44rem] rounded-full bg-gradient-to-r from-emerald-500/[0.07] via-indigo-500/[0.08] to-purple-500/[0.07] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Centered Header matching About / Experience / Process */}
        <Reveal>
          <div className="relative mb-12 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-2 h-12 w-[26rem] sm:w-[35rem] rounded-full bg-gradient-to-r from-white/5 via-white/25 to-white/5 blur-2xl"
            />
            <div className="relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-mono tracking-widest text-gray-300 uppercase mb-4 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Tech Stack &amp; Ecosystem
            </div>
            <h2 className="relative text-3xl sm:text-4xl lg:text-5xl text-white font-geist tracking-tight font-light">
              Specialized in modern JavaScript ecosystems
              <span className="block mt-1 text-white/65">
                multi-tenant backends, anti-fraud commerce &amp; creative plugins
              </span>
            </h2>
          </div>
        </Reveal>

        {/* ReactBits-inspired 3D Perspective Dual LogoLoop Stage */}
        <Reveal delayMs={60}>
          <div className="mb-12">
            <LogoLoop3D rows={loopRows} activeGroup={activeGroup} />
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-gray-500 font-geist">
              <span>Drag or hover ribbons to inspect</span>
              <span className="text-gray-700">·</span>
              <span>
                {pinnedGroup ? (
                  <>
                    Filtering{" "}
                    <span className="text-emerald-400">{pinnedGroup}</span>{" "}
                    <button
                      type="button"
                      onClick={() => setPinnedGroup(null)}
                      className="ml-1 underline hover:text-white cursor-pointer"
                    >
                      (clear)
                    </button>
                  </>
                ) : (
                  "Hover or click a domain below to highlight stack"
                )}
              </span>
            </div>
          </div>
        </Reveal>

        {/* ReactBits MagicBento + SpotlightCard 4-Pillar Engineering Matrix */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {SKILL_GROUPS.map((group, index) => {
            const Icon = PILLAR_ICONS[index] || Layout;
            const eyebrow = String(index + 1).padStart(2, "0");
            const isActive = activeGroup === group.category;

            return (
              <Reveal key={group.category} delayMs={index * 70}>
                <SpotlightBentoCard
                  title={group.category}
                  eyebrow={eyebrow}
                  skills={group.skills}
                  icon={<Icon className="w-5 h-5" />}
                  isActive={isActive}
                  gridRef={gridRef}
                  onActivate={() => setHoveredGroup(group.category)}
                  onDeactivate={() =>
                    setHoveredGroup((prev) =>
                      prev === group.category ? null : prev
                    )
                  }
                  onTogglePin={() =>
                    setPinnedGroup((prev) =>
                      prev === group.category ? null : group.category
                    )
                  }
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
