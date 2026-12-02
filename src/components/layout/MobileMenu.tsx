"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import type { NavLink } from "@/types/portfolio";

export function MobileMenu({ links }: { links: readonly NavLink[] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
        className="md:hidden rounded-xl bg-white/15 border border-white/30 p-2.5 text-white hover:bg-white/20 backdrop-blur-md transition-colors cursor-pointer"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 mt-2 bg-black/90 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl ring-1 ring-white/10">
          <div className="px-6 py-6 space-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-xl px-4 py-3 text-base font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors font-geist"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-white/20">
              <Link
                href="#contact"
                className="flex items-center justify-center gap-2 rounded-xl bg-white/95 text-black px-6 py-3 text-base font-semibold backdrop-blur-md shadow-lg font-geist"
                onClick={() => setIsOpen(false)}
              >
                <ArrowRight className="w-4 h-4" />
                Let’s build your product
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
