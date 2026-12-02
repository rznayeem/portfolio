"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Work() {
  return (
    <section id="work" className="pt-24 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-white opacity-0 animate-slide-up font-geist tracking-tight font-light" style={{ animationDelay: "2s" }}>
            What I build
          </h2>
          <p className="mt-4 text-xl text-gray-400 opacity-0 animate-slide-up font-geist" style={{ animationDelay: "2.2s" }}>
            Production‑ready web apps, from UX to deployment
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {/* Service Cards */}
          <div className="group rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 p-8 hover:from-white/15 hover:to-white/10 transition-all duration-500 hover:scale-105 opacity-0 animate-scale-in" style={{ animationDelay: "2.4s" }}>
            <h3 className="text-2xl text-white mb-4 font-geist tracking-tight font-light">Front‑End Engineering</h3>
            <p className="text-gray-400 leading-relaxed mb-6 font-geist">
              Interactive, accessible, and performant front‑ends using modern React ecosystems.
            </p>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center gap-3 font-geist">
                <ArrowRight className="w-4 h-4" /> Next.js · React.js · Preact
              </li>
              <li className="flex items-center gap-3 font-geist">
                <ArrowRight className="w-4 h-4" /> TypeScript · JavaScript · Redux Toolkit
              </li>
              <li className="flex items-center gap-3 font-geist">
                <ArrowRight className="w-4 h-4" /> Framer Motion · MUI · AntD · Shadcn · PrimeReact
              </li>
              <li className="flex items-center gap-3 font-geist">
                <ArrowRight className="w-4 h-4" /> HTML5 · CSS3 · Tailwind CSS · Webflow Apps
              </li>
            </ul>
          </div>

          <div className="group rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 p-8 hover:from-white/15 hover:to-white/10 transition-all duration-500 hover:scale-105 opacity-0 animate-scale-in" style={{ animationDelay: "2.6s" }}>
            <h3 className="text-2xl text-white mb-4 font-geist tracking-tight font-light">Back‑End &amp; APIs</h3>
            <p className="text-gray-400 leading-relaxed mb-6 font-geist">
              Secure, scalable APIs and back‑ends powering real‑world applications.
            </p>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center gap-3 font-geist">
                <ArrowRight className="w-4 h-4" /> Node.js · Express.js
              </li>
              <li className="flex items-center gap-3 font-geist">
                <ArrowRight className="w-4 h-4" /> MongoDB · Mongoose
              </li>
              <li className="flex items-center gap-3 font-geist">
                <ArrowRight className="w-4 h-4" /> API Design · RESTful Services
              </li>
              <li className="flex items-center gap-3 font-geist">
                <ArrowRight className="w-4 h-4" /> Authentication · best practices
              </li>
            </ul>
          </div>

          <div className="group rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 p-8 hover:from-white/15 hover:to-white/10 transition-all duration-500 hover:scale-105 opacity-0 animate-scale-in" style={{ animationDelay: "2.8s" }}>
            <h3 className="text-2xl text-white mb-4 font-geist tracking-tight font-light">DevOps &amp; Tools</h3>
            <p className="text-gray-400 leading-relaxed mb-6 font-geist">
              Shipping and maintaining applications with modern tooling.
            </p>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center gap-3 font-geist">
                <ArrowRight className="w-4 h-4" /> Docker · VPS · AWS S3
              </li>
              <li className="flex items-center gap-3 font-geist">
                <ArrowRight className="w-4 h-4" /> Nginx · Apache2 · WebSockets
              </li>
              <li className="flex items-center gap-3 font-geist">
                <ArrowRight className="w-4 h-4" /> OpenSSL · Mkcert (HTTPS dev)
              </li>
              <li className="flex items-center gap-3 font-geist">
                <ArrowRight className="w-4 h-4" /> Git &amp; GitHub · npm package / Figma · Adobe · Canva plugins
              </li>
            </ul>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl lg:text-4xl text-white opacity-0 animate-slide-up font-geist tracking-tight font-light" style={{ animationDelay: "3s" }}>Selected Projects</h2>
          </div>
          <Link href="#" className="hidden lg:inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur text-white px-4 py-2 text-xs font-medium hover:bg-white/15 transition-all duration-300 opacity-0 animate-fade-in font-geist" style={{ animationDelay: "3.2s" }}>
            View GitHub
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] opacity-0 animate-scale-in" style={{ animationDelay: "3.4s" }}>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image 
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105" 
                src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/a6ea5042-fd78-4888-b5e1-47f268a0569b_800w.jpg" 
                alt="SaaS dashboard"
                width={800}
                height={500}
                unoptimized
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
              <div className="absolute left-2 right-2 bottom-2">
                <div className="flex bg-white/10 border-white/10 border rounded-xl mx-2 my-2 pt-4 pr-4 pb-4 pl-4 backdrop-blur-xl items-center justify-between">
                  <span className="text-sm font-medium text-white font-geist">Analytics SaaS</span>
                  <span className="text-[0.625rem] tracking-wider text-gray-300 uppercase font-geist">Next.js · Node.js</span>
                </div>
              </div>
            </div>
          </article>

          <article className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] opacity-0 animate-scale-in" style={{ animationDelay: "3.6s" }}>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image 
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105" 
                src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/78877756-9e45-410e-b630-78c3dfb8e94c_1600w.jpg" 
                alt="Real-time dashboard"
                width={800}
                height={500}
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute left-2 right-2 bottom-2">
                <div className="flex bg-white/10 border-white/10 border rounded-xl mx-2 my-2 pt-4 pr-4 pb-4 pl-4 backdrop-blur-xl items-center justify-between">
                  <span className="text-sm font-medium text-white font-geist">Realtime Dashboard</span>
                  <span className="text-[0.625rem] tracking-wider text-gray-300 uppercase font-geist">WebSockets · MongoDB</span>
                </div>
              </div>
            </div>
          </article>

          <article className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] opacity-0 animate-scale-in" style={{ animationDelay: "3.8s" }}>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image 
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105" 
                src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/7ee361ca-4978-4130-bab8-b605105c04b4_1600w.jpg" 
                alt="Ecommerce project"
                width={800}
                height={500}
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute left-2 right-2 bottom-2">
                <div className="flex bg-white/10 border-white/10 border rounded-xl mx-2 my-2 pt-4 pr-4 pb-4 pl-4 backdrop-blur-xl items-center justify-between">
                  <span className="text-sm font-medium text-white font-geist">E‑commerce Platform</span>
                  <span className="text-[0.625rem] tracking-wider text-gray-300 uppercase font-geist">React · REST API</span>
                </div>
              </div>
            </div>
          </article>

          <article className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] opacity-0 animate-scale-in" style={{ animationDelay: "4s" }}>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image 
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105" 
                src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5162c07d-8a65-4a42-9a8c-c48dbea36297_1600w.jpg" 
                alt="Dev tools project"
                width={800}
                height={500}
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute left-2 right-2 bottom-2">
                <div className="flex bg-white/10 border-white/10 border rounded-xl mx-2 my-2 pt-4 pr-4 pb-4 pl-4 backdrop-blur-xl items-center justify-between">
                  <span className="text-sm font-medium text-white font-geist">Developer Tools</span>
                  <span className="text-[0.625rem] tracking-wider text-gray-300 uppercase font-geist">npm · Plugin Dev</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
