"use client";

import React from "react";
import { Search, PenTool, Rocket } from "lucide-react";

export function Process() {
  return (
    <section id="process" className="bg-[url(https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0d850914-e949-410a-ac08-c604b47ea90f_3840w.jpg)] bg-cover pt-24 pb-24">
      <div className="max-w-7xl lg:px-8 mr-auto ml-auto pr-6 pl-6">
        <div className="relative mb-12 text-center">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-2 h-12 w-[35rem] rounded-full bg-gradient-to-r from-white/5 via-white/25 to-white/5 blur-2xl"></div>
          <h2 className="relative text-4xl lg:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50 font-geist tracking-tight font-light">My <span className="text-white/80 bg-none font-geist tracking-tight font-light">Process</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-white/20 hover:bg-white/10 hover:shadow-2xl">
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
            <div className="relative">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white shadow-lg ring-1 ring-white/20 transition-transform duration-500 group-hover:scale-110 group-hover:bg-white/20">
                <Search className="h-7 w-7" />
              </div>
              <h3 className="mb-4 text-2xl font-semibold text-white font-geist">Research &amp; Strategy</h3>
              <p className="text-gray-400 leading-relaxed font-geist">
                I start by understanding your goals and technical requirements. We define the architecture, choose the right stack, and plan the roadmap.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-white/20 hover:bg-white/10 hover:shadow-2xl">
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
            <div className="relative">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white shadow-lg ring-1 ring-white/20 transition-transform duration-500 group-hover:scale-110 group-hover:bg-white/20">
                <PenTool className="h-7 w-7" />
              </div>
              <h3 className="mb-4 text-2xl font-semibold text-white font-geist">Design &amp; Develop</h3>
              <p className="text-gray-400 leading-relaxed font-geist">
                I build the application with clean code and modern best practices. Regular updates and feedback loops ensure we stay aligned with the vision.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-white/20 hover:bg-white/10 hover:shadow-2xl">
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
            <div className="relative">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white shadow-lg ring-1 ring-white/20 transition-transform duration-500 group-hover:scale-110 group-hover:bg-white/20">
                <Rocket className="h-7 w-7" />
              </div>
              <h3 className="mb-4 text-2xl font-semibold text-white font-geist">Test &amp; Deploy</h3>
              <p className="text-gray-400 leading-relaxed font-geist">
                Rigorous testing ensures reliability. I handle the deployment to your preferred platform and ensure everything runs smoothly in production.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
