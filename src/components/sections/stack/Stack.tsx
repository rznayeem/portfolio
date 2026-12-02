import React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StackInteractive } from "@/components/sections/stack/StackInteractive";

export function Stack() {
  return (
    <section
      id="stack"
      className="relative border-y border-white/10 pt-24 pb-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 h-48 w-[44rem] rounded-full bg-gradient-to-r from-emerald-500/[0.07] via-indigo-500/[0.08] to-purple-500/[0.07] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Tech Stack & Ecosystem"
            title="Specialized in modern JavaScript ecosystems"
            subtitle={
              <span className="block text-white/65">
                multi-tenant backends, anti-fraud commerce &amp; creative plugins
              </span>
            }
            className="mb-12"
          />
        </Reveal>

        <StackInteractive />
      </div>
    </section>
  );
}
