"use client";

import React from "react";
import { resumeData } from "@/data/resume";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      role="contentinfo"
      className="w-full bg-[#E8E6E1] text-[#0D0D0D] border-t border-[#0D0D0D] px-6 py-8 select-none"
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Left: Copyright and Name */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#0D0D0D]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#0D0D0D]">
              © 2026 {resumeData.name.toUpperCase()}
            </span>
          </div>
          <p className="text-[11px] font-mono text-[#6F6D68]">
            COMPUTER SCIENCE & ENGINEERING — IIIT DHARWAD.
          </p>
        </div>

        {/* Center: Restrained Sign-off */}
        <div className="text-xs font-mono text-[#6F6D68] uppercase tracking-wider">
          <span>IIIT DHARWAD // CSE — CLASS OF 2027</span>
        </div>

        {/* Right: Back to Top Button */}
        <div>
          <button
            onClick={scrollToTop}
            aria-label="Back to top of page"
            className="flex items-center gap-2 px-4 py-2 border border-[#0D0D0D] text-[11px] font-bold uppercase tracking-widest text-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-[#E8E6E1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D0D0D]"
          >
            <span>BACK TO TOP</span>
            <span className="font-mono">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
