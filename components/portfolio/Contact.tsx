"use client";

import React, { useState } from "react";
import { resumeData } from "@/data/resume";
import { SectionLabel } from "../ui/SectionLabel";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (!resumeData.email) return;
    navigator.clipboard.writeText(resumeData.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div
      className="w-full bg-[#0D0D0D] text-[#E8E6E1]"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E8E6E1]/20 px-6 py-4">
        <SectionLabel number="06" title="DIRECT COMMUNICATION" inverted />
        <span className="text-[11px] font-mono text-[#E8E6E1]/60">06 // CONNECT</span>
      </div>

      <div className="p-6 md:p-14 lg:p-20 flex flex-col justify-between gap-12">
        {/* Giant Headline */}
        <div>
          <span className="block text-xs font-mono uppercase tracking-[0.25em] text-[#E8E6E1]/60 mb-4">
            GET IN TOUCH
          </span>
          <h2 className="text-5xl sm:text-7xl md:text-9xl font-black uppercase tracking-tighter leading-none text-[#E8E6E1]">
            LET&apos;S TALK.
          </h2>
        </div>

        {/* Email and Copy Action */}
        {resumeData.email && (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-y border-[#E8E6E1]/20 py-8">
            <div>
              <span className="block text-[11px] font-mono uppercase tracking-widest text-[#E8E6E1]/60 mb-1">
                PRIMARY INBOX
              </span>
              <a
                href={`mailto:${resumeData.email}`}
                className="text-2xl md:text-4xl font-extrabold text-[#E8E6E1] hover:underline underline-offset-8 transition-all break-all"
              >
                {resumeData.email}
              </a>
            </div>

            <button
              onClick={handleCopyEmail}
              aria-label="Copy email address to clipboard"
              className={`px-6 py-3 border text-xs font-mono font-bold uppercase tracking-widest transition-all ${
                copied
                  ? "bg-[#E8E6E1] text-[#0D0D0D] border-[#E8E6E1]"
                  : "bg-transparent text-[#E8E6E1] border-[#E8E6E1] hover:bg-[#E8E6E1] hover:text-[#0D0D0D]"
              } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E6E1]`}
            >
              {copied ? "✓ COPIED TO CLIPBOARD" : "COPY EMAIL ADDRESS"}
            </button>
          </div>
        )}

        {/* Links & Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
          {/* Location & Status */}
          <div>
            <span className="block text-[10px] font-mono uppercase tracking-widest text-[#E8E6E1]/60 mb-2">
              LOCATION
            </span>
            <p className="font-bold text-[#E8E6E1]">{resumeData.location}</p>
            <p className="text-[#E8E6E1]/70 mt-1">{resumeData.availability}</p>
          </div>

          {/* Direct channels */}
          <div>
            <span className="block text-[10px] font-mono uppercase tracking-widest text-[#E8E6E1]/60 mb-2">
              DIRECT CONTACT
            </span>
            <div className="flex flex-col gap-1.5 font-mono">
              {resumeData.phone && (
                <a
                  href={`tel:${resumeData.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#E8E6E1] text-[#E8E6E1]/80 transition-colors"
                >
                  TEL: {resumeData.phone}
                </a>
              )}
              <a
                href={`mailto:${resumeData.email}`}
                className="hover:text-[#E8E6E1] text-[#E8E6E1]/80 transition-colors"
              >
                MAIL: {resumeData.email}
              </a>
            </div>
          </div>

          {/* Social Profiles */}
          <div>
            <span className="block text-[10px] font-mono uppercase tracking-widest text-[#E8E6E1]/60 mb-2">
              PROFILES & SOCIALS
            </span>
            <div className="flex flex-col gap-2 uppercase tracking-wider font-bold">
              <a
                href={resumeData.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:translate-x-1 text-[#E8E6E1]/80 hover:text-[#E8E6E1] transition-all"
              >
                <span>LINKEDIN</span>
                <span className="font-mono text-xs">↗</span>
              </a>
              <a
                href={resumeData.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:translate-x-1 text-[#E8E6E1]/80 hover:text-[#E8E6E1] transition-all"
              >
                <span>GITHUB</span>
                <span className="font-mono text-xs">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
