"use client";

import React from "react";

export function Stack() {
  const stackItems = [
    "Next.js", "React.js", "TypeScript", "Node.js", "MongoDB", "Docker",
    "Redux Toolkit", "Framer Motion", "Tailwind CSS", "RESTful APIs", "AWS S3", "Nginx"
  ];

  return (
    <section id="stack" className="border-y opacity-0 animate-fade-in border-white/10 pt-16 pb-16 overflow-hidden" style={{ animationDelay: "1.8s" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-gray-500 mb-8 font-geist">Specialized in modern JavaScript ecosystems</p>
        <div className="relative overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            <div className="flex items-center justify-center gap-16 lg:gap-20 mx-8">
              {stackItems.map((item, index) => (
                <div key={index} className="text-gray-300 text-lg font-medium tracking-tight hover:text-white transition-colors font-geist">
                  {item}
                </div>
              ))}
            </div>
            {/* Duplicate for seamless loop */}
            <div className="flex items-center justify-center gap-16 lg:gap-20 mx-8">
              {stackItems.map((item, index) => (
                <div key={`dup-${index}`} className="text-gray-300 text-lg font-medium tracking-tight hover:text-white transition-colors font-geist">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
