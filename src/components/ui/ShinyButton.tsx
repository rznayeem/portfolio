import React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ShinyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  className?: string;
  hideArrow?: boolean;
}

export function ShinyButton({
  text,
  className,
  hideArrow = false,
  ...props
}: ShinyButtonProps) {
  return (
    <button
      className={cn(
        "shiny-cta focus-visible:ring-2 focus-visible:ring-emerald-400/60",
        className
      )}
      type="button"
      {...props}
    >
      <span>
        {text}
        {!hideArrow && (
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        )}
      </span>
    </button>
  );
}
