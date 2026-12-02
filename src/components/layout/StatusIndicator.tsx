"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";

export function StatusIndicator() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollProgress(Math.min(window.scrollY / maxScroll, 1));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Gentle breathing float clamped to ±24px so it never flies off-screen
  const offsetY = Math.sin(scrollProgress * Math.PI) * -18;
  const glowIntensity = Math.sin(scrollProgress * Math.PI) * 0.25;

  return (
    <div
      id="statusIndicator"
      className="fixed left-8 top-1/2 z-40 hidden 2xl:block transition-transform duration-500 ease-out rounded-full"
      style={{
        transform: `translateY(calc(-50% + ${offsetY}px))`,
        filter: `drop-shadow(0 0 ${1.1 + glowIntensity}rem rgba(34, 197, 94, ${0.25 + glowIntensity}))`,
      }}
    >
      <button
        type="button"
        onClick={() =>
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
        }
        className="inline-flex gap-3 hover:shadow-green-500/20 transition-all duration-500 group cursor-pointer relative overflow-hidden bg-black/30 border-white/25 hover:border-white/40 border rounded-full py-3 px-5 shadow-2xl backdrop-blur-3xl items-center"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.11), rgba(255,255,255,0.04))",
        }}
      >
        <div className="relative flex items-center gap-3">
          <div className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400 shadow-lg animate-pulse-glow" />
          </div>
          <span className="text-xs font-semibold bg-gradient-to-r from-green-400 via-white to-gray-300 bg-clip-text text-transparent whitespace-nowrap tracking-wide font-geist">
            Available for projects
          </span>
          <div className="transform transition-transform duration-300 group-hover:translate-y-0.5">
            <ArrowDown className="w-3.5 h-3.5 text-green-400" />
          </div>
        </div>
      </button>
      <div className="absolute top-1/2 -left-8 w-6 h-px bg-gradient-to-l from-white/30 to-transparent -translate-y-1/2" />
    </div>
  );
}
