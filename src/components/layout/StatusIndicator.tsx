"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";

export function StatusIndicator() {
  const [isVisible, setIsVisible] = useState(false);
  const [style, setStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const scrollProgress = Math.min(scrollY / (document.documentElement.scrollHeight - window.innerHeight), 1);
      
      if (scrollY > 100) {
        const translateY = -scrollY * 0.1;
        const scale = Math.max(0.9, 1 - scrollProgress * 0.1);
        const glowIntensity = Math.sin(scrollProgress * Math.PI) * 0.3;
        
        setStyle({
          transform: `translateY(calc(-50% + ${translateY}px)) scale(${scale})`,
          filter: `drop-shadow(0 0 ${1.25 + glowIntensity * 1.25}rem rgba(34, 197, 94, ${0.3 + glowIntensity}))`,
          opacity: 1
        });
      } else {
        setStyle({
          transform: 'translateY(-50%) scale(1)',
          filter: 'drop-shadow(0 0 1.25rem rgba(34, 197, 94, 0.3))',
          opacity: 1
        });
      }
      setIsVisible(true);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      id="statusIndicator" 
      className={`fixed left-8 top-1/2 -translate-y-1/2 z-50 hidden xl:block transition-all duration-700 ease-out rounded-full shadow-2xl backdrop-blur-3xl ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      style={style}
    >
      <div className="inline-flex gap-3 hover:shadow-green-500/20 transition-all duration-500 group cursor-pointer relative overflow-hidden bg-black/20 border-white/30 border rounded-full pt-3 pr-6 pb-3 pl-6 shadow-2xl backdrop-blur-3xl items-center" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))', backdropFilter: 'blur(2rem)', WebkitBackdropFilter: 'blur(2rem)' }} onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
        <div className="absolute inset-0 opacity-50 bg-gradient-to-br from-white/20 via-transparent to-black/20 rounded-full"></div>
        <div className="absolute inset-[0.0625rem] opacity-30 bg-gradient-to-br from-white/10 to-transparent rounded-full shadow backdrop-blur-none"></div>
        <div className="relative flex items-center gap-3">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400 shadow-lg animate-pulse-glow"></span>
          </div>
          <span className="text-sm font-semibold bg-gradient-to-r from-green-400 via-white to-gray-300 bg-clip-text text-transparent whitespace-nowrap tracking-wide font-geist">
            Available for freelance
          </span>
          <div className="transform transition-transform duration-300 group-hover:translate-x-1">
            <ArrowDown className="w-4 h-4 text-green-400" />
          </div>
        </div>
      </div>
      <div className="absolute top-1/2 -left-8 w-6 h-px bg-gradient-to-l from-white/30 to-transparent transform -translate-y-1/2"></div>
    </div>
  );
}
