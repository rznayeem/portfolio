import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  variant?: "default" | "elevated" | "panel";
  hover?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<GlassCardProps["variant"]>, string> = {
  default:
    "rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10",
  elevated:
    "relative rounded-[2rem] bg-black/40 border border-white/10 backdrop-blur-xl shadow-2xl",
  panel: "rounded-2xl bg-white/5 border border-white/10",
};

export function GlassCard({
  children,
  variant = "default",
  hover = false,
  className,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        VARIANT_CLASSES[variant],
        hover &&
          variant === "default" &&
          "hover:from-white/15 hover:to-white/10 transition-all duration-500",
        hover &&
          variant === "panel" &&
          "hover:bg-white/[0.08] transition-colors duration-300",
        className
      )}
    >
      {children}
    </div>
  );
}
