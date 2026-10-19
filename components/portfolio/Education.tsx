"use client";

import React from "react";
import { resumeData } from "@/data/resume";
import { SectionLabel } from "../ui/SectionLabel";
import { useBlockModal } from "./BlockModal";

export function Education() {
  const { openModal } = useBlockModal();
  const hasEducation = resumeData.education && resumeData.education.length > 0;
  const hasCertifications =
    resumeData.certifications && resumeData.certifications.length > 0;

  if (!hasEducation && !hasCertifications) {
    return null;
  }

  return (
    <div className="w-full bg-[#E8E6E1]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#0D0D0D] px-6 py-4 bg-[#E8E6E1]">
        <SectionLabel number="07" title="EDUCATION & CERTIFICATIONS" />
        <span className="text-[11px] font-mono text-[#6F6D68]">ACADEMIC BACKGROUND</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#0D0D0D]">
        {/* Education Column (5 cols) */}
        {hasEducation && (
          <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between gap-6">
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-widest text-[#6F6D68] mb-4">
                DEGREE PROGRAM
              </span>
              {resumeData.education.map((edu, idx) => {
                const handleOpen = () => {
                  openModal({
                    categoryLabel: "EDUCATION DETAILS",
                    title: edu.institution,
                    subtitle: edu.degree,
                    period: edu.period,
                    location: edu.location,
                    metric: { value: edu.grade.replace(/[^0-9.]/g, "") || "8.9", label: "CUMULATIVE SGPA" },
                    description: "Full-time Bachelor of Technology in Computer Science and Engineering at IIIT Dharwad.",
                    tags: ["Data Structures & Algorithms", "DBMS", "Computer Networks", "Operating Systems", "Discrete Math"],
                  });
                };

                return (
                  <div
                    key={idx}
                    role="button"
                    tabIndex={0}
                    onClick={handleOpen}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") handleOpen();
                    }}
                    className="space-y-3 cursor-pointer p-4 -m-4 rounded hover:bg-[#0D0D0D] hover:text-[#E8E6E1] transition-colors group"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-[#6F6D68] group-hover:text-[#E8E6E1]/70">
                      <span>{edu.period}</span>
                      <span>{edu.location}</span>
                    </div>
                    <h3 className="text-xl font-black uppercase tracking-tight text-[#0D0D0D] group-hover:text-[#E8E6E1]">
                      {edu.institution}
                    </h3>
                    <p className="text-sm font-bold text-[#0D0D0D] group-hover:text-[#E8E6E1]">{edu.degree}</p>
                    <div className="inline-block px-3 py-1 border border-[#0D0D0D] group-hover:border-[#E8E6E1] bg-[#0D0D0D] text-[#E8E6E1] text-xs font-mono font-bold">
                      {edu.grade}
                    </div>
                    <div className="pt-2 text-[11px] font-mono text-[#6F6D68] group-hover:text-[#E8E6E1]/70 underline underline-offset-4">
                      CLICK TO VIEW DETAILS ↗
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#0D0D0D]/10 text-[10px] font-mono text-[#6F6D68]">
              <span>IIIT DHARWAD // CSE</span>
            </div>
          </div>
        )}

        {/* Certifications & Achievements Column (7 cols) */}
        {hasCertifications && (
          <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6">
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-widest text-[#6F6D68] mb-4">
                CERTIFICATIONS & LEARNING PATHS
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {resumeData.certifications.map((cert, cIdx) => {
                  const handleOpen = () => {
                    openModal({
                      categoryLabel: "CERTIFICATION DETAILS",
                      title: cert.title,
                      subtitle: cert.issuer,
                      period: cert.year,
                      description: cert.description,
                      tags: ["Certified", cert.issuer, "2025/2026"],
                    });
                  };

                  return (
                    <div
                      key={cIdx}
                      role="button"
                      tabIndex={0}
                      onClick={handleOpen}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") handleOpen();
                      }}
                      className="p-4 border border-[#0D0D0D] bg-[#E8E6E1] hover:bg-[#0D0D0D] hover:text-[#E8E6E1] transition-colors group flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[10px] font-mono text-[#6F6D68] group-hover:text-[#E8E6E1]/60 mb-2">
                          <span>{cert.issuer}</span>
                          <span className="font-bold text-[#0D0D0D] group-hover:text-[#E8E6E1]">{cert.year}</span>
                        </div>
                        <h4 className="text-xs font-bold uppercase tracking-tight text-[#0D0D0D] group-hover:text-[#E8E6E1] mb-2 leading-snug">
                          {cert.title}
                        </h4>
                        {cert.description && (
                          <p className="text-[11px] text-[#6F6D68] group-hover:text-[#E8E6E1]/80 leading-relaxed">
                            {cert.description}
                          </p>
                        )}
                      </div>
                      <div className="mt-3 pt-2 border-t border-[#0D0D0D]/10 group-hover:border-[#E8E6E1]/20 text-[10px] font-mono text-[#6F6D68] group-hover:text-[#E8E6E1]/70 self-end underline underline-offset-4">
                        VIEW ↗
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-[#0D0D0D]/10 text-[10px] font-mono text-[#6F6D68]">
              <span>VERIFIED CREDENTIALS</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
