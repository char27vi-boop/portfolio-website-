"use client";

import React, { useState } from "react";
import { resumeData } from "@/data/resume";
import { HeroFigure } from "./HeroFigure";
import { ProjectCarousel } from "./ProjectCarousel";
import { MenuOverlay } from "./MenuOverlay";

export function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div
      className="w-full bg-[#E8E6E1]"
    >
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* ========================================================= */}
      {/* DESKTOP 3-COLUMN COMPOSITION (>= 900px)                  */}
      {/* Proportions: ~23% / 51% / 26%                            */}
      {/* ========================================================= */}
      <div className="hidden min-[900px]:grid grid-cols-[23%_51%_26%] w-full">
        {/* ------------------------------------------------------- */}
        {/* LEFT COLUMN: 4 Vertically Stacked Cells                 */}
        {/* ------------------------------------------------------- */}
        <div className="flex flex-col border-r border-[#0D0D0D] justify-between">
          {/* Cell 1: Black Menu Bar */}
          <div className="bg-[#0D0D0D] text-[#E8E6E1] p-5 flex items-center justify-between border-b border-[#0D0D0D]">
            <button
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
              className="flex items-center gap-3 w-full justify-between text-xs font-bold uppercase tracking-[0.25em] hover:text-[#E8E6E1]/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E6E1]"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#E8E6E1]" />
                <span>MENU</span>
              </div>
              <div className="flex flex-col gap-1 w-5" aria-hidden="true">
                <span className="w-full h-0.5 bg-[#E8E6E1]" />
                <span className="w-full h-0.5 bg-[#E8E6E1]" />
                <span className="w-3/4 h-0.5 bg-[#E8E6E1] self-end" />
              </div>
            </button>
          </div>

          {/* Cell 2: Introduction */}
          <div className="p-6 border-b border-[#0D0D0D] flex-1 flex flex-col justify-center gap-3">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#6F6D68] uppercase tracking-widest">
              <span>ABOUT</span>
              <span>© 2026</span>
            </div>
            <div>
              <h1 className="text-2xl font-black uppercase tracking-tight text-[#0D0D0D] leading-none">
                {resumeData.name}
              </h1>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6F6D68] mt-1">
                {resumeData.shortRole}
              </p>
            </div>
            <p className="text-xs text-[#0D0D0D] leading-relaxed line-clamp-4">
              {resumeData.summary}
            </p>
          </div>

          {/* Cell 3: Statistics */}
          {resumeData.statistics && (
            <div className="p-6 border-b border-[#0D0D0D] bg-[#E8E6E1]">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl lg:text-5xl font-black tracking-tight text-[#0D0D0D]">
                      {resumeData.statistics.value}
                    </span>
                    <span className="text-xl font-bold text-[#6F6D68]">+</span>
                  </div>
                  <span className="block text-[11px] font-bold uppercase tracking-widest text-[#0D0D0D] mt-1">
                    {resumeData.statistics.label}
                  </span>
                  <span className="block text-[10px] font-mono text-[#6F6D68] mt-0.5">
                    {resumeData.statistics.context}
                  </span>
                </div>
                <span className="text-xs font-mono text-[#6F6D68]">ACADEMICS</span>
              </div>
            </div>
          )}

          {/* Cell 4: Editorial Statement */}
          <div className="p-6 bg-[#E8E6E1]">
            <span className="block text-[10px] font-mono uppercase tracking-widest text-[#6F6D68] mb-2">
              CORE DIRECTION
            </span>
            <p className="text-sm font-extrabold uppercase leading-snug tracking-tight text-[#0D0D0D]">
              {resumeData.editorialStatement}
            </p>
          </div>
        </div>

        {/* ------------------------------------------------------- */}
        {/* CENTER COLUMN: Focal Hero Figure                        */}
        {/* ------------------------------------------------------- */}
        <div className="border-r border-[#0D0D0D]">
          <HeroFigure />
        </div>

        {/* ------------------------------------------------------- */}
        {/* RIGHT COLUMN: 4 Visual Blocks                           */}
        {/* ------------------------------------------------------- */}
        <div className="flex flex-col justify-between">
          {/* Block 1: Minimal Uppercase Navigation */}
          <nav
            aria-label="Quick section navigation"
            className="p-5 border-b border-[#0D0D0D] flex items-center justify-between"
          >
            <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-[0.2em]">
              <a
                href="#work"
                className="hover:text-[#6F6D68] transition-colors focus-visible:outline-none focus-visible:underline"
              >
                WORK
              </a>
              <a
                href="#about"
                className="hover:text-[#6F6D68] transition-colors focus-visible:outline-none focus-visible:underline"
              >
                ABOUT
              </a>
              <a
                href="#contact"
                className="hover:text-[#6F6D68] transition-colors focus-visible:outline-none focus-visible:underline"
              >
                CONTACT
              </a>
            </div>
            <span className="text-[10px] font-mono text-[#6F6D68]">01-06</span>
          </nav>

          {/* Block 2: Featured Project Preview Carousel */}
          <div className="p-6 border-b border-[#0D0D0D]">
            <ProjectCarousel projects={resumeData.projects} />
          </div>

          {/* Block 3: Row of Plus Markers */}
          <div
            aria-hidden="true"
            className="px-6 py-4 border-b border-[#0D0D0D] flex items-center justify-between text-xs font-mono text-[#6F6D68] select-none tracking-widest"
          >
            <span>+</span>
            <span>+</span>
            <span>+</span>
            <span>+</span>
            <span>+</span>
            <span>+</span>
            <span>+</span>
            <span>+</span>
          </div>

          {/* Block 4: Tagline & Short Paragraph */}
          <div className="p-6 flex-1 flex flex-col justify-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#6F6D68] mb-1">
              ENGINEERING FOCUS
            </span>
            <h2 className="text-lg lg:text-xl font-black uppercase tracking-tight text-[#0D0D0D] leading-tight mb-2">
              {resumeData.heroTagline.title}
              <br />
              {resumeData.heroTagline.subtitle}
            </h2>
            <p className="text-xs text-[#6F6D68] leading-relaxed">
              {resumeData.heroTagline.paragraph}
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* RESPONSIVE MOBILE / TABLET STACK (< 900px)               */}
      {/* Ordered exactly per specification:                       */}
      {/* 1. Menu bar                                              */}
      {/* 2. Center figure                                         */}
      {/* 3. Introduction                                          */}
      {/* 4. Statistics                                            */}
      {/* 5. Statement                                             */}
      {/* 6. Navigation                                            */}
      {/* 7. Project preview                                       */}
      {/* 8. Tagline                                               */}
      {/* ========================================================= */}
      <div className="flex flex-col min-[900px]:hidden w-full divide-y divide-[#0D0D0D]">
        {/* 1. Menu bar */}
        <div className="bg-[#0D0D0D] text-[#E8E6E1] p-4 flex items-center justify-between">
          <button
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open mobile menu"
            className="flex items-center justify-between w-full text-xs font-bold uppercase tracking-[0.25em]"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#E8E6E1]" />
              <span>MENU</span>
            </div>
            <div className="flex flex-col gap-1 w-5" aria-hidden="true">
              <span className="w-full h-0.5 bg-[#E8E6E1]" />
              <span className="w-full h-0.5 bg-[#E8E6E1]" />
              <span className="w-3/4 h-0.5 bg-[#E8E6E1] self-end" />
            </div>
          </button>
        </div>

        {/* 2. Center figure */}
        <div>
          <HeroFigure />
        </div>

        {/* 3. Introduction */}
        <div className="p-6 flex flex-col gap-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#6F6D68] uppercase tracking-widest">
            <span>ABOUT</span>
            <span>© 2026</span>
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-[#0D0D0D]">
            {resumeData.name}
          </h1>
          <p className="text-xs font-bold uppercase tracking-wider text-[#6F6D68]">
            {resumeData.shortRole}
          </p>
          <p className="text-xs text-[#0D0D0D] leading-relaxed mt-1">
            {resumeData.summary}
          </p>
        </div>

        {/* 4. Statistics */}
        {resumeData.statistics && (
          <div className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black tracking-tight text-[#0D0D0D]">
                    {resumeData.statistics.value}
                  </span>
                  <span className="text-xl font-bold text-[#6F6D68]">+</span>
                </div>
                <span className="block text-[11px] font-bold uppercase tracking-widest text-[#0D0D0D] mt-1">
                  {resumeData.statistics.label}
                </span>
                <span className="block text-[10px] font-mono text-[#6F6D68] mt-0.5">
                  {resumeData.statistics.context}
                </span>
              </div>
              <span className="text-xs font-mono text-[#6F6D68]">ACADEMICS</span>
            </div>
          </div>
        )}

        {/* 5. Statement */}
        <div className="p-6">
          <span className="block text-[10px] font-mono uppercase tracking-widest text-[#6F6D68] mb-2">
            CORE DIRECTION
          </span>
          <p className="text-sm font-extrabold uppercase leading-snug tracking-tight text-[#0D0D0D]">
            {resumeData.editorialStatement}
          </p>
        </div>

        {/* 6. Navigation */}
        <nav
          aria-label="Mobile quick navigation"
          className="p-4 flex items-center justify-around text-xs font-bold uppercase tracking-[0.2em]"
        >
          <a href="#work" className="hover:text-[#6F6D68] py-1">
            WORK
          </a>
          <span>/</span>
          <a href="#about" className="hover:text-[#6F6D68] py-1">
            ABOUT
          </a>
          <span>/</span>
          <a href="#contact" className="hover:text-[#6F6D68] py-1">
            CONTACT
          </a>
        </nav>

        {/* 7. Project preview */}
        <div className="p-6">
          <ProjectCarousel projects={resumeData.projects} />
        </div>

        {/* 8. Tagline */}
        <div className="p-6">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#6F6D68] mb-1 block">
            ENGINEERING FOCUS
          </span>
          <h2 className="text-lg font-black uppercase tracking-tight text-[#0D0D0D] leading-tight mb-2">
            {resumeData.heroTagline.title} {resumeData.heroTagline.subtitle}
          </h2>
          <p className="text-xs text-[#6F6D68] leading-relaxed">
            {resumeData.heroTagline.paragraph}
          </p>
        </div>
      </div>
    </div>
  );
}
