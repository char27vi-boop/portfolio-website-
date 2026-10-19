"use client";

import React from "react";
import { SectionLabel } from "../ui/SectionLabel";
import { useBlockModal } from "./BlockModal";

const achievementsList = [
  {
    badge: "1ST RUNNER-UP",
    title: "Agentica 2.0 Hackathon — IIIT Sri City",
    organization: "IIIT Sri City",
    year: "2026",
    summary:
      "Awarded 1st Runner-Up for architecting CLASSIFYR, an intelligent dual-agent document classification and validation system featuring parallel OCR and multi-LLM verification.",
    points: [
      "Built as a two-agent architecture: classifier identifies document types while independent validator verifies document authenticity and completeness.",
      "Contributed to the frontend results dashboard, persistent document storage library, confidence metrics visualizer, and dark mode.",
      "Supports single-file, folder, ZIP, and CSV batch inputs with parallel OCR and LLM-backed classification and validation.",
    ],
    tags: ["Agentic AI", "Hackathon Winner", "Document Intelligence", "Gemini 2.5 Flash", "Groq"],
    metric: "TOP 2",
    metricLabel: "PODIUM FINISH",
  },
  {
    badge: "OPEN SOURCE",
    title: "GirlScript Summer of Code 2026",
    organization: "GirlScript Foundation",
    year: "2026",
    summary:
      "Selected as Contributor / Mentee in the competitive AI and Autonomous Agents Track to contribute to open-source agentic workflows and production data pipelines.",
    points: [
      "Selected to participate in GirlScript Summer of Code 2026 as a contributor/mentee under the AI/Agents track.",
      "Collaborating on open-source codebases, implementing agent reasoning pipelines, and submitting tested pull requests.",
      "Authoring modular utility components, API wrappers, and technical workflow documentation.",
    ],
    tags: ["Open Source", "Autonomous Agents", "GSSoC '26", "Mentee"],
    metric: "2026",
    metricLabel: "AI/AGENTS TRACK",
  },
  {
    badge: "CERTIFIED",
    title: "Postman API Fundamentals Student Expert",
    organization: "Postman",
    year: "2025",
    summary:
      "Completed learning path covering API concepts, GET/POST/PUT/DELETE requests, parameters, and automated API testing.",
    points: [
      "Mastered foundational HTTP methods (GET, POST, PUT, DELETE) and query parameters.",
      "Created automated assertion test suites inside Postman collections.",
      "Demonstrated end-to-end collection execution using the Postman Runner.",
    ],
    tags: ["REST APIs", "Postman", "Integration Testing", "Automation"],
    metric: "100%",
    metricLabel: "CERTIFIED",
  },
  {
    badge: "ACADEMICS",
    title: "B.Tech Computer Science & Engineering",
    organization: "Indian Institute of Information Technology (IIIT) Dharwad",
    year: "2023 – 2027",
    summary:
      "Maintaining an exceptional cumulative SGPA of 8.9 through the 4th semester of the Computer Science and Engineering curriculum.",
    points: [
      "Ranked among top academic performers in CSE cohort at IIIT Dharwad.",
      "Coursework in Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks.",
      "Active participant in technical symposiums and academic research initiatives.",
    ],
    tags: ["B.Tech CSE", "SGPA 8.9", "Algorithms & Systems", "Core CS"],
    metric: "8.9",
    metricLabel: "CUMULATIVE SGPA",
  },
];

export function Achievements() {
  const { openModal } = useBlockModal();

  return (
    <div className="w-full bg-[#E8E6E1]">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-[#0D0D0D] px-6 py-4 bg-[#E8E6E1]">
        <SectionLabel number="02" title="KEY ACHIEVEMENTS & HONORS" />
        <span className="text-[11px] font-mono text-[#6F6D68]">
          [ {achievementsList.length} HONORS ]
        </span>
      </div>

      {/* 2x2 Grid of Achievement Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 divide-[#0D0D0D]">
        {achievementsList.map((item, index) => {
          const isRightCol = index % 2 === 1;
          const isBottomRow = index >= achievementsList.length - 2;

          return (
            <div
              key={index}
              role="button"
              tabIndex={0}
              onClick={() =>
                openModal({
                  categoryLabel: "ACHIEVEMENT DETAILS",
                  title: item.title,
                  subtitle: item.organization,
                  period: item.year,
                  description: item.summary,
                  points: item.points,
                  tags: item.tags,
                  metric: { value: item.metric, label: item.metricLabel },
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  openModal({
                    categoryLabel: "ACHIEVEMENT DETAILS",
                    title: item.title,
                    subtitle: item.organization,
                    period: item.year,
                    description: item.summary,
                    points: item.points,
                    tags: item.tags,
                    metric: { value: item.metric, label: item.metricLabel },
                  });
                }
              }}
              className={`p-6 md:p-8 flex flex-col justify-between gap-6 bg-[#E8E6E1] hover:bg-[#0D0D0D] hover:text-[#E8E6E1] focus-visible:bg-[#0D0D0D] focus-visible:text-[#E8E6E1] transition-colors group cursor-pointer ${
                !isRightCol ? "md:border-r border-[#0D0D0D]" : ""
              } ${!isBottomRow ? "md:border-b border-[#0D0D0D]" : ""}`}
            >
              <div>
                {/* Top identifier */}
                <div className="flex items-center justify-between border-b border-[#0D0D0D]/20 group-hover:border-[#E8E6E1]/20 pb-3 mb-4">
                  <span className="text-[10px] font-mono px-2 py-0.5 border border-[#0D0D0D] group-hover:border-[#E8E6E1] font-bold uppercase">
                    {item.badge}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#0D0D0D] group-hover:text-[#E8E6E1]">
                    {item.year}
                  </span>
                </div>

                {/* Metric and Headline */}
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-lg md:text-xl font-black uppercase tracking-tight text-[#0D0D0D] group-hover:text-[#E8E6E1] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs font-mono text-[#6F6D68] group-hover:text-[#E8E6E1]/70 mt-1 uppercase">
                      {item.organization}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-2xl md:text-3xl font-black font-mono text-[#0D0D0D] group-hover:text-[#E8E6E1]">
                      {item.metric}
                    </span>
                    <span className="block text-[9px] font-mono uppercase tracking-widest text-[#6F6D68] group-hover:text-[#E8E6E1]/60">
                      {item.metricLabel}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-xs md:text-sm text-[#0D0D0D] group-hover:text-[#E8E6E1]/90 leading-relaxed mb-4">
                  {item.summary}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono border border-[#0D0D0D]/60 group-hover:border-[#E8E6E1]/60 px-2 py-0.5 text-[#0D0D0D] group-hover:text-[#E8E6E1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-4 border-t border-[#0D0D0D]/10 group-hover:border-[#E8E6E1]/20 flex items-center justify-between text-[11px] font-mono text-[#6F6D68] group-hover:text-[#E8E6E1]/70">
                <span className="underline underline-offset-4">CLICK FOR DETAILS</span>
                <span className="font-bold">↗</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
