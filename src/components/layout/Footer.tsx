import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { PROFILE } from "@/data";
import { SITE_CONFIG } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import {
  CopyEmailButton,
  ScrollToTopButton,
} from "@/components/layout/FooterInteractive";

export function Footer() {
  return (
    <footer id="contact" className="relative border-white/10 border-t pt-24 pb-24">
      <div className="max-w-7xl lg:px-8 mx-auto pr-6 pl-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <Reveal>
            <div>
              <h2 className="text-4xl lg:text-5xl text-white mb-6 font-geist tracking-tight font-light">
                Let’s ship your next web project
              </h2>
              <p className="text-xl text-gray-400 mb-8 font-geist font-light leading-relaxed">
                Tell me about your SaaS, ERP, e-commerce store, or plugin idea—and
                I’ll help you turn it into a fast, secure, production-grade product.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-8">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-white text-black px-7 py-4 text-sm sm:text-base font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 font-geist"
                >
                  <Mail className="w-5 h-5" />
                  {PROFILE.email}
                </a>
                <a
                  href={PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/10 backdrop-blur text-white px-7 py-4 text-sm sm:text-base font-medium hover:bg-white/15 transition-all duration-300 hover:scale-105 font-geist"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-400" />
                  WhatsApp
                </a>
                <CopyEmailButton email={PROFILE.email} />
              </div>

              <div className="flex items-center gap-4">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-2xl bg-white/10 border border-white/20 p-3 text-white hover:bg-white/15 transition-colors"
                >
                  <GitHubIcon className="w-5 h-5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-2xl bg-white/10 border border-white/20 p-3 text-white hover:bg-white/15 transition-colors"
                >
                  <LinkedInIcon className="w-5 h-5" />
                </a>
                <a
                  href={PROFILE.phoneHref}
                  aria-label="Call directly"
                  className="rounded-2xl bg-white/10 border border-white/20 p-3 text-white hover:bg-white/15 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send email"
                  className="rounded-2xl bg-white/10 border border-white/20 p-3 text-white hover:bg-white/15 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <GlassCard className="p-8">
              <h3 className="text-2xl text-white mb-6 font-geist tracking-tight font-light">
                Quick Links
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  {SITE_CONFIG.footerQuickLinks.sections.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block text-gray-300 hover:text-white transition-colors font-geist"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
                <div className="space-y-3">
                  {SITE_CONFIG.footerQuickLinks.external.map((item) =>
                    item.external ? (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-gray-300 hover:text-white transition-colors font-geist"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block text-gray-300 hover:text-white transition-colors font-geist"
                      >
                        {item.label}
                      </a>
                    )
                  )}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400 font-geist">
                <span>{PROFILE.location}</span>
                <span>{PROFILE.phone}</span>
              </div>
            </GlassCard>
          </Reveal>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 border-white/10 border-t mt-16 pt-8 items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src={PROFILE.logoSrc}
              alt={`${PROFILE.name} — ${PROFILE.title}`}
              width={633}
              height={120}
              className="h-7 w-auto object-contain"
            />
            <span className="text-sm text-gray-500 font-geist">
              © {SITE_CONFIG.copyrightYear} {PROFILE.name}. All rights reserved.
            </span>
          </div>
          <div className="text-sm text-gray-500 font-geist">
            Built with Next.js 16 &amp; TypeScript
          </div>
        </div>
      </div>

      <ScrollToTopButton />
    </footer>
  );
}
