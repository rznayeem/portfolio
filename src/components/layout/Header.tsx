import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShinyButton } from "@/components/ui/ShinyButton";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { PROFILE } from "@/data";
import { SITE_CONFIG } from "@/config/site";

export function Header() {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 opacity-0 animate-fade-in my-4 px-4 sm:px-6"
      style={{ animationDelay: "0.15s" }}
    >
      <div className="relative max-w-7xl lg:px-8 ring-1 ring-white/10 bg-white/10 border-white/20 border rounded-2xl mx-auto pr-6 pl-6 shadow-lg backdrop-blur-xl">
        <div className="flex h-20 items-center justify-between">
          <Link href="#" className="group flex items-center" aria-label={PROFILE.name}>
            <Image
              src={PROFILE.logoSrc}
              alt={`${PROFILE.name} — ${PROFILE.title}`}
              width={633}
              height={120}
              priority
              className="h-8 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
            {SITE_CONFIG.navLinks.map((link) => (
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

          <MobileMenu links={SITE_CONFIG.navLinks} />
        </div>
      </div>
    </header>
  );
}
