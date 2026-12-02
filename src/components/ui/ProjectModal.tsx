"use client";

import React, { useEffect } from "react";
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Cpu,
  AlertCircle,
  Lock,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2rem] border border-white/15 bg-zinc-950/95 backdrop-blur-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/10 bg-zinc-950/90 backdrop-blur-xl px-6 py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-geist">
              <span>{project.category}</span>
              <span className="text-gray-600">·</span>
              <span className="text-gray-400">{project.year}</span>
            </div>
            <h3
              id="project-modal-title"
              className="text-lg sm:text-xl font-light text-white tracking-tight truncate font-geist"
            >
              {project.title} — <span className="text-gray-300">{project.subtitle}</span>
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-gray-200 hover:bg-white/20 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Visual preview */}
        <div className="px-6 pt-6">
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <ProjectVisual project={project} />
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="text-[11px] text-gray-400 uppercase tracking-wider font-geist">
                  {metric.label}
                </div>
                <div className="mt-1 text-sm font-medium text-white font-geist">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>

          {/* Challenge & Architecture */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-gray-300 mb-2 font-geist">
                <AlertCircle className="w-4 h-4 text-emerald-400" />
                Problem Solved
              </div>
              <p className="text-sm text-gray-300 leading-relaxed font-geist">
                {project.problem}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-emerald-400 mb-2 font-geist">
                <Cpu className="w-4 h-4" />
                System Architecture
              </div>
              <p className="text-sm text-gray-200 leading-relaxed font-geist">
                {project.architecture}
              </p>
            </div>
          </div>

          {/* Key Engineering Highlights */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h4 className="text-xs uppercase tracking-wider text-gray-400 mb-3.5 font-geist">
              Key Production Features &amp; Engineering Decisions
            </h4>
            <ul className="space-y-3">
              {project.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed font-geist"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-xs uppercase tracking-wider text-gray-400 mb-3 font-geist">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-200 font-geist"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
            <div className="text-xs text-gray-400 flex items-center gap-2 font-geist">
              {project.statusNote ? (
                <>
                  <Lock className="w-3.5 h-3.5 text-gray-500" />
                  <span>{project.statusNote}</span>
                </>
              ) : (
                <span>Role: {project.role}</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/15 px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors font-geist"
                >
                  <Github className="w-4 h-4" />
                  View GitHub
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white text-black hover:bg-gray-200 px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors font-geist"
                >
                  Visit Live Site
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
