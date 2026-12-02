import React from "react";
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE, EDUCATION } from "@/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

export function Experience() {
  return (
    <section id="experience" className="pt-24 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            title="Experience &"
            accentText="Education"
            subtitle="Production engineering impact and mathematical foundation"
            className="mb-16"
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            {EXPERIENCE.map((exp) => (
              <Reveal key={exp.company}>
                <GlassCard variant="elevated" className="p-8 lg:p-10">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-b from-white/10 to-transparent"
                  />

                  <div className="relative">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                      <div className="flex items-center gap-4">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 border border-white/20 text-white">
                          <Briefcase className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-2xl text-white font-geist tracking-tight font-light">
                            {exp.role}
                          </h3>
                          <p className="text-sm text-emerald-400 font-geist">
                            {exp.company}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap sm:flex-col sm:items-end gap-1.5 text-xs text-gray-400 font-geist">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-gray-200">
                          <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <p className="mt-6 text-gray-300 leading-relaxed font-geist">
                      {exp.summary}
                    </p>

                    <div className="mt-6 space-y-4">
                      {exp.achievements.map((item) => (
                        <GlassCard
                          key={item.title}
                          variant="panel"
                          hover
                          className="p-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                            <h4 className="text-base font-medium text-white font-geist">
                              {item.title}
                            </h4>
                            {item.metric && (
                              <span className="rounded-full bg-emerald-500/15 border border-emerald-400/25 px-3 py-0.5 text-xs text-emerald-300 font-geist">
                                {item.metric}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-400 leading-relaxed font-geist">
                            {item.detail}
                          </p>
                        </GlassCard>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-4 space-y-6">
            {EDUCATION.map((edu, idx) => (
              <Reveal key={edu.institution} delayMs={idx * 100}>
                <GlassCard hover className="p-7">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 border border-white/20 text-white mb-4">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div className="text-xs text-emerald-400 font-geist mb-1">
                    {edu.period}
                  </div>
                  <h3 className="text-xl text-white font-geist tracking-tight font-light">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-gray-200 font-geist">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5 font-geist">
                    {edu.location}
                  </p>
                  <p className="mt-4 pt-4 border-t border-white/10 text-sm text-gray-400 leading-relaxed font-geist">
                    {edu.details}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
