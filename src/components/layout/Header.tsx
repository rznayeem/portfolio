"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { ShinyButton } from "@/components/ui/ShinyButton";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "#work", label: "Projects" },
  { href: "#stack", label: "Tech Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Process" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 opacity-0 animate-fade-in my-4 px-4 sm:px-6"
      style={{ animationDelay: "0.15s" }}
    >
      <div className="relative max-w-7xl lg:px-8 ring-1 ring-white/10 bg-white/10 border-white/20 border rounded-2xl mx-auto pr-6 pl-6 shadow-lg backdrop-blur-xl">
        <div className="flex h-20 items-center justify-between">
          <Link href="#" className="group">
            <div className="flex items-center gap-3">
              <div className="group-hover:bg-white/20 transition-colors bg-white/15 border-white/30 border rounded-xl pt-2 pr-3 pb-2 pl-3 backdrop-blur-md">
                <span className="block text-lg font-semibold tracking-tight font-geist text-white">
                  {PROFILE.monogram}
                </span>
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="text-xs text-gray-200 font-geist font-medium">
                  {PROFILE.name}
                </span>
                <span className="text-xs text-gray-400 font-geist">
                  {PROFILE.title}
                </span>
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200 font-geist"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:inline-flex">
            <Link href="#contact">
              <ShinyButton text="Let’s build your product" className="group" />
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            className="md:hidden rounded-xl bg-white/15 border border-white/30 p-2.5 text-white hover:bg-white/20 backdrop-blur-md transition-colors"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 mt-2 bg-black/90 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl ring-1 ring-white/10">
            <div className="px-6 py-6 space-y-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors font-geist"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-white/20">
                <Link
                  href="#contact"
                  className="flex items-center justify-center gap-2 rounded-xl bg-white/95 text-black px-6 py-3 text-base font-semibold backdrop-blur-md shadow-lg font-geist"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <ArrowRight className="w-4 h-4" />
                  Let’s build your product
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
