import React from "react";
import { ArrowRight } from "lucide-react";
import { CAPABILITIES, PROJECT_CATEGORIES, PROJECTS, PROFILE } from "@/data";
import { Reveal } from "@/components/ui/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProjectShowcase } from "@/components/sections/work/ProjectShowcase";

export function Work() {
  return (
    <section id="work" className="pt-24 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl text-white font-geist tracking-tight font-light">
              What I build
            </h2>
            <p className="mt-4 text-xl text-gray-400 font-geist font-light">
              Production-ready SaaS, multi-tenant ERPs, conversion e-commerce &amp; design plugins
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {CAPABILITIES.map((pillar, idx) => (
            <Reveal key={pillar.id} delayMs={idx * 90}>
              <GlassCard hover className="group h-full p-8 hover:scale-[1.02]">
                <h3 className="text-2xl text-white mb-4 font-geist tracking-tight font-light">
                  {pillar.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6 font-geist text-sm sm:text-base">
                  {pillar.description}
                </p>
                <ul className="space-y-3 text-sm text-gray-300">
                  {pillar.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 font-geist">
                      <ArrowRight className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl lg:text-4xl text-white font-geist tracking-tight font-light">
                Selected Projects
              </h2>
              <p className="mt-2 text-sm text-gray-400 font-geist">
                Click any project card to explore its architecture, anti-fraud systems, and technical breakdown
              </p>
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex self-start sm:self-auto items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur text-white px-4 py-2 text-xs font-medium hover:bg-white/15 transition-all duration-300 font-geist"
            >
              View GitHub
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>

        <ProjectShowcase categories={PROJECT_CATEGORIES} projects={PROJECTS} />
      </div>
    </section>
  );
}
