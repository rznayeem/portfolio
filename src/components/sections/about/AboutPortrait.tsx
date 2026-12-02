"use client";

import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const HalftoneReveal = dynamic(
  () => import("@/components/ui/HalftoneReveal"),
  { ssr: false }
);

export function AboutPortrait({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <div className="rounded-3xl group p-3 transition-all duration-500 hover:bg-zinc-800/60 hover:shadow-xl bg-zinc-900/80 border-zinc-800 border shadow-2xl">
      <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/10 h-[27rem] sm:h-[31rem] lg:h-[34rem] bg-[#100e16] cursor-crosshair">
        {/* Instant SSR / non-WebGL2 fallback */}
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 540px"
          className="object-contain object-bottom pointer-events-none"
        />
        {/* WebGL2 Halftone Reveal Layer */}
        <HalftoneReveal
          src={src}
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
  );
}
