"use client";

import React from "react";
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE, EDUCATION } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  return (
    <section id="experience" className="pt-24 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Signature centered heading with soft white glow */}
        <Reveal>
          <div className="relative mb-16 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-2 h-12 w-[26rem] sm:w-[35rem] rounded-full bg-gradient-to-r from-white/5 via-white/25 to-white/5 blur-2xl"
            />
            <h2 className="relative text-4xl lg:text-5xl text-white font-geist tracking-tight font-light">
              Experience &amp; <span className="text-white/75">Education</span>
            </h2>
            <p className="mt-4 text-lg text-gray-400 font-geist font-light">
              Production engineering impact and mathematical foundation
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Experience Frosted Glass Card */}
          <div className="lg:col-span-8">
            {EXPERIENCE.map((exp) => (
              <Reveal key={exp.company}>
                <div className="relative rounded-[2rem] bg-black/40 border border-white/10 p-8 lg:p-10 backdrop-blur-xl shadow-2xl">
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
                        <div
                          key={item.title}
                          className="rounded-2xl bg-white/5 border border-white/10 p-5 hover:bg-white/[0.08] transition-colors duration-300"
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
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Education Cards */}
          <div className="lg:col-span-4 space-y-6">
            {EDUCATION.map((edu, idx) => (
              <Reveal key={edu.institution} delayMs={idx * 100}>
                <div className="rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 p-7 hover:from-white/15 hover:to-white/10 transition-all duration-500">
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
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
