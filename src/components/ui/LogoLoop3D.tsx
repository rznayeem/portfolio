"use client";

import React, { useEffect, useRef } from "react";
import {
  Layers,
  Cpu,
  Database,
  Server,
  Zap,
  Boxes,
  Cloud,
  Container,
  CreditCard,
  Shield,
  Sparkles,
  Radio,
  KeyRound,
  Puzzle,
  Package,
  Palette,
  Workflow,
  Terminal,
  Code2,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface LogoLoopItem {
  name: string;
  group: string;
  iconKey: string;
  accent?: string;
}

export interface LogoLoopRow {
  items: LogoLoopItem[];
  direction: "left" | "right";
  baseSpeed: number;
}

interface LogoLoop3DProps {
  rows: LogoLoopRow[];
  activeGroup: string | null;
}

const ICON_MAP: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  layers: Layers,
  cpu: Cpu,
  database: Database,
  server: Server,
  zap: Zap,
  boxes: Boxes,
  cloud: Cloud,
  container: Container,
  credit: CreditCard,
  shield: Shield,
  sparkles: Sparkles,
  radio: Radio,
  key: KeyRound,
  puzzle: Puzzle,
  package: Package,
  palette: Palette,
  workflow: Workflow,
  terminal: Terminal,
  code: Code2,
  globe: Globe,
};

function LogoPill({
  item,
  activeGroup,
}: {
  item: LogoLoopItem;
  activeGroup: string | null;
}) {
  const Icon = ICON_MAP[item.iconKey] || Code2;
  const isHighlighted = activeGroup !== null && item.group === activeGroup;
  const isDimmed = activeGroup !== null && item.group !== activeGroup;

  return (
    <div
      className={cn(
        "group/pill inline-flex items-center gap-2.5 rounded-2xl border px-3.5 py-2 backdrop-blur-xl transition-all duration-300 select-none whitespace-nowrap",
        isHighlighted
          ? "border-emerald-400/50 bg-emerald-500/15 text-white shadow-[0_0_24px_rgba(34,197,94,0.22)]"
          : "border-white/15 bg-white/[0.06] text-gray-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.12] hover:text-white",
        isDimmed && "opacity-45"
      )}
    >
      <span
        className={cn(
          "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors",
          isHighlighted
            ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-300"
            : "bg-white/10 border-white/15 text-gray-300 group-hover/pill:text-emerald-300 group-hover/pill:border-emerald-400/30"
        )}
      >
        <Icon className="w-3.5 h-3.5" />
      </span>
      <span className="text-xs sm:text-sm font-medium tracking-tight font-geist">
        {item.name}
      </span>
    </div>
  );
}

function LogoTrack({
  row,
  activeGroup,
  depthClass,
}: {
  row: LogoLoopRow;
  activeGroup: string | null;
  depthClass?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef(0);
  const halfWidthRef = useRef(0);
  const currentSpeedRef = useRef(row.baseSpeed);
  const hoveredRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragLastXRef = useRef(0);
  const dragVelocityRef = useRef(0);

  useEffect(() => {
    const groupEl = groupRef.current;
    const trackEl = trackRef.current;
    if (!groupEl || !trackEl) return;

    const measure = () => {
      const w = groupEl.getBoundingClientRect().width;
      if (w > 0) {
        halfWidthRef.current = w;
        if (offsetRef.current === 0 && row.direction === "right") {
          offsetRef.current = w * 0.5;
        }
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(groupEl);

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const halfW = halfWidthRef.current;
      if (halfW > 0) {
        if (!draggingRef.current) {
          const targetSpeed = reducedMotion
            ? 0
            : hoveredRef.current
            ? row.baseSpeed * 0.18
            : row.baseSpeed;
          currentSpeedRef.current +=
            (targetSpeed - currentSpeedRef.current) * (1 - Math.exp(-dt * 7));

          const dirSign = row.direction === "left" ? 1 : -1;
          offsetRef.current +=
            dirSign * currentSpeedRef.current * dt + dragVelocityRef.current;
          dragVelocityRef.current *= 0.92;
          if (Math.abs(dragVelocityRef.current) < 0.05) {
            dragVelocityRef.current = 0;
          }
        }

        // Seamless modulo wrapping across [0, halfW)
        offsetRef.current =
          ((offsetRef.current % halfW) + halfW) % halfW;
        trackEl.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [row.baseSpeed, row.direction]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    draggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragLastXRef.current = e.clientX;
    dragVelocityRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragLastXRef.current;
    dragLastXRef.current = e.clientX;
    offsetRef.current -= dx;
    dragVelocityRef.current = -dx * 0.65;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={() => {
        hoveredRef.current = true;
      }}
      onPointerLeave={() => {
        hoveredRef.current = false;
        draggingRef.current = false;
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={cn(
        "relative overflow-hidden py-1.5 cursor-grab active:cursor-grabbing touch-pan-y",
        depthClass
      )}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        <div ref={groupRef} className="flex items-center gap-3.5 pr-3.5">
          {row.items.map((item) => (
            <LogoPill key={item.name} item={item} activeGroup={activeGroup} />
          ))}
        </div>
        <div className="flex items-center gap-3.5 pr-3.5" aria-hidden="true">
          {row.items.map((item) => (
            <LogoPill
              key={`dup-${item.name}`}
              item={item}
              activeGroup={activeGroup}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function LogoLoop3D({ rows, activeGroup }: LogoLoop3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  // Smooth mouse-reactive 3D perspective stage driven from stationary outer wrapper
  useEffect(() => {
    const stage = stageRef.current;
    const tilt = tiltRef.current;
    if (!stage || !tilt) return;

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let targetRx = 3;
    let targetRy = 0;
    let currentRx = 3;
    let currentRy = 0;
    let inside = false;
    let rafId = 0;

    const tick = () => {
      const ease = inside ? 0.1 : 0.06;
      currentRx += (targetRx - currentRx) * ease;
      currentRy += (targetRy - currentRy) * ease;

      tilt.style.transform = `perspective(1100px) rotateX(${currentRx.toFixed(
        2
      )}deg) rotateY(${currentRy.toFixed(2)}deg)`;

      if (
        inside ||
        Math.abs(targetRx - currentRx) > 0.03 ||
        Math.abs(targetRy - currentRy) > 0.03
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      targetRx = (0.5 - ny) * 8;
      targetRy = (nx - 0.5) * 10;
      if (!inside) inside = true;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      inside = false;
      targetRx = 3;
      targetRy = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    stage.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerleave", onLeave, { passive: true });
    stage.addEventListener("pointercancel", onLeave, { passive: true });

    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("pointercancel", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={stageRef} className="relative py-3">
      {/* Subtle 3D ribbon horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-28 w-3/4 rounded-full bg-gradient-to-r from-emerald-500/10 via-indigo-500/10 to-purple-500/10 blur-3xl"
      />

      <div
        ref={tiltRef}
        className="relative space-y-3 will-change-transform [mask-image:linear-gradient(to_right,transparent,black_9%,black_91%,transparent)]"
        style={{
          transform: "perspective(1100px) rotateX(3deg) rotateY(0deg)",
        }}
      >
        {rows.map((row, idx) => (
          <LogoTrack
            key={idx}
            row={row}
            activeGroup={activeGroup}
            depthClass={idx === 0 ? "opacity-100" : "opacity-95"}
          />
        ))}
      </div>
    </div>
  );
}
