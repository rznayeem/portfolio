"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Script from "next/script";
import { Calendar, Github } from "lucide-react";
import { ShinyButton } from "@/components/ui/ShinyButton";
import { InteractivePortrait } from "@/components/ui/InteractivePortrait";
import { PROFILE } from "@/data/portfolio";

declare global {
  interface Window {
    UnicornStudio?: {
      init: () => void;
    };
  }
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  // Ensure UnicornStudio 3D wave initializes reliably on initial load, route navigation, and Fast Refresh
  useEffect(() => {
    const initUnicorn = () => {
      if (typeof window !== "undefined" && window.UnicornStudio) {
        try {
          window.UnicornStudio.init();
        } catch {
          // Ignore duplicate initialization warnings
        }
      }
    };

    initUnicorn();
    const timer = window.setTimeout(initUnicorn, 400);
    return () => window.clearTimeout(timer);
  }, []);

  // Smooth, subtle interactive radial spotlight that keeps the native pointer crisp & usable
  useEffect(() => {
    const section = sectionRef.current;
    const spotlight = spotlightRef.current;
    if (!section || !spotlight) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let active = false;
    let rafId = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      spotlight.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
      if (active || Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const handleMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      if (!active) {
        active = true;
        currentX = targetX;
        currentY = targetY;
        spotlight.style.opacity = "1";
      }
      if (!rafId) rafId = requestAnimationFrame(animate);
    };

    const handleLeave = () => {
      active = false;
      spotlight.style.opacity = "0";
    };

    section.addEventListener("mousemove", handleMove, { passive: true });
    section.addEventListener("mouseleave", handleLeave);

    return () => {
      section.removeEventListener("mousemove", handleMove);
      section.removeEventListener("mouseleave", handleLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const headlineChars = PROFILE.name.split("");

  return (
    <section
      ref={sectionRef}
      id="heroSection"
      className="relative lg:pt-40 lg:pb-28 overflow-hidden pt-32 pb-20"
    >
      {/* Original Animated Gradient Orbs Background */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-blue-600/30 blur-3xl opacity-80 animate-hero-orbit" />
        <div
          className="absolute top-1/2 -right-32 h-96 w-96 rounded-full bg-purple-600/25 blur-3xl opacity-60 animate-hero-orbit"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="absolute bottom-0 left-1/2 h-72 w-72 rounded-full bg-indigo-600/30 blur-3xl opacity-60 animate-hero-orbit"
          style={{ animationDelay: "6s" }}
        />
      </div>

      {/* Original UnicornStudio interactive WebGL 3D wave background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-75"
      >
        <div
          data-us-project="p7Ff6pfTrb5Gs59C7nLC"
          className="absolute w-full h-full left-0 top-0"
        />
      </div>
      <Script
        src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js"
        strategy="afterInteractive"
        onLoad={() => {
          if (window.UnicornStudio) {
            window.UnicornStudio.init();
          }
        }}
      />

      {/* Refined ambient pointer spotlight (replaces distracting cursor:none invert circle) */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-[1] h-[480px] w-[480px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform hidden md:block"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 197, 94, 0.14) 0%, rgba(99, 102, 241, 0.08) 38%, transparent 70%)",
          filter: "blur(24px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          {/* Real Portrait Avatar styled cleanly into the original circular frame */}
          <div
            className="mb-8 flex justify-center opacity-0 animate-scale-in"
            style={{ animationDelay: "0.25s" }}
          >
            <div className="relative group">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-tr from-emerald-500/30 via-blue-500/20 to-purple-500/30 blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"
              />
              <div className="relative h-36 w-36 lg:h-44 lg:w-44 rounded-full ring-4 ring-white/20 shadow-2xl">
                <InteractivePortrait
                  src={PROFILE.portraitSrc}
                  alt={PROFILE.name}
                  variant="avatar"
                  className="h-36 w-36 lg:h-44 lg:w-44 rounded-full"
                />
              </div>
              <div className="pointer-events-none absolute -bottom-1 -right-1 z-20 rounded-full bg-emerald-500 text-black text-xs font-semibold px-2.5 py-1 shadow-lg font-geist">
                Full Stack
              </div>
            </div>
          </div>

          {/* Smooth React-native staggered headline reveal (React 19 StrictMode safe) */}
          <div className="opacity-0 animate-fade-in" style={{ animationDelay: "0.35s" }}>
            <h1 className="lg:text-7xl xl:text-8xl text-4xl sm:text-5xl font-bold text-white tracking-tight font-geist leading-[1.08]">
              {headlineChars.map((char, index) => (
                <span
                  key={index}
                  className="letter-reveal"
                  style={{
                    animationDelay: `${0.35 + index * 0.025}s`,
                    marginRight: char === " " ? "0.3em" : undefined,
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </h1>
          </div>

          <div
            className="opacity-0 animate-slide-up"
            style={{ animationDelay: "0.75s" }}
          >
            <p className="mt-5 max-w-3xl mx-auto text-base sm:text-lg lg:text-xl text-emerald-400 font-geist tracking-tight">
              {PROFILE.title} · Next.js · NestJS · TypeScript · Multi-Tenant SaaS &amp; Plugins
            </p>
            <p className="mt-4 max-w-3xl mx-auto text-lg sm:text-xl lg:text-2xl text-gray-300 leading-relaxed font-geist tracking-tight font-light">
              {PROFILE.tagline}
            </p>
          </div>

          <div
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 opacity-0 animate-slide-up"
            style={{ animationDelay: "0.95s" }}
          >
            <Link href="#work" className="inline-flex w-full sm:w-auto">
              <ShinyButton
                text="View featured projects"
                className="group h-12 w-full sm:w-auto px-7 py-0 text-sm font-medium justify-center whitespace-nowrap"
              />
            </Link>
            <Link
              href="#contact"
              className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/10 backdrop-blur text-white px-7 text-sm font-medium hover:bg-white/15 transition-all duration-300 hover:-translate-y-0.5 font-geist whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              Let’s talk
            </Link>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/5 backdrop-blur text-gray-200 hover:text-white px-7 text-sm font-medium hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5 font-geist whitespace-nowrap"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </div>

          {/* Real Impact Metrics Row (original minimal style) */}
          <div
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto opacity-0 animate-fade-in"
            style={{ animationDelay: "1.15s" }}
          >
            {PROFILE.heroStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl lg:text-3xl text-white font-geist tracking-tight font-light">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-gray-400 mt-1 font-geist">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
