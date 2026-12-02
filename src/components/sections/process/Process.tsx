import React from "react";
import { Search, PenTool, Rocket } from "lucide-react";
import { PROCESS_STEPS } from "@/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PROCESS_ICONS = {
  search: Search,
  "pen-tool": PenTool,
  rocket: Rocket,
} as const;

export function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden border-t border-white/10 pt-24 pb-24 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.12),_rgba(88,28,135,0.08)_45%,_rgba(0,0,0,1)_80%)]"
    >
      <div className="max-w-7xl lg:px-8 mx-auto pr-6 pl-6">
        <Reveal>
          <SectionHeading
            title="My"
            accentText="Process"
            gradientTitle
            className="mb-14"
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = PROCESS_ICONS[step.iconKey];
            return (
              <Reveal key={step.id} delayMs={idx * 90}>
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
