"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code, ShieldCheck, Puzzle } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import HalftoneReveal from "@/components/ui/HalftoneReveal";

export function About() {
  return (
    <section id="about" className="pt-24 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="relative mb-16 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-2 h-12 w-[26rem] sm:w-[35rem] rounded-full bg-gradient-to-r from-white/5 via-white/25 to-white/5 blur-2xl"
            />
            <h2 className="relative text-4xl lg:text-5xl text-white font-geist tracking-tight font-light">
              About <span className="text-white/80 font-geist tracking-tight font-light">Me</span>
            </h2>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="relative lg:p-12 bg-black/40 border-white/10 border rounded-[2rem] p-8 backdrop-blur-xl shadow-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-b from-white/10 to-transparent"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Left: Original Showcase Frame upgraded with Real Portrait + Real Highlight Cards */}
              <div className="relative space-y-6">
                <div className="rounded-3xl group p-3 transition-all duration-500 hover:bg-zinc-800/60 hover:shadow-xl bg-zinc-900/80 border-zinc-800 border shadow-2xl">
                  <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/10 h-[27rem] sm:h-[31rem] lg:h-[34rem] bg-[#100e16] cursor-crosshair">
                    {/* Instant SSR / non-WebGL2 fallback */}
                    <Image
                      src={PROFILE.aboutPortraitSrc}
                      alt={PROFILE.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 540px"
                      className="object-contain object-bottom pointer-events-none"
                    />
                    {/* WebGL2 Halftone Reveal Layer */}
                    <HalftoneReveal
                      src={PROFILE.aboutPortraitSrc}
                      mode="mono"
                      shape="dot"
                      cellSize={6}
                      angle={45}
                      inkColor="#f4f1ea"
                      paperColor="#100e16"
                      accentColor="#ff4f2a"
                      revealRadius={160}
                      dotScale={1}
                      contrast={1.15}
                      brightness={0}
                      invert={false}
                      roughness={0}
                      misregistration={0}
                      fit="contain"
                      alignY={1}
                      softness={0.6}
                      linger={1.2}
                      reverse={false}
                      wander={false}
                      clickBurst
                      intro
                      className="relative z-10 h-full w-full"
                    />
                    <div className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-full border border-white/15 bg-black/60 backdrop-blur-md px-3 py-1 text-[11px] font-geist text-gray-200">
                      Hover to reveal · Click for burst
                    </div>
                  </div>
                </div>

                {/* Replaces the 2 generic stock thumbnails with clean glass credential cards */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-5 shadow-lg hover:bg-white/10 transition-all duration-300">
                    <div className="text-xs text-emerald-400 uppercase tracking-wider font-geist">
                      Current Role
                    </div>
                    <div className="mt-2 text-lg font-medium text-white font-geist">
                      Olynex LLC
                    </div>
                    <div className="mt-1 text-xs text-gray-400 font-geist">
                      Full-Stack Dev · Aug 2024 – Present
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-5 shadow-lg hover:bg-white/10 transition-all duration-300">
                    <div className="text-xs text-emerald-400 uppercase tracking-wider font-geist">
                      Base &amp; Availability
                    </div>
                    <div className="mt-2 text-lg font-medium text-white font-geist">
                      Bogura, BD
                    </div>
                    <div className="mt-1 text-xs text-gray-400 font-geist">
                      UTC+6 · Open to Global Remote
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Original "Who I am" Editorial Card */}
              <div className="relative space-y-8">
                <div className="space-y-4">
                  <h3 className="text-2xl lg:text-3xl text-white font-geist tracking-tight font-light">
                    Who I am
                  </h3>
                  <div className="w-16 h-0.5 bg-gradient-to-r from-white/60 to-transparent" />
                </div>

                <div className="space-y-8">
                  <div className="rounded-2xl bg-white/10 border border-white/10 p-6 lg:p-8 text-gray-300 text-base lg:text-lg leading-relaxed hover:bg-white/[0.12] transition-colors duration-300">
                    <p className="font-geist mb-6">
                      I&apos;m <span className="text-white font-medium">{PROFILE.name}</span>, a
                      Full-Stack Software Engineer at{" "}
                      <span className="text-white">Olynex LLC</span> specializing in
                      scalable SaaS platforms, multi-tenant ERP architectures, and
                      high-conversion e-commerce systems.
                    </p>
                    <p className="font-geist mb-6">
                      Backed by a <span className="text-white">B.Sc. in Mathematics</span>,
                      I architect systems end to end—from{" "}
                      <span className="text-white">Next.js 16, React 19 &amp; visual editors</span>{" "}
                      to{" "}
                      <span className="text-white">
                        NestJS 11, Express 5, PostgreSQL/Prisma, MongoDB, Redis &amp; BullMQ
                      </span>{" "}
                      worker clusters.
                    </p>
                    <p className="font-geist">
                      Beyond web apps, I engineer anti-fraud checkout shields, multi-courier
                      dispatch engines, AI image-embedding search, and native{" "}
                      <span className="text-white">Figma, Adobe, Canva &amp; Webflow plugins</span>{" "}
                      that drive measurable business growth.
                    </p>
                  </div>

                  <ul className="space-y-4 text-gray-300">
                    <li className="flex items-start gap-4 group">
                      <span className="inline-flex items-center justify-center w-10 h-10 bg-white/20 border-white/30 border rounded-xl shrink-0 group-hover:bg-white/25 transition-colors duration-300">
                        <Code className="w-5 h-5 text-white" />
                      </span>
                      <div className="flex-1 pt-1">
                        <span className="text-sm lg:text-base font-medium font-geist">
                          End-to-end systems architect — monorepos, ledgers &amp; async queues
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-4 group">
                      <span className="inline-flex items-center justify-center w-10 h-10 bg-white/20 border-white/30 border rounded-xl shrink-0 group-hover:bg-white/25 transition-colors duration-300">
                        <ShieldCheck className="w-5 h-5 text-white" />
                      </span>
                      <div className="flex-1 pt-1">
                        <span className="text-sm lg:text-base font-medium font-geist">
                          Security &amp; conversion focused — anti-fraud shields, RBAC &amp; encrypted vaults
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-4 group">
                      <span className="inline-flex items-center justify-center w-10 h-10 bg-white/20 border-white/30 border rounded-xl shrink-0 group-hover:bg-white/25 transition-colors duration-300">
                        <Puzzle className="w-5 h-5 text-white" />
                      </span>
                      <div className="flex-1 pt-1">
                        <span className="text-sm lg:text-base font-medium font-geist">
                          Cross-platform builder — Figma, Adobe, Canva, Webflow &amp; npm ecosystems
                        </span>
                      </div>
                    </li>
                  </ul>

                  <div className="flex justify-start pt-4">
                    <Link
                      href="#contact"
                      className="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm lg:text-base font-medium text-white hover:bg-white/15 hover:scale-105 transition-all duration-300 font-geist shadow-lg"
                    >
                      Let’s work together
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-white/10"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
