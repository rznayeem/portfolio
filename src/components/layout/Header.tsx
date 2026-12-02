"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { ShinyButton } from "@/components/ui/ShinyButton";
import { cn } from "@/lib/utils";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 opacity-0 animate-fade-in my-4 backdrop-blur-3xl" style={{ animationDelay: "0.2s" }}>
      <div className="relative max-w-7xl lg:px-8 ring-1 ring-white/10 bg-white/10 border-white/20 border rounded-2xl mr-auto ml-auto pr-6 pl-6 shadow-lg backdrop-blur-lg">
        <div className="flex h-20 items-center justify-between">
          <Link href="#" className="group">
            <div className="flex items-center gap-2">
              <div className="group-hover:bg-white/20 transition-colors bg-white/15 border-white/30 border rounded-xl pt-2 pr-3 pb-2 pl-3 backdrop-blur-md">
                <span className="block text-lg font-semibold tracking-tight font-geist">MN</span>
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="text-xs text-gray-300 font-geist">MD Zannatun Nayeem</span>
                <span className="text-xs text-gray-500 font-geist">Full Stack Developer</span>
              </div>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#work" className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200 font-geist">Projects</Link>
            <Link href="#stack" className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200 font-geist">Tech Stack</Link>
            <Link href="#about" className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200 font-geist">About</Link>
            <Link href="#process" className="hover:text-white transition-colors duration-200 text-sm font-medium text-gray-300 font-geist">Process</Link>
          </nav>
          {/* Shiny CTA button (animated primary button) */}
          <div className="hidden md:inline-flex">
            <Link href="#contact">
              <ShinyButton text="Let’s build your product" />
            </Link>
          </div>
          <button
            id="menuBtn"
            className="md:hidden rounded-xl bg-white/15 border border-white/30 p-2.5 text-white hover:bg-white/20 backdrop-blur-md"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {isMobileMenuOpen && (
          <div id="mobileNav" className="md:hidden absolute top-full left-0 right-0 bg-black/80 backdrop-blur-xl border-b border-white/20 rounded-b-2xl shadow-lg ring-1 ring-white/10">
            <div className="px-6 py-6 space-y-4">
              <Link href="#work" className="block rounded-xl px-4 py-3 text-base font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors font-geist" onClick={() => setIsMobileMenuOpen(false)}>Projects</Link>
              <Link href="#stack" className="block rounded-xl px-4 py-3 text-base font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors font-geist" onClick={() => setIsMobileMenuOpen(false)}>Tech Stack</Link>
              <Link href="#about" className="block rounded-xl px-4 py-3 text-base font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors font-geist" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
              <Link href="#process" className="block rounded-xl px-4 py-3 text-base font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors font-geist" onClick={() => setIsMobileMenuOpen(false)}>Process</Link>
              <div className="pt-4 border-t border-white/20">
                <Link href="#contact" className="flex items-center justify-center gap-2 rounded-xl bg-white/90 text-black px-6 py-3 text-base font-semibold backdrop-blur-md shadow-lg font-geist" onClick={() => setIsMobileMenuOpen(false)}>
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
