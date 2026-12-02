"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Mail, Calendar, Github, Linkedin, FileText, ArrowUp, Twitter } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative border-white/10 border-t pt-24 pb-24">
      <div className="max-w-7xl lg:px-8 mr-auto ml-auto pr-6 pl-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl lg:text-5xl text-white mb-6 opacity-0 animate-slide-up font-geist tracking-tight font-light" style={{ animationDelay: "5.2s" }}>
              Let’s ship your next web project
            </h2>
            <p className="text-xl text-gray-400 mb-8 opacity-0 animate-slide-up font-geist" style={{ animationDelay: "5.4s" }}>
              Tell me about your idea, product, or existing app—and I’ll help you turn it into a fast, reliable web experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8 opacity-0 animate-slide-up" style={{ animationDelay: "5.6s" }}>
              <a href="mailto:hello@nayeem.dev" className="inline-flex items-center gap-3 rounded-full bg-white text-black px-8 py-4 text-base font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 font-geist">
                <Mail className="w-5 h-5" />
                hello@nayeem.dev
              </a>
              <Link href="#" className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 backdrop-blur text-white px-8 py-4 text-base font-medium hover:bg-white/15 transition-all duration-300 hover:scale-105 font-geist">
                <Calendar className="w-5 h-5" />
                Schedule a call
              </Link>
            </div>

            <div className="flex items-center gap-4 opacity-0 animate-fade-in" style={{ animationDelay: "5.8s" }}>
              <Link href="#" className="rounded-2xl bg-white/10 border border-white/20 p-3 hover:bg-white/15 transition-colors">
                <Github className="w-5 h-5" />
              </Link>
              <Link href="#" className="rounded-2xl bg-white/10 border border-white/20 p-3 hover:bg-white/15 transition-colors">
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link href="#" className="rounded-2xl bg-white/10 border border-white/20 p-3 hover:bg-white/15 transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="rounded-2xl bg-white/10 border border-white/20 p-3 hover:bg-white/15 transition-colors">
                <FileText className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div className="opacity-0 animate-fade-in" style={{ animationDelay: "6s" }}>
            <div className="rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 p-8">
              <h3 className="text-2xl text-white mb-6 font-geist tracking-tight font-light">Quick Links</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <Link href="#work" className="block text-gray-300 hover:text-white transition-colors font-geist">Projects</Link>
                  <Link href="#stack" className="block text-gray-300 hover:text-white transition-colors font-geist">Tech Stack</Link>
                  <Link href="#about" className="block text-gray-300 hover:text-white transition-colors font-geist">About</Link>
                  <Link href="#process" className="block text-gray-300 hover:text-white transition-colors font-geist">Process</Link>
                </div>
                <div className="space-y-3">
                  <Link href="#" className="block text-gray-300 hover:text-white transition-colors font-geist">GitHub</Link>
                  <Link href="#" className="block text-gray-300 hover:text-white transition-colors font-geist">LinkedIn</Link>
                  <Link href="#" className="block text-gray-300 hover:text-white transition-colors font-geist">Resume</Link>
                  <Link href="#" className="block text-gray-300 hover:text-white transition-colors font-geist">Email</Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in border-white/10 border-t mt-16 pt-8 items-center justify-between" style={{ animationDelay: "6.2s" }}>
          <div className="flex items-center gap-2">
            <div className="bg-white/10 border-white/20 border rounded-xl pt-2 pr-3 pb-2 pl-3">
              <span className="block text-lg font-semibold tracking-tight font-geist">MN</span>
            </div>
            <span className="text-sm text-gray-500 font-geist">© 2024 MD Zannatun Nayeem. All rights reserved.</span>
          </div>
          <div className="text-sm text-gray-500 font-geist">Built with modern web technologies</div>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 z-50 opacity-0 animate-fade-in" style={{ animationDelay: "6.4s" }}>
        <button 
          id="goToTop" 
          className="group relative inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-white/10" 
          aria-label="Go to top"
          onClick={scrollToTop}
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform duration-300" />
        </button>
      </div>
    </footer>
  );
}
