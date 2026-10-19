"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";

export function HeroFigure() {
  const scrollToWork = () => {
    const el = document.getElementById("work");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative flex flex-col justify-between h-full min-h-[520px] md:min-h-[660px] overflow-hidden bg-[#E8E6E1] p-6 md:p-8 select-none">
      {/* Top Monogram */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#0D0D0D] pb-3 text-xs uppercase tracking-widest font-bold">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 bg-[#0D0D0D]" />
          <span>{`${resumeData.initials} // ${resumeData.name}`}</span>
        </div>
        <span className="text-[#6F6D68]">PORTFOLIO // 2026</span>
      </div>

      {/* Oversized Background Initials (Cropped by column edges) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-[0.07] z-0 leading-none"
      >
        <span className="text-[34vw] md:text-[24vw] font-black tracking-tighter text-[#0D0D0D] transform translate-y-6">
          {resumeData.initials}
        </span>
      </div>

      {/* Main Focal Portrait: Charvi Mantri */}
      <div className="relative z-10 flex-1 flex items-center justify-center my-auto py-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative w-full max-w-[320px] md:max-w-[390px] aspect-[3/4] border-2 border-[#0D0D0D] shadow-[6px_6px_0px_0px_#0D0D0D] md:shadow-[8px_8px_0px_0px_#0D0D0D] overflow-hidden group bg-[#0D0D0D]"
        >
          {/* Real Portrait of Charvi Mantri */}
          <Image
            src="/images/charvi.jpg"
            alt={resumeData.name}
            fill
            priority
            sizes="(max-width: 768px) 320px, 390px"
            className="object-cover object-[center_20%] grayscale contrast-[1.08] brightness-[0.98] group-hover:grayscale-0 transition-all duration-700 ease-out"
          />

          {/* Corner Badge */}
          <div
            aria-hidden="true"
            className="absolute top-2 left-2 text-[9px] font-mono font-bold text-[#E8E6E1] bg-[#0D0D0D]/80 backdrop-blur-sm px-2 py-0.5 border border-[#E8E6E1]/40 uppercase tracking-widest z-10"
          >
            CHARVI MANTRI
          </div>

          <div
            aria-hidden="true"
            className="absolute top-2 right-2 text-xs font-mono text-[#E8E6E1] z-10 drop-shadow"
          >
            +
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 text-[9px] font-mono text-[#E8E6E1]/80 z-10 bg-[#0D0D0D]/70 px-1.5 py-0.5"
          >
            IIIT DHARWAD // CSE
          </div>

          {/* Floating Translucent Circular VIEW WORK Button */}
          <motion.button
            onClick={scrollToWork}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Scroll to featured projects section"
            className="group/btn absolute right-3 md:right-5 bottom-4 md:bottom-6 z-20 w-22 h-22 md:w-26 md:h-26 rounded-full border-2 border-[#0D0D0D] bg-[#E8E6E1]/90 backdrop-blur-md shadow-[4px_4px_0px_0px_#0D0D0D] flex flex-col items-center justify-center text-center p-2 hover:bg-[#0D0D0D] hover:text-[#E8E6E1] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D0D0D]"
          >
            <span className="text-[10px] md:text-[11px] font-extrabold uppercase tracking-[0.2em] leading-tight text-[#0D0D0D] group-hover/btn:text-[#E8E6E1] transition-colors">
              VIEW<br />WORK
            </span>
            <span className="text-xs font-mono mt-0.5 text-[#0D0D0D] group-hover/btn:text-[#E8E6E1] group-hover/btn:translate-y-0.5 transition-all">
              ↓
            </span>
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom Bar: Registered Mark and Coordinate Labels */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#0D0D0D] pt-3 text-[11px] font-mono uppercase tracking-widest text-[#6F6D68]">
        <div className="flex items-center gap-1 font-bold text-[#0D0D0D]">
          <span>®</span>
          <span>{resumeData.name.toUpperCase()}</span>
        </div>
        <div>
          <span>PORTFOLIO — EDITORIAL EDITION</span>
        </div>
      </div>
    </div>
  );
}
