import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  accentText?: string;
  eyebrow?: string;
  subtitle?: React.ReactNode;
  gradientTitle?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  accentText,
  eyebrow,
  subtitle,
  gradientTitle = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("relative text-center", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-2 h-12 w-[26rem] sm:w-[35rem] rounded-full bg-gradient-to-r from-white/5 via-white/25 to-white/5 blur-2xl"
      />
      {eyebrow && (
        <div className="relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-mono tracking-widest text-gray-300 uppercase mb-4 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {eyebrow}
        </div>
      )}
      <h2
        className={cn(
          "relative text-3xl sm:text-4xl lg:text-5xl font-geist tracking-tight font-light",
          gradientTitle
            ? "text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50"
            : "text-white"
        )}
      >
        {title}
        {accentText && (
          <>
            {" "}
            <span className="text-white/80 bg-none font-geist tracking-tight font-light">
              {accentText}
            </span>
          </>
        )}
      </h2>
      {subtitle && (
        <div className="relative mt-4 text-lg sm:text-xl text-gray-400 font-geist font-light">
          {subtitle}
        </div>
      )}
    </div>
  );
}
