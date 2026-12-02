"use client";

import React from "react";
import Image from "next/image";
import {
  ShieldCheck,
  Mail,
  Fingerprint,
  Cpu,
  CheckCircle2,
  Activity,
  Users,
  ScanSearch,
  Send,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

export function ProjectVisual({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  const glow = project.accentGlow || "rgba(34, 197, 94, 0.25)";

  // 1. High-craft AI-generated dark 3D studio renders (Biznex ERP, MockupHive, Scale Ranker)
  if (project.visualMode === "studio-render" && project.screenshot) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
        <Image
          src={project.screenshot}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
      </div>
    );
  }

  // 2. Real live website screenshots framed inside a moody 3D matte-black studio display on pitch-black
  if (project.visualMode === "framed-screenshot" && project.screenshot) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black flex items-center justify-center p-5 sm:p-7">
        {/* Moody brand rim glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-56 w-80 rounded-full blur-[70px] opacity-80 transition-transform duration-700 group-hover:scale-110"
          style={{ background: glow }}
        />

        {/* Blurred flanking dark glass cards echoing reference depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 top-8 h-44 w-44 rounded-2xl border border-white/[0.06] bg-zinc-950/80 backdrop-blur-md opacity-60 -rotate-6 blur-[1px]"
        >
          <div className="p-3 space-y-2">
            <div className="h-2 w-16 rounded bg-white/10" />
            <div className="h-16 rounded-lg bg-white/[0.04] border border-white/[0.05]" />
            <div className="h-2 w-24 rounded bg-white/10" />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 top-10 h-44 w-44 rounded-2xl border border-white/[0.06] bg-zinc-950/80 backdrop-blur-md opacity-60 rotate-6 blur-[1px]"
        >
          <div className="p-3 space-y-2">
            <div className="h-2 w-14 rounded bg-white/10" />
            <div className="h-20 rounded-lg bg-white/[0.04] border border-white/[0.05]" />
          </div>
        </div>

        {/* 3D perspective studio display */}
        <div
          className={`relative w-[88%] h-[82%] ${compact ? "-translate-y-4" : ""} [perspective:1200px]`}
        >
          <div
            className="relative w-full h-full rounded-xl border border-white/15 bg-zinc-950 p-1.5 shadow-[0_30px_80px_rgba(0,0,0,0.95)] transition-all duration-700 ease-out [transform:rotateX(5deg)_rotateY(-4deg)] group-hover:[transform:rotateX(0deg)_rotateY(0deg)_scale(1.03)]"
            style={{
              boxShadow: `0 25px 70px -15px rgba(0,0,0,0.95), 0 0 40px -10px ${glow}`,
            }}
          >
            {/* Minimal dark browser top bezel */}
            <div className="flex items-center justify-between px-2.5 pb-1.5 pt-0.5">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
              </div>
              <span className="text-[9px] font-mono text-zinc-500 truncate max-w-[160px]">
                {project.liveUrl?.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
            </div>

            {/* Live screenshot viewport */}
            <div className="relative w-full h-[calc(100%-18px)] overflow-hidden rounded-lg bg-zinc-900 ring-1 ring-white/10">
              <Image
                src={project.screenshot}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 90vw, 45vw"
                className="object-cover object-top brightness-95 contrast-[1.03] transition-transform duration-700 group-hover:scale-[1.02]"
              />
              {/* Glossy diagonal glass sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.12]"
              />
              {/* Edge vignette to blend light sites cleanly into pitch black */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(0,0,0,0.55)]"
              />
            </div>
          </div>
        </div>

        {/* Bottom fade for frosted card bar */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
      </div>
    );
  }

  // 3. Bespoke 3D tilted dark-glass UI mockups for internal / non-live enterprise platforms
  if (project.visualKey === "email-marketing") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black flex items-center justify-center p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-56 w-72 rounded-full bg-emerald-500/25 blur-[75px]"
        />

        {/* Tilted isometric floating dark-glass UI layers (matches top-right reference panel) */}
        <div
          className={`relative w-[90%] h-[82%] ${compact ? "-translate-y-3" : ""} [perspective:1100px] flex items-center justify-center`}
        >
          <div className="relative w-full h-full flex items-center justify-center transition-transform duration-700 [transform:rotateX(16deg)_rotateY(-18deg)_rotateZ(4deg)] group-hover:[transform:rotateX(8deg)_rotateY(-10deg)_rotateZ(2deg)_scale(1.03)]">
            {/* Back tilted layer */}
            <div className="absolute -left-2 -top-2 w-[78%] h-[78%] rounded-2xl border border-white/10 bg-zinc-950/90 p-3.5 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 mb-2">
                <span>BULLMQ WORKER CLUSTER</span>
                <span className="text-emerald-400">8 QUEUES LIVE</span>
              </div>
              <div className="space-y-2">
                <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300" />
                </div>
                <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
                  <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
                </div>
              </div>
            </div>

            {/* Foreground floating glass campaign card */}
            <div className="relative translate-x-6 translate-y-4 w-[82%] rounded-2xl border border-emerald-400/25 bg-[#080d0b]/95 p-4 shadow-[0_30px_70px_rgba(0,0,0,0.95),0_0_40px_rgba(34,197,94,0.2)] backdrop-blur-xl">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-xs font-mono text-white">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                  <span>Campaign Automation</span>
                </div>
                <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-mono text-emerald-300">
                  DNS VERIFIED ✓
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-[11px] font-mono text-emerald-200">
                  <span className="flex items-center gap-1.5">
                    <Send className="w-3 h-3" /> @dnd-kit Template Dispatch
                  </span>
                  <span>99.4%</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] font-mono text-zinc-300">
                  <span className="flex items-center gap-1.5">
                    <Activity className="w-3 h-3 text-indigo-400" /> Open &amp; Click Tracking
                  </span>
                  <span className="text-zinc-400">26 Modules</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
      </div>
    );
  }

  if (project.visualKey === "designxcnc") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black flex items-center justify-center p-5 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-52 w-72 rounded-full bg-amber-500/20 blur-[75px]"
        />

        {/* Tilted obsidian tablet echoing bottom-right reference card */}
        <div
          className={`relative w-[84%] h-[82%] ${compact ? "-translate-y-4" : ""} [perspective:1100px]`}
        >
          <div className="relative w-full h-full rounded-2xl border border-white/15 bg-[#090a0d] p-3.5 shadow-[0_30px_80px_rgba(0,0,0,0.95)] transition-transform duration-700 [transform:rotateX(8deg)_rotateY(12deg)] group-hover:[transform:rotateX(2deg)_rotateY(4deg)_scale(1.03)] flex flex-col justify-between">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-amber-300">
                <ScanSearch className="w-3.5 h-3.5" />
                XENOVA VECTOR SEARCH
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 text-[9.5px] text-emerald-300">
                <ShieldCheck className="w-3 h-3" /> COPYRIGHT SHIELD
              </span>
            </div>

            {/* 3x2 geometric CNC vector pattern thumbnails */}
            <div className="grid grid-cols-3 gap-2 my-2 flex-1">
              {[0, 1, 2, 3, 4, 5].map((idx) => (
                <div
                  key={idx}
                  className={`relative rounded-lg border overflow-hidden flex items-center justify-center bg-zinc-950 ${
                    idx === 1
                      ? "border-emerald-400/50 shadow-[0_0_20px_rgba(34,197,94,0.2)]"
                      : "border-white/10"
                  }`}
                >
                  <svg
                    viewBox="0 0 64 40"
                    className="w-full h-full opacity-75 stroke-zinc-400"
                    fill="none"
                    strokeWidth="1"
                  >
                    <rect x="6" y="4" width="52" height="32" rx="3" strokeOpacity="0.35" />
                    <circle cx="32" cy="20" r="11" strokeOpacity="0.6" />
                    <path d="M21 20 L32 9 L43 20 L32 31 Z" strokeOpacity="0.8" />
                    <circle cx="32" cy="20" r="3.5" strokeOpacity="0.9" />
                  </svg>
                  {idx === 1 && (
                    <span className="absolute bottom-1 right-1 rounded bg-emerald-500/90 px-1 py-0.2 text-[8px] font-mono font-bold text-black">
                      98.4%
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[9.5px] font-mono text-zinc-400">
              <span>bKash · SSLCommerz · Multi-Vendor</span>
              <span className="text-amber-300 flex items-center gap-1">
                <Cpu className="w-3 h-3" /> MongoDB Indexed
              </span>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
      </div>
    );
  }

  // Default studio-3d-ui: Olynex Enterprise PMS (centered dark Studio Display + flanking panels)
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-black flex items-center justify-center p-5 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-56 w-80 rounded-full bg-teal-500/20 blur-[75px]"
      />

      {/* Blurred flanking panels */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-6 top-8 h-44 w-36 rounded-2xl border border-white/[0.07] bg-zinc-950/90 p-3 opacity-70 -rotate-3 blur-[0.5px]"
      >
        <div className="text-[9px] font-mono text-teal-300 mb-2">7-ROLE RBAC</div>
        <div className="space-y-1.5">
          {["CEO", "PM", "Coordinator", "HR"].map((r) => (
            <div key={r} className="rounded bg-white/[0.05] px-2 py-1 text-[9px] font-mono text-zinc-300">
              {r}
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-10 h-44 w-36 rounded-2xl border border-white/[0.07] bg-zinc-950/90 p-3 opacity-70 rotate-3 blur-[0.5px]"
      >
        <div className="text-[9px] font-mono text-emerald-300 mb-2">AUTO PAYROLL</div>
        <div className="flex items-end gap-1.5 h-24 pt-4">
          {[45, 70, 55, 90, 80].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-teal-500/40 to-emerald-400/80"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>

      {/* Main Studio Display frame */}
      <div
        className={`relative w-[82%] h-[82%] ${compact ? "-translate-y-4" : ""} rounded-xl border border-white/15 bg-[#080b0d] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.95)] transition-transform duration-700 group-hover:scale-[1.03] flex flex-col justify-between`}
      >
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-teal-300">
            <Fingerprint className="w-3.5 h-3.5" />
            BIOMETRIC ATTENDANCE &amp; PAYROLL
          </span>
          <span className="rounded-full bg-teal-500/15 border border-teal-400/30 px-2 py-0.5 text-[9.5px] text-teal-200">
            7× EFFICIENCY
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 my-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400">
              <Users className="w-3 h-3 text-teal-400" />
              Active Staff Sync
            </div>
            <div className="mt-1.5 text-lg font-semibold text-white font-mono">98.7%</div>
            <div className="mt-1 text-[9.5px] text-emerald-400 font-mono">
              Live hardware check-in ✓
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              Role Matrix
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {["CEO", "PM", "HR", "Coord"].map((role) => (
                <span
                  key={role}
                  className="rounded bg-white/[0.07] px-1.5 py-0.5 text-[8.5px] font-mono text-zinc-200"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9.5px] font-mono text-zinc-400">
          <span>Socket.IO Real-Time · Automated Reporting</span>
          <span className="text-teal-300">Olynex LLC</span>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
    </div>
  );
}
