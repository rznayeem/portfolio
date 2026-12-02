"use client";

import React from "react";
import { Search, PenTool, Rocket } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const PROCESS_STEPS = [
  {
    icon: Search,
    title: "Architecture & Domain Design",
    description:
      "I begin by modeling core business invariants—multi-tenant boundaries, RBAC permissions, anti-fraud rules, and database/queue architecture—before writing UI code.",
  },
  {
    icon: PenTool,
    title: "Full-Stack & Editor Engineering",
    description:
      "I engineer clean, type-safe APIs alongside tactile interfaces—from visual landing page builders and canvas editors to native Figma, Adobe, and Canva plugins.",
  },
  {
    icon: Rocket,
    title: "Harden, Ship & Scale",
    description:
      "With encrypted vaults, rate-limited checkout shields, BullMQ worker clusters, Docker, Nginx, and AWS S3/CloudFront, every system ships reliable and observable.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden border-t border-white/10 pt-24 pb-24 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.12),_rgba(88,28,135,0.08)_45%,_rgba(0,0,0,1)_80%)]"
    >
      <div className="max-w-7xl lg:px-8 mx-auto pr-6 pl-6">
        <Reveal>
          <div className="relative mb-14 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-2 h-12 w-[26rem] sm:w-[35rem] rounded-full bg-gradient-to-r from-white/5 via-white/25 to-white/5 blur-2xl"
            />
            <h2 className="relative text-4xl lg:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50 font-geist tracking-tight font-light">
              My <span className="text-white/80 bg-none font-geist tracking-tight font-light">Process</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delayMs={idx * 90}>
                <div className="group relative h-full rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-white/20 hover:bg-white/10 hover:shadow-2xl">
                  <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-b from-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative">
                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white shadow-lg ring-1 ring-white/20 transition-transform duration-500 group-hover:scale-110 group-hover:bg-white/20">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mb-4 text-2xl font-light text-white font-geist tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed font-geist">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
