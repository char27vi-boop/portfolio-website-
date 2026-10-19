"use client";

import React from "react";
import { resumeData } from "@/data/resume";
import { SectionLabel } from "../ui/SectionLabel";
import { useBlockModal } from "./BlockModal";

export function Skills() {
  const { openModal } = useBlockModal();

  if (!resumeData.skills || resumeData.skills.length === 0) {
    return null;
  }

  return (
    <div className="w-full bg-[#E8E6E1]">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-[#0D0D0D] px-6 py-4 bg-[#E8E6E1]">
        <SectionLabel number="06" title="TECHNICAL CAPABILITIES & PROFICIENCIES" />
        <span className="text-[11px] font-mono text-[#6F6D68]">
          [ {resumeData.skills.reduce((acc, g) => acc + g.items.length, 0)} SKILLS ]
        </span>
      </div>

      {/* Prominent Category Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y lg:divide-y-0 divide-[#0D0D0D]">
        {resumeData.skills.map((skillGroup, index) => {
          const isLastInRow = (index + 1) % 3 === 0;
          const isBottomGroup = index >= resumeData.skills.length - 3;

          const handleOpenCategory = (clickedSkill?: string) => {
            openModal({
              categoryLabel: "SKILLS OVERVIEW",
              title: clickedSkill ? `${clickedSkill} (${skillGroup.category})` : skillGroup.category,
              subtitle: `CATEGORY 0${index + 1} — ${skillGroup.category}`,
              description: `Proficiencies and applied project tooling under ${skillGroup.category}. Used across hackathons, quantitative pipelines, and research projects.`,
              tags: skillGroup.items,
              points: [
                `Hands-on implementation experience in academic and open-source tracks.`,
                `Applied across CLASSIFYR, Financial Market News Pipeline, and 6G communications investigations.`,
              ],
            });
          };

          return (
            <div
              key={index}
              className={`p-6 md:p-8 flex flex-col justify-between gap-6 bg-[#E8E6E1] ${
                !isLastInRow ? "lg:border-r border-[#0D0D0D]" : ""
              } ${!isBottomGroup ? "lg:border-b border-[#0D0D0D]" : ""}`}
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center justify-between pb-3 border-b-2 border-[#0D0D0D] mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#0D0D0D]" />
                    <h3 className="text-sm md:text-base font-black uppercase tracking-tight text-[#0D0D0D]">
                      {skillGroup.category}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#6F6D68] px-2 py-0.5 border border-[#0D0D0D]">
                    0{index + 1}
                  </span>
                </div>

                {/* Big, Highlighted Editorial Skill Tiles */}
                <div className="flex flex-wrap gap-2.5">
                  {skillGroup.items.map((item, iIdx) => (
                    <button
                      key={iIdx}
                      onClick={() => handleOpenCategory(item)}
                      className="group flex items-center gap-2.5 border-2 border-[#0D0D0D] px-3.5 py-2.5 bg-[#E8E6E1] hover:bg-[#0D0D0D] hover:text-[#E8E6E1] focus-visible:bg-[#0D0D0D] focus-visible:text-[#E8E6E1] shadow-[3px_3px_0px_0px_#0D0D0D] hover:shadow-[4px_4px_0px_0px_#0D0D0D] hover:-translate-y-0.5 transition-all cursor-pointer text-left focus-visible:outline-none"
                    >
                      <span className="w-1.5 h-1.5 bg-[#0D0D0D] group-hover:bg-[#E8E6E1] transition-colors flex-shrink-0" />
                      <span className="text-xs md:text-sm font-black uppercase tracking-tight leading-none text-[#0D0D0D] group-hover:text-[#E8E6E1] transition-colors">
                        {item}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Footer */}
              <div className="pt-4 mt-6 border-t border-[#0D0D0D]/20 flex items-center justify-between text-[11px] font-mono text-[#6F6D68]">
                <span>CATEGORY 0{index + 1}</span>
                <span className="font-bold text-[#0D0D0D]">[{skillGroup.items.length} SKILLS]</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
