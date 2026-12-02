"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ProjectVisual } from "@/components/sections/work/ProjectVisual";
import { cn } from "@/lib/utils";

const ProjectModal = dynamic(
  () =>
    import("@/components/sections/work/ProjectModal").then(
      (mod) => mod.ProjectModal
    ),
  { ssr: false }
);

interface ProjectShowcaseProps {
  categories: readonly ProjectCategory[];
  projects: readonly ProjectItem[];
}

export function ProjectShowcase({
  categories,
  projects,
}: ProjectShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <div
        className="flex flex-wrap items-center gap-2 mb-10"
        role="tablist"
        aria-label="Project categories"
      >
        {categories.map((category) => {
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

                <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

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
                          <GitHubIcon className="w-3.5 h-3.5" />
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

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
