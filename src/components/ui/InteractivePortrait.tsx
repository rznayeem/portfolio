"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import type { DitherVeilProps } from "@/components/ui/DitherVeil";
import { cn } from "@/lib/utils";

const DitherVeil = dynamic(() => import("@/components/ui/DitherVeil"), {
  ssr: false,
});

interface InteractivePortraitProps extends Partial<DitherVeilProps> {
  src: string;
  alt: string;
  variant: "avatar" | "card";
  className?: string;
}

export function InteractivePortrait({
  src,
  alt,
  variant,
  className,
  ...ditherOverrides
}: InteractivePortraitProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const tiltEl = tiltRef.current;
    const glareEl = glareRef.current;
    if (!wrapper || !tiltEl) return;

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const maxDeg = variant === "avatar" ? 10 : 8;
    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;
    let targetGx = 50;
    let targetGy = 50;
    let currentGx = 50;
    let currentGy = 50;
    let inside = false;
    let rafId = 0;

    const tick = () => {
      const ease = inside ? 0.14 : 0.09;
      currentRx += (targetRx - currentRx) * ease;
      currentRy += (targetRy - currentRy) * ease;
      currentGx += (targetGx - currentGx) * ease;
      currentGy += (targetGy - currentGy) * ease;

      const scale = inside ? (variant === "avatar" ? 1.02 : 1.015) : 1;
      tiltEl.style.transform = `perspective(1000px) rotateX(${currentRx.toFixed(
        2
      )}deg) rotateY(${currentRy.toFixed(2)}deg) scale3d(${scale}, ${scale}, 1)`;

      if (glareEl) {
        glareEl.style.opacity = inside ? "1" : "0";
        glareEl.style.background = `radial-gradient(circle at ${currentGx.toFixed(
          1
        )}% ${currentGy.toFixed(
          1
        )}%, rgba(255,255,255,0.18) 0%, rgba(34,197,94,0.08) 28%, transparent 65%)`;
      }

      if (
        inside ||
        Math.abs(targetRx - currentRx) > 0.04 ||
        Math.abs(targetRy - currentRy) > 0.04
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        tiltEl.style.transform =
          "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = wrapper.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      targetRx = (0.5 - ny) * maxDeg * 2;
      targetRy = (nx - 0.5) * maxDeg * 2;
      targetGx = nx * 100;
      targetGy = ny * 100;
      if (!inside) {
        inside = true;
        setInteracted(true);
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerLeave = () => {
      inside = false;
      targetRx = 0;
      targetRy = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    wrapper.addEventListener("pointermove", onPointerMove, { passive: true });
    wrapper.addEventListener("pointerleave", onPointerLeave, { passive: true });
    wrapper.addEventListener("pointercancel", onPointerLeave, { passive: true });

    return () => {
      wrapper.removeEventListener("pointermove", onPointerMove);
      wrapper.removeEventListener("pointerleave", onPointerLeave);
      wrapper.removeEventListener("pointercancel", onPointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [variant]);

  const ditherPreset: DitherVeilProps =
    variant === "avatar"
      ? {
          pattern: "floyd",
          pixelSize: 1.5,
          palette: "duotone",
          levels: 2,
          contrast: 1.15,
          brightness: 0,
          inkColor: "#0a0c10",
          paperColor: "#f4f1ea",
          revealRadius: 56,
          softness: 0.65,
          linger: 0.85,
          fit: "cover",
          alignY: 0.04,
          rimColor: "#22c55e",
          rim: 0.14,
          reverse: false,
          wander: false,
          clickBurst: true,
        }
      : {
          pattern: "floyd",
          pixelSize: 2,
          palette: "duotone",
          levels: 2,
          contrast: 1.15,
          brightness: 0,
          inkColor: "#0a0c10",
          paperColor: "#f4f1ea",
          revealRadius: 150,
          softness: 0.6,
          linger: 0.95,
          fit: "contain",
          alignY: 1,
          rimColor: "#22c55e",
          rim: 0.12,
          reverse: false,
          wander: false,
          clickBurst: true,
        };

  return (
    <div
      ref={wrapperRef}
      className={cn("relative select-none cursor-crosshair", className)}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        ref={tiltRef}
        className={cn(
          "relative w-full h-full overflow-hidden will-change-transform bg-[#0a0c10]",
          variant === "avatar" ? "rounded-full" : "rounded-2xl"
        )}
        style={{
          transform:
            "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
        }}
      >
        {/* Instant SSR / non-WebGL2 fallback portrait behind WebGL canvas */}
        <Image
          src={src}
          alt={alt}
          fill
          priority={variant === "avatar"}
          sizes={
            variant === "avatar"
              ? "(max-width: 1024px) 144px, 176px"
              : "(max-width: 1024px) 100vw, 540px"
          }
          className={cn(
            "pointer-events-none",
            variant === "avatar"
              ? "object-cover object-top"
              : "object-contain object-bottom pt-6"
          )}
        />

        {/* Interactive WebGL2 Floyd-Steinberg DitherVeil Layer */}
        <div className="relative z-10 w-full h-full">
          <DitherVeil
            src={src}
            eventTargetRef={wrapperRef}
            {...ditherPreset}
            {...ditherOverrides}
          />
        </div>

        {/* Dynamic 3D Specular Glass Glare */}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 mix-blend-screen"
        />

        {/* Subtle interactive micro-hint on About showcase card */}
        {variant === "card" && (
          <div
            className={cn(
              "pointer-events-none absolute bottom-3 left-3 z-30 rounded-full border border-white/15 bg-black/55 backdrop-blur-md px-3 py-1 text-[11px] font-geist text-gray-200 transition-opacity duration-500",
              interacted ? "opacity-45" : "opacity-90"
            )}
          >
            Hover to reveal · Click for burst
          </div>
        )}
      </div>
    </div>
  );
}
