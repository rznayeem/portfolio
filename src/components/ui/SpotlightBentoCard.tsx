"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface SpotlightBentoCardProps {
  title: string;
  eyebrow: string;
  skills: string[];
  icon: React.ReactNode;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  onTogglePin: () => void;
  gridRef: React.RefObject<HTMLDivElement | null>;
}

export function SpotlightBentoCard({
  title,
  eyebrow,
  skills,
  icon,
  isActive,
  onActivate,
  onDeactivate,
  onTogglePin,
  gridRef,
}: SpotlightBentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const borderGlowRef = useRef<HTMLDivElement>(null);
  const innerGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const tilt = tiltRef.current;
    const grid = gridRef.current;
    if (!card || !tilt) return;

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;
    let insideCard = false;
    let rafId = 0;

    const tickTilt = () => {
      if (reducedMotion) return;
      const ease = insideCard ? 0.14 : 0.08;
      currentRx += (targetRx - currentRx) * ease;
      currentRy += (targetRy - currentRy) * ease;

      const scale = insideCard ? 1.012 : 1;
      tilt.style.transform = `perspective(1000px) rotateX(${currentRx.toFixed(
        2
      )}deg) rotateY(${currentRy.toFixed(2)}deg) scale3d(${scale}, ${scale}, 1)`;

      if (
        insideCard ||
        Math.abs(targetRx - currentRx) > 0.03 ||
        Math.abs(targetRy - currentRy) > 0.03
      ) {
        rafId = requestAnimationFrame(tickTilt);
      } else {
        tilt.style.transform =
          "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
        rafId = 0;
      }
    };

    // Update proximity spotlight coordinates without React re-renders
    const updateProximity = (clientX: number, clientY: number, active: boolean) => {
      const rect = card.getBoundingClientRect();
      const lx = clientX - rect.left;
      const ly = clientY - rect.top;

      if (borderGlowRef.current) {
        borderGlowRef.current.style.setProperty("--mx", `${lx}px`);
        borderGlowRef.current.style.setProperty("--my", `${ly}px`);
        borderGlowRef.current.style.opacity = active ? "1" : "0";
      }
      if (innerGlowRef.current) {
        innerGlowRef.current.style.setProperty("--mx", `${lx}px`);
        innerGlowRef.current.style.setProperty("--my", `${ly}px`);
      }
    };

    const onGridMove = (e: PointerEvent) => {
      updateProximity(e.clientX, e.clientY, true);
    };

    const onGridLeave = () => {
      if (borderGlowRef.current) {
        borderGlowRef.current.style.opacity = "0";
      }
    };

    const onCardMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      targetRx = (0.5 - ny) * 10; // ±5deg max tilt
      targetRy = (nx - 0.5) * 10;
      if (!insideCard) {
        insideCard = true;
        if (innerGlowRef.current) innerGlowRef.current.style.opacity = "1";
      }
      if (!rafId && !reducedMotion) rafId = requestAnimationFrame(tickTilt);
    };

    const onCardLeave = () => {
      insideCard = false;
      targetRx = 0;
      targetRy = 0;
      if (innerGlowRef.current) innerGlowRef.current.style.opacity = "0";
      if (!rafId && !reducedMotion) rafId = requestAnimationFrame(tickTilt);
    };

    const listenGrid = grid ?? card;
    listenGrid.addEventListener("pointermove", onGridMove, { passive: true });
    listenGrid.addEventListener("pointerleave", onGridLeave, { passive: true });
    card.addEventListener("pointermove", onCardMove, { passive: true });
    card.addEventListener("pointerleave", onCardLeave, { passive: true });
    card.addEventListener("pointercancel", onCardLeave, { passive: true });

    return () => {
      listenGrid.removeEventListener("pointermove", onGridMove);
      listenGrid.removeEventListener("pointerleave", onGridLeave);
      card.removeEventListener("pointermove", onCardMove);
      card.removeEventListener("pointerleave", onCardLeave);
      card.removeEventListener("pointercancel", onCardLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [gridRef]);

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      onPointerEnter={onActivate}
      onPointerLeave={onDeactivate}
      onFocus={onActivate}
      onBlur={onDeactivate}
      onClick={onTogglePin}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onTogglePin();
        }
      }}
      className="group relative h-full cursor-pointer focus:outline-none"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        ref={tiltRef}
        className={cn(
          "relative h-full rounded-3xl border bg-gradient-to-b p-6 backdrop-blur-xl transition-colors duration-300 will-change-transform flex flex-col justify-between overflow-hidden",
          isActive
            ? "border-emerald-400/45 from-white/[0.11] to-emerald-500/[0.06] shadow-[0_20px_50px_-15px_rgba(34,197,94,0.28)]"
            : "border-white/10 from-white/[0.08] to-white/[0.03] shadow-xl"
        )}
        style={{
          transform:
            "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
        }}
      >
        {/* MagicBento proximity-aware glowing 1px border ring */}
        <div
          ref={borderGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl p-px opacity-0 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(280px circle at var(--mx, -999px) var(--my, -999px), rgba(34,197,94,0.65), rgba(255,255,255,0.25) 45%, transparent 72%)",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />

        {/* Interior frosted spotlight glow */}
        <div
          ref={innerGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(260px circle at var(--mx, -999px) var(--my, -999px), rgba(34,197,94,0.12), rgba(99,102,241,0.05) 45%, transparent 72%)",
          }}
        />

        <div className="relative z-10">
          {/* Top header row */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "inline-flex h-10 w-10 items-center justify-center rounded-2xl border transition-colors",
                  isActive
                    ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-300"
                    : "bg-white/10 border-white/15 text-gray-200 group-hover:text-emerald-300 group-hover:border-white/25"
                )}
              >
                {icon}
              </span>
              <span className="text-[11px] font-mono tracking-widest text-gray-400">
                {eyebrow}
              </span>
            </div>

            <span
              className={cn(
                "rounded-full border px-2.5 py-0.5 text-[11px] font-mono transition-colors",
                isActive
                  ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                  : "border-white/10 bg-white/5 text-gray-400"
              )}
            >
              {skills.length}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-light tracking-tight text-white font-geist mb-4">
            {title}
          </h3>
        </div>

        {/* Frosted glass skill tags */}
        <div className="relative z-10 flex flex-wrap gap-1.5">
          {skills.map((skill) => (
            <span
              key={skill}
              className={cn(
                "rounded-xl border px-2.5 py-1 text-xs font-geist transition-colors",
                isActive
                  ? "border-emerald-400/25 bg-black/55 text-gray-100"
                  : "border-white/10 bg-black/45 text-gray-300 group-hover:border-white/20"
              )}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
