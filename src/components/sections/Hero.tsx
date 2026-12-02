"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { Calendar } from "lucide-react";
import { ShinyButton } from "@/components/ui/ShinyButton";

declare global {
  interface Window {
    UnicornStudio: {
      init: () => void;
    };
  }
}

export function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (headlineRef.current) {
      const text = headlineRef.current.textContent || "";
      headlineRef.current.innerHTML = "";
      const letters = text.split("").map((char, index) => {
        const span = document.createElement("span");
        span.textContent = char;
        span.className = "letter-animated";
        if (char === " ") span.style.marginRight = "0.5rem";
        setTimeout(() => {
          span.classList.add("animate");
        }, 800 + index * 40);
        return span;
      });
      letters.forEach((letter) => headlineRef.current?.appendChild(letter));
    }
  }, []);

  useEffect(() => {
    const heroSection = document.getElementById('heroSection');
    const body = document.body;
    let isInHero = false;

    const handleMouseEnter = () => {
      isInHero = true;
      body.classList.add('cursor-invert-active');
      body.style.cursor = 'none';
    };

    const handleMouseLeave = () => {
      isInHero = false;
      body.classList.remove('cursor-invert-active');
      body.style.cursor = 'auto';
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isInHero) return;
      const x = e.clientX;
      const y = e.clientY;
      document.documentElement.style.setProperty('--cursor-x', x + 'px');
      document.documentElement.style.setProperty('--cursor-y', y + 'px');
    };

    if (heroSection) {
      heroSection.addEventListener('mouseenter', handleMouseEnter);
      heroSection.addEventListener('mouseleave', handleMouseLeave);
      heroSection.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (heroSection) {
        heroSection.removeEventListener('mouseenter', handleMouseEnter);
        heroSection.removeEventListener('mouseleave', handleMouseLeave);
        heroSection.removeEventListener('mousemove', handleMouseMove);
      }
      // Cleanup cursor state
      body.classList.remove('cursor-invert-active');
      body.style.cursor = 'auto';
    };
  }, []);

  return (
    <section id="heroSection" className="relative lg:pt-40 lg:pb-28 overflow-hidden cursor-invert-mask pt-32 pb-20">
      {/* Animated Gradient background (hero) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-blue-600/30 blur-3xl opacity-80 animate-hero-orbit"></div>
        <div className="absolute top-1/2 -right-32 h-96 w-96 rounded-full bg-purple-600/25 blur-3xl opacity-60 animate-hero-orbit" style={{ animationDelay: "3s" }}></div>
        <div className="absolute bottom-0 left-1/2 h-72 w-72 rounded-full bg-indigo-600/30 blur-3xl opacity-60 animate-hero-orbit" style={{ animationDelay: "6s" }}></div>
      </div>

      {/* UnicornStudio interactive background embed */}
      <div className="absolute inset-0 -z-10 opacity-60">
        <div data-us-project="p7Ff6pfTrb5Gs59C7nLC" className="absolute w-full h-full left-0 top-0 -z-10"></div>
      </div>
      <Script
        src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js"
        onLoad={() => {
          if (window.UnicornStudio) {
            window.UnicornStudio.init();
          }
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-8 flex justify-center opacity-0 animate-scale-in" style={{ animationDelay: "0.8s" }}>
            <div className="relative" style={{ transform: "scale(1)", transition: "transform 0.1s ease-out" }}>
              <Image
                alt="MD Zannatun Nayeem"
                className="h-32 w-32 lg:h-40 lg:w-40 rounded-full object-cover ring-4 ring-white/20 shadow-2xl transition-all duration-300"
                src="https://avatars.githubusercontent.com/u/00000000?v=4"
                width={160}
                height={160}
                unoptimized // Using external URL for now
              />
              <div className="absolute -bottom-1 -right-1 rounded-full bg-emerald-500 text-black text-xs font-medium px-2 py-1 font-geist">
                Full Stack
              </div>
            </div>
          </div>

          <div className="opacity-0 animate-slide-up" style={{ animationDelay: "1s" }}>
            <h1 ref={headlineRef} id="heroHeadline" className="lg:text-7xl xl:text-8xl text-5xl font-bold text-white tracking-tight font-geist">
              MD Zannatun Nayeem
            </h1>
          </div>
          
          <div className="opacity-0 animate-slide-up" style={{ animationDelay: "1.2s" }}>
            <p className="mt-4 max-w-2xl mx-auto text-lg lg:text-xl text-emerald-400 font-geist tracking-tight">
              Full Stack Developer · JavaScript / TypeScript · Next.js · Node.js
            </p>
            <p className="mt-4 max-w-3xl mx-auto text-xl lg:text-2xl text-gray-300 leading-relaxed font-geist tracking-tight font-light">
              I build fast, scalable, and delightful web applications from pixel‑perfect front‑ends to robust back‑end APIs.
            </p>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-slide-up" style={{ animationDelay: "1.4s" }}>
            <Link href="#work" className="inline-flex">
              <ShinyButton text="View featured projects" />
            </Link>
            <Link href="#contact" className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 backdrop-blur text-white px-8 py-4 text-base font-medium hover:bg-white/15 transition-all duration-300 hover:scale-105 font-geist">
              <Calendar className="w-5 h-5" />
              Book a call
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto opacity-0 animate-fade-in" style={{ animationDelay: "1.6s" }}>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl text-white font-geist tracking-tight font-light">5+</div>
              <div className="text-sm text-gray-400 mt-1 font-geist">Years coding</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl text-white font-geist tracking-tight font-light">20+</div>
              <div className="text-sm text-gray-400 mt-1 font-geist">Projects shipped</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl text-white font-geist tracking-tight font-light">Full‑stack</div>
              <div className="text-sm text-gray-400 mt-1 font-geist">End‑to‑end</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
