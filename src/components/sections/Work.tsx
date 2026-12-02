"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import {
  CAPABILITIES,
  PROJECTS,
  PROFILE,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { cn } from "@/lib/utils";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Enterprise SaaS & ERP",
  "E-Commerce Systems",
  "Creative SaaS & Plugins",
  "Web Platforms & AI",
];

export function Work() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="work" className="pt-24 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Original "What I build" heading & 3 frosted glass cards */}
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl text-white font-geist tracking-tight font-light">
              What I build
            </h2>
            <p className="mt-4 text-xl text-gray-400 font-geist font-light">
              Production-ready SaaS, multi-tenant ERPs, conversion e-commerce &amp; design plugins
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {CAPABILITIES.map((pillar, idx) => (
            <Reveal key={pillar.id} delayMs={idx * 90}>
              <div className="group h-full rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 p-8 hover:from-white/15 hover:to-white/10 transition-all duration-500 hover:scale-[1.02]">
                <h3 className="text-2xl text-white mb-4 font-geist tracking-tight font-light">
                  {pillar.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6 font-geist text-sm sm:text-base">
                  {pillar.description}
                </p>
                <ul className="space-y-3 text-sm text-gray-300">
                  {pillar.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 font-geist">
                      <ArrowRight className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Original "Selected Projects" header + category filter pills */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl lg:text-4xl text-white font-geist tracking-tight font-light">
                Selected Projects
              </h2>
              <p className="mt-2 text-sm text-gray-400 font-geist">
                Click any project card to explore its architecture, anti-fraud systems, and technical breakdown
              </p>
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex self-start sm:self-auto items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur text-white px-4 py-2 text-xs font-medium hover:bg-white/15 transition-all duration-300 font-geist"
            >
              View GitHub
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>

        {/* Minimal glass category tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-10"
          role="tablist"
          aria-label="Project categories"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 font-geist cursor-pointer",
                  isActive
                    ? "bg-white text-black shadow-lg"
                    : "border border-white/15 bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Original 2-column glass project cards with iconic bottom glass overlay bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delayMs={(idx % 2) * 80}>
              <article className="group relative overflow-hidden rounded-2xl bg-black border border-white/10 hover:border-white/25 transition-all duration-500 hover:scale-[1.015] shadow-2xl">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className="relative cursor-pointer focus:outline-none"
                >
                  <ProjectVisual project={project} compact />

                  {/* Hover gradient sheen */}
                  <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                  {/* Original signature frosted bottom glass bar */}
                  <div className="absolute left-2 right-2 bottom-2">
                    <div className="flex flex-wrap gap-2 bg-black/55 border-white/15 border rounded-xl mx-2 my-2 py-3.5 px-4 backdrop-blur-xl items-center justify-between shadow-lg">
                      <div className="min-w-0">
                        <span className="block text-sm sm:text-base font-medium text-white font-geist truncate">
                          {project.title}
                        </span>
                        <span className="block text-[0.65rem] tracking-wider text-gray-300 uppercase font-geist truncate">
                          {project.techStack.slice(0, 3).join(" · ")}
                        </span>
                      </div>

                      <div
                        className="flex items-center gap-2 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 border border-white/15 text-gray-200 hover:bg-white/20 hover:text-white transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${project.title} live site`}
                            className="inline-flex items-center gap-1 rounded-lg bg-white/90 text-black hover:bg-white px-2.5 py-1.5 text-[11px] font-semibold transition-colors font-geist"
                          >
                            Live
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1 rounded-lg bg-white/10 border border-white/15 hover:bg-white/20 px-2.5 py-1.5 text-[11px] font-medium text-white transition-colors font-geist cursor-pointer"
                        >
                          Details
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
