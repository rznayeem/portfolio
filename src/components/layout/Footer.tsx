"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  MessageCircle,
  Github,
  Linkedin,
  Phone,
  ArrowUp,
  Copy,
  Check,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur text-gray-200 px-5 py-4 text-sm font-medium hover:bg-white/10 hover:text-white transition-all duration-300 font-geist cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-4">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-2xl bg-white/10 border border-white/20 p-3 text-white hover:bg-white/15 transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-2xl bg-white/10 border border-white/20 p-3 text-white hover:bg-white/15 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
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
            <div className="rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 p-8">
              <h3 className="text-2xl text-white mb-6 font-geist tracking-tight font-light">
                Quick Links
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <Link href="#work" className="block text-gray-300 hover:text-white transition-colors font-geist">
                    Projects
                  </Link>
                  <Link href="#stack" className="block text-gray-300 hover:text-white transition-colors font-geist">
                    Tech Stack
                  </Link>
                  <Link href="#experience" className="block text-gray-300 hover:text-white transition-colors font-geist">
                    Experience
                  </Link>
                  <Link href="#about" className="block text-gray-300 hover:text-white transition-colors font-geist">
                    About
                  </Link>
                  <Link href="#process" className="block text-gray-300 hover:text-white transition-colors font-geist">
                    Process
                  </Link>
                </div>
                <div className="space-y-3">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-gray-300 hover:text-white transition-colors font-geist"
                  >
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-gray-300 hover:text-white transition-colors font-geist"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://khamariagro.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-gray-300 hover:text-white transition-colors font-geist"
                  >
                    Khamari Agro
                  </a>
                  <a
                    href="https://axvorobd.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-gray-300 hover:text-white transition-colors font-geist"
                  >
                    Axvoro BD
                  </a>
                  <a
                    href="https://scaleranker.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-gray-300 hover:text-white transition-colors font-geist"
                  >
                    Scale Ranker
                  </a>
                  <a
                    href="https://olynex.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-gray-300 hover:text-white transition-colors font-geist"
                  >
                    Olynex
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block text-gray-300 hover:text-white transition-colors font-geist"
                  >
                    Email
                  </a>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400 font-geist">
                <span>{PROFILE.location}</span>
                <span>{PROFILE.phone}</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 border-white/10 border-t mt-16 pt-8 items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/images/nayeem-logo.png"
              alt={`${PROFILE.name} — ${PROFILE.title}`}
              width={633}
              height={120}
              className="h-7 w-auto object-contain"
            />
            <span className="text-sm text-gray-500 font-geist">
              © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
            </span>
          </div>
          <div className="text-sm text-gray-500 font-geist">
            Built with Next.js 16 &amp; TypeScript
          </div>
        </div>
      </div>

      {/* Original circular frosted glass Go to top button */}
      <div className="fixed bottom-8 right-8 z-40">
        <button
          id="goToTop"
          type="button"
          className="group relative inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-white/10 cursor-pointer"
          aria-label="Go to top"
          onClick={scrollToTop}
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform duration-300" />
        </button>
      </div>
    </footer>
  );
}
