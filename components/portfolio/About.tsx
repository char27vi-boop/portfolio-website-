"use client";

import React from "react";
import { resumeData } from "@/data/resume";
import { SectionLabel } from "../ui/SectionLabel";
import { useBlockModal } from "./BlockModal";

export function About() {
  const { openModal } = useBlockModal();

  return (
    <div className="w-full bg-[#E8E6E1]">
      {/* Section Header Bar */}
      <div className="flex items-center justify-between border-b border-[#0D0D0D] px-6 py-4 bg-[#E8E6E1]">
        <SectionLabel number="03" title="ABOUT & BACKGROUND" />
        <span className="text-[11px] font-mono text-[#6F6D68]">OVERVIEW</span>
      </div>

      {/* Main Grid: Metadata column on left, Statement & 3 facts on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full">
        {/* Left Metadata Column (4 cols) */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#0D0D0D] p-6 md:p-8 flex flex-col justify-between gap-8 bg-[#E8E6E1]">
          <div className="flex flex-col gap-6">
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-widest text-[#6F6D68] mb-1">
                CURRENT BASE
              </span>
              <p className="text-sm font-bold text-[#0D0D0D]">{resumeData.location}</p>
              <p className="text-xs text-[#6F6D68] mt-0.5">Undergraduate at IIIT Dharwad</p>
            </div>

            {resumeData.availability && (
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-widest text-[#6F6D68] mb-1">
                  AVAILABILITY
                </span>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                  <p className="text-xs font-bold text-[#0D0D0D]">{resumeData.availability}</p>
                </div>
              </div>
            )}

            <div>
              <span className="block text-[10px] font-mono uppercase tracking-widest text-[#6F6D68] mb-1">
                ACADEMIC STANDING
              </span>
              <p className="text-xs font-mono font-bold text-[#0D0D0D]">
                B.Tech. Computer Science & Eng.
              </p>
              <p className="text-xs text-[#6F6D68]">
                SGPA (Till 4th Sem): <span className="font-bold text-[#0D0D0D]">8.9 / 10.0</span>
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#0D0D0D]/20 text-[11px] font-mono text-[#6F6D68]">
            <span>IIIT DHARWAD // CLASS OF 2027</span>
          </div>
        </div>

        {/* Right Content Area (8 cols) */}
        <div className="lg:col-span-8 flex flex-col">
          {/* Large Statement Cell */}
          <div className="p-6 md:p-10 border-b border-[#0D0D0D]">
            <span className="block text-[10px] font-mono uppercase tracking-widest text-[#6F6D68] mb-3">
              APPROACH
            </span>
            <blockquote className="text-xl md:text-3xl font-extrabold uppercase tracking-tight text-[#0D0D0D] leading-snug">
              &ldquo;{resumeData.about.statement}&rdquo;
            </blockquote>
          </div>

          {/* Three Fact Cells */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0D0D0D]">
            {resumeData.about.facts.map((fact, index) => {
              const handleOpen = () => {
                openModal({
                  categoryLabel: "FOCUS AREA",
                  title: fact.title,
                  subtitle: fact.label.replace("//", "—"),
                  description: fact.description,
                  tags: ["Engineering Focus", "Hands-on Projects"],
                });
              };

              return (
                <div
                  key={index}
                  role="button"
                  tabIndex={0}
                  onClick={handleOpen}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") handleOpen();
                  }}
                  className="p-6 flex flex-col justify-between gap-4 bg-[#E8E6E1] hover:bg-[#0D0D0D] hover:text-[#E8E6E1] transition-colors group cursor-pointer"
                >
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-[#6F6D68] group-hover:text-[#E8E6E1]/60 mb-2">
                      {fact.label.replace("//", "—")}
                    </span>
                    <h3 className="text-sm font-bold uppercase tracking-tight text-[#0D0D0D] group-hover:text-[#E8E6E1] mb-2">
                      {fact.title}
                    </h3>
                    <p className="text-xs text-[#6F6D68] group-hover:text-[#E8E6E1]/80 leading-relaxed">
                      {fact.description}
                    </p>
                  </div>
                  <div className="text-[11px] font-mono text-[#6F6D68] group-hover:text-[#E8E6E1]/70 self-end underline underline-offset-4">
                    DETAILS ↗
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
