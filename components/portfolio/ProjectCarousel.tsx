"use client";

import React, { useState } from "react";
import { Project } from "@/data/resume";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectCarouselProps {
  projects: Project[];
}

export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!projects || projects.length === 0) {
    return (
      <div className="p-4 border border-[#0D0D0D] text-xs font-mono text-[#6F6D68]">
        NO FEATURED PROJECTS
      </div>
    );
  }

  const currentProject = projects[currentIndex];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const scrollToProject = () => {
    const el = document.getElementById(`project-${currentProject.id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      const workEl = document.getElementById("work");
      if (workEl) workEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Header with counter and controls */}
      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[#6F6D68]">
        <span>FEATURED WORK [{currentIndex + 1}/{projects.length}]</span>
        <div className="flex items-center gap-1">
          <button
            onClick={handlePrev}
            aria-label="Previous featured project"
            disabled={projects.length <= 1}
            className="w-6 h-6 border border-[#0D0D0D] flex items-center justify-center font-mono text-xs hover:bg-[#0D0D0D] hover:text-[#E8E6E1] disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            ←
          </button>
          <button
            onClick={handleNext}
            aria-label="Next featured project"
            disabled={projects.length <= 1}
            className="w-6 h-6 border border-[#0D0D0D] flex items-center justify-center font-mono text-xs hover:bg-[#0D0D0D] hover:text-[#E8E6E1] disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            →
          </button>
        </div>
      </div>

      {/* Circular Preview Controller */}
      <div
        onClick={scrollToProject}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            scrollToProject();
          }
        }}
        aria-label={`View project details for ${currentProject.title}`}
        className="group relative cursor-pointer flex items-center gap-4 border border-[#0D0D0D] p-3 hover:bg-[#0D0D0D] hover:text-[#E8E6E1] transition-all"
      >
        {/* Circular Emblem / Visual Indicator */}
        <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full border border-[#0D0D0D] group-hover:border-[#E8E6E1] flex-shrink-0 flex items-center justify-center bg-[#E8E6E1] group-hover:bg-[#0D0D0D] transition-colors overflow-hidden">
          {/* Animated concentric ring */}
          <div className="absolute inset-1 rounded-full border border-dashed border-[#0D0D0D]/40 group-hover:border-[#E8E6E1]/40" />
          <span className="font-extrabold text-sm md:text-base font-mono text-[#0D0D0D] group-hover:text-[#E8E6E1]">
            {currentProject.id}
          </span>
        </div>

        {/* Project Caption */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProject.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
            >
              <span className="block text-[10px] font-mono uppercase tracking-widest text-[#6F6D68] group-hover:text-[#E8E6E1]/70 truncate">
                {currentProject.category}
              </span>
              <h4 className="text-xs md:text-sm font-bold uppercase tracking-tight text-[#0D0D0D] group-hover:text-[#E8E6E1] line-clamp-1">
                {currentProject.title.split("—")[0].trim()}
              </h4>
              <p className="text-[11px] text-[#6F6D68] group-hover:text-[#E8E6E1]/80 line-clamp-2 mt-0.5 leading-tight">
                {currentProject.shortDescription}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="self-center pr-1 text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity">
          ↗
        </div>
      </div>
    </div>
  );
}
