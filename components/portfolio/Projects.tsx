"use client";

import React from "react";
import { resumeData } from "@/data/resume";
import { SectionLabel } from "../ui/SectionLabel";
import { useBlockModal } from "./BlockModal";

export function Projects() {
  const { openModal } = useBlockModal();

  if (!resumeData.projects || resumeData.projects.length === 0) {
    return null;
  }

  return (
    <div className="w-full bg-[#E8E6E1]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#0D0D0D] px-6 py-4 bg-[#E8E6E1]">
        <SectionLabel number="04" title="FEATURED PROJECTS & SYSTEMS" />
        <span className="text-[11px] font-mono text-[#6F6D68]">
          [ {resumeData.projects.length} PROJECTS ]
        </span>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 divide-[#0D0D0D]">
        {resumeData.projects.map((project, index) => {
          const isRightCol = index % 2 === 1;
          const isBottomRow = index >= resumeData.projects.length - 2;

          const handleOpen = () => {
            openModal({
              categoryLabel: "PROJECT DETAILS",
              title: project.title,
              subtitle: project.subtitle,
              period: project.year,
              description: project.description,
              points: project.points,
              tags: project.technologies,
              link: {
                label: "VIEW SOURCE CODE ON GITHUB",
                url: project.repoUrl,
              },
            });
          };

          return (
            <article
              id={`project-${project.id}`}
              key={project.id}
              tabIndex={0}
              role="button"
              onClick={handleOpen}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleOpen();
                }
              }}
              className={`p-6 md:p-10 flex flex-col justify-between gap-8 bg-[#E8E6E1] hover:bg-[#0D0D0D] hover:text-[#E8E6E1] focus-visible:bg-[#0D0D0D] focus-visible:text-[#E8E6E1] transition-colors group cursor-pointer ${
                !isRightCol ? "md:border-r border-[#0D0D0D]" : ""
              } ${!isBottomRow ? "md:border-b border-[#0D0D0D]" : ""}`}
            >
              <div className="flex flex-col gap-5">
                {/* Header info */}
                <div className="flex items-center justify-between border-b border-[#0D0D0D]/20 group-hover:border-[#E8E6E1]/20 pb-3">
                  <span className="font-mono text-xs font-bold text-[#0D0D0D] group-hover:text-[#E8E6E1]">
                    {project.category}
                  </span>
                  <div className="flex items-center gap-2">
                    {project.award && (
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 border border-[#0D0D0D] group-hover:border-[#E8E6E1] text-[#0D0D0D] group-hover:text-[#E8E6E1]">
                        {project.award}
                      </span>
                    )}
                    <span className="text-xs font-mono text-[#6F6D68] group-hover:text-[#E8E6E1]/60">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-[#0D0D0D] group-hover:text-[#E8E6E1] leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#6F6D68] group-hover:text-[#E8E6E1]/70 mt-1">
                    {project.subtitle}
                  </p>
                </div>

                {/* Project Bullet Points */}
                {project.points && project.points.length > 0 && (
                  <ul className="space-y-2.5 pt-1">
                    {project.points.map((pt, pIdx) => (
                      <li
                        key={pIdx}
                        className="text-xs md:text-sm text-[#0D0D0D] group-hover:text-[#E8E6E1]/90 leading-relaxed flex items-start gap-2"
                      >
                        <span className="font-mono text-[10px] mt-1 text-[#6F6D68] group-hover:text-[#E8E6E1]/50 flex-shrink-0">
                          —
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Technologies Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-mono border border-[#0D0D0D] group-hover:border-[#E8E6E1] px-2.5 py-0.5 text-[#0D0D0D] group-hover:text-[#E8E6E1] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-6 border-t border-[#0D0D0D]/20 group-hover:border-[#E8E6E1]/20 flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-widest text-[#0D0D0D] group-hover:text-[#E8E6E1] underline underline-offset-4">
                  CLICK TO EXPAND PROJECT
                </span>
                <span className="font-mono text-sm group-hover:translate-x-1 transition-transform">
                  ↗
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
