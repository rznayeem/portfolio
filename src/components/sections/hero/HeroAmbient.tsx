"use client";

import React, { useEffect, useRef } from "react";
import Script from "next/script";

declare global {
  interface Window {
    UnicornStudio?: {
      init: () => void;
      isInitialized?: boolean;
    };
  }
}

export function HeroAmbient() {
  const spotlightRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const section = document.getElementById("heroSection");
    const spotlight = spotlightRef.current;
    if (!section || !spotlight) return;

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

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
      if (
        active ||
        Math.abs(targetX - currentX) > 0.5 ||
        Math.abs(targetY - currentY) > 0.5
      ) {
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

  return (
    <>
      {/* Animated Gradient Orbs Background */}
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

      {/* UnicornStudio Interactive WebGL 3D Wave Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-75">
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

      {/* Smooth Ambient Pointer Spotlight */}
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
    </>
  );
}
