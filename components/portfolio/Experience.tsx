"use client";

import React from "react";
import { resumeData } from "@/data/resume";
import { SectionLabel } from "../ui/SectionLabel";
import { useBlockModal } from "./BlockModal";

export function Experience() {
  const { openModal } = useBlockModal();

  if (!resumeData.experience || resumeData.experience.length === 0) {
    return null;
  }

  return (
    <div className="w-full bg-[#E8E6E1]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#0D0D0D] px-6 py-4 bg-[#E8E6E1]">
        <SectionLabel number="05" title="EXPERIENCE & ENGAGEMENTS" />
        <span className="text-[11px] font-mono text-[#6F6D68]">
          [ {resumeData.experience.length} ROLES ]
        </span>
      </div>

      {/* Experience Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0D0D0D]">
        {resumeData.experience.map((item, index) => {
          const handleOpen = () => {
            openModal({
              categoryLabel: "EXPERIENCE DETAILS",
              title: item.company,
              subtitle: item.role,
              period: item.period,
              location: item.location,
              points: item.points,
            });
          };

          return (
            <div
              key={index}
              role="button"
              tabIndex={0}
              onClick={handleOpen}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleOpen();
                }
              }}
              className="p-6 md:p-8 flex flex-col justify-between gap-6 bg-[#E8E6E1] hover:bg-[#0D0D0D] hover:text-[#E8E6E1] focus-visible:bg-[#0D0D0D] focus-visible:text-[#E8E6E1] transition-colors group cursor-pointer select-text"
            >
              <div>
                {/* Header meta */}
                <div className="flex items-center justify-between text-[11px] font-mono text-[#6F6D68] group-hover:text-[#E8E6E1]/60 uppercase tracking-widest mb-4">
                  <span>ROLE 0{index + 1}</span>
                  <span className="font-bold text-[#0D0D0D] group-hover:text-[#E8E6E1]">{item.period}</span>
                </div>

                {/* Title & Company */}
                <h3 className="text-lg md:text-xl font-black uppercase tracking-tight text-[#0D0D0D] group-hover:text-[#E8E6E1] leading-snug">
                  {item.company}
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#6F6D68] group-hover:text-[#E8E6E1]/90 mt-1 mb-1">
                  {item.role}
                </p>
                {item.location && (
                  <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-[#6F6D68] group-hover:text-[#E8E6E1]/50 mb-6">
                    {item.location}
                  </span>
                )}

                {/* Bullet points */}
                <ul className="space-y-3 mt-4">
                  {item.points.map((point, pIdx) => (
                    <li
                      key={pIdx}
                      className="text-xs leading-relaxed text-[#0D0D0D] group-hover:text-[#E8E6E1]/90 flex items-start gap-2"
                    >
                      <span className="font-mono text-[10px] mt-0.5 text-[#6F6D68] group-hover:text-[#E8E6E1]/50">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer marker */}
              <div className="pt-6 border-t border-[#0D0D0D]/10 group-hover:border-[#E8E6E1]/20 flex items-center justify-between text-[11px] font-mono text-[#6F6D68] group-hover:text-[#E8E6E1]/70">
                <span className="underline underline-offset-4">VIEW FULL ROLE</span>
                <span className="font-bold">↗</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
