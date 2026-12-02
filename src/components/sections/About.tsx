"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code, MessageSquare, User } from "lucide-react";

export function About() {
  return (
    <section id="about" className="pt-24 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative mb-16 text-center">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-2 h-12 w-[35rem] rounded-full bg-gradient-to-r from-white/5 via-white/25 to-white/5 blur-2xl"></div>
          <h2 className="relative text-4xl lg:text-5xl text-white font-geist tracking-tight font-light">About <span className="text-white/80 font-geist tracking-tight font-light">Me</span></h2>
        </div>

        <div className="relative lg:p-12 bg-black/40 border-white/10 border rounded-[2rem] p-8 backdrop-blur-xl shadow-2xl">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-b from-white/10 to-transparent"></div>

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="relative space-y-6">
              <div className="rounded-3xl group p-3 cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:bg-zinc-800/60 hover:shadow-xl bg-zinc-900/80 border-zinc-800 border shadow-2xl">
                <div className="overflow-hidden rounded-2xl ring-1 ring-white/10 relative h-[25rem] lg:h-[30rem]">
                  <Image 
                    alt="Developer workspace" 
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" 
                    src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/b6453140-0e66-40b1-89b8-06321fdcdc09_1600w.jpg"
                    fill
                    unoptimized
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3 shadow-lg hover:bg-white/10 transition-all duration-300 group cursor-pointer">
                  <div className="overflow-hidden rounded-xl ring-1 ring-white/10 relative h-28 lg:h-36">
                    <Image 
                      alt="Code and UI" 
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105" 
                      src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/dfbdff07-910b-401f-9b3c-472e23555ca7_800w.jpg"
                      fill
                      unoptimized
                    />
                  </div>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3 shadow-lg hover:bg-white/10 transition-all duration-300 group cursor-pointer">
                  <div className="overflow-hidden rounded-xl ring-1 ring-white/10 relative h-28 lg:h-36">
                    <Image 
                      alt="Code tools" 
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105" 
                      src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/72c8b3bf-292e-4424-b26d-4fcb776f58d6_800w.jpg"
                      fill
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="relative space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl lg:text-3xl text-white font-geist tracking-tight font-light">Who I am</h3>
                <div className="w-16 h-0.5 bg-gradient-to-r from-white/60 to-transparent"></div>
              </div>

              <div className="space-y-8">
                <div className="rounded-2xl bg-white/10 border border-white/10 p-6 lg:p-8 text-gray-300 text-base lg:text-lg leading-relaxed hover:bg-white/[0.12] transition-colors duration-300">
                  <p className="font-geist mb-6">
                    I&apos;m <span className="text-white font-medium">MD Zannatun Nayeem</span>, a full stack developer focused on building modern web applications with JavaScript and TypeScript. I love turning complex ideas into fast, reliable, and user‑friendly products.
                  </p>
                  <p className="font-geist mb-6">
                    On the front‑end, I work mainly with <span className="text-white">Next.js, React, and Tailwind CSS</span> to create polished interfaces, animations, and smooth UX. On the back‑end, I design and implement RESTful APIs using <span className="text-white">Node.js, Express, and MongoDB</span>.
                  </p>
                  <p className="font-geist">
                    Beyond building features, I care about architecture, code quality, and developer experience—using tools like Docker, Git, and Nginx to ship stable products and automation to keep everything maintainable.
                  </p>
                </div>

                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-start gap-4 group">
                    <span className="inline-flex items-center justify-center w-10 h-10 bg-[#ffffff]/20 border-[#ffffff]/30 border rounded-xl flex-shrink-0 group-hover:bg-[#ffffff]/25 transition-colors duration-300">
                      <Code className="w-5 h-5" />
                    </span>
                    <div className="flex-1 pt-1">
                      <span className="text-sm lg:text-base font-medium font-geist">End‑to‑end problem solver</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 group">
                    <span className="inline-flex items-center justify-center w-10 h-10 bg-[#ffffff]/20 border-[#ffffff]/30 border rounded-xl flex-shrink-0 group-hover:bg-[#ffffff]/25 transition-colors duration-300">
                      <MessageSquare className="w-5 h-5" />
                    </span>
                    <div className="flex-1 pt-1">
                      <span className="text-sm lg:text-base font-medium font-geist">Clear communication &amp; technical documentation</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 group">
                    <span className="inline-flex items-center justify-center w-10 h-10 bg-[#ffffff]/20 border-[#ffffff]/30 border rounded-xl flex-shrink-0 group-hover:bg-[#ffffff]/25 transition-colors duration-300">
                      <User className="w-5 h-5" />
                    </span>
                    <div className="flex-1 pt-1">
                      <span className="text-sm lg:text-base font-medium font-geist">Easy to work with, collaborative, and reliable</span>
                    </div>
                  </li>
                </ul>

                <div className="flex justify-start pt-4">
                  <Link href="#contact" className="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm lg:text-base font-medium text-white hover:bg-white/15 hover:scale-105 transition-all duration-300 font-geist shadow-lg">
                    Let’s work together
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-white/10"></div>
        </div>
      </div>
    </section>
  );
}
