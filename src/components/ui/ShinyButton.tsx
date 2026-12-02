"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

interface ShinyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  className?: string;
}

export function ShinyButton({ text, className, ...props }: ShinyButtonProps) {
  return (
    <button className={`shiny-cta focus:outline-none ${className || ""}`} type="button" {...props}>
      <span>{text}</span>
      <ArrowRight className="w-4 h-4" />
    </button>
  );
}
