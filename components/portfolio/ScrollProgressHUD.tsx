"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const cards = [
  { id: "hero", label: "IDENTITY", num: "01" },
  { id: "achievements", label: "HONORS", num: "02" },
  { id: "about", label: "ABOUT", num: "03" },
  { id: "work", label: "PROJECTS", num: "04" },
  { id: "experience", label: "EXPERIENCE", num: "05" },
  { id: "skills", label: "SKILLS", num: "06" },
  { id: "education", label: "EDUCATION", num: "07" },
  { id: "contact", label: "CONTACT", num: "08" },
];

export function ScrollProgressHUD() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeCardIndex, setActiveCardIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      for (let i = cards.length - 1; i >= 0; i--) {
        const el = document.getElementById(cards[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          if (scrollPosition >= top) {
            setActiveCardIndex(i);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToCard = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    if (activeCardIndex > 0) {
      scrollToCard(cards[activeCardIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (activeCardIndex < cards.length - 1) {
      scrollToCard(cards[activeCardIndex + 1].id);
    }
  };

  const current = cards[activeCardIndex] || cards[0];

  return (
    <>
      {/* Top 2px Monochromatic Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#0D0D0D] z-50 origin-left pointer-events-none"
      />

      {/* Floating Editorial Flashcard HUD Navigator */}
      <aside
        aria-label="Section Navigation HUD"
        className="fixed bottom-6 right-4 sm:right-8 z-40 flex items-center gap-2 bg-[#E8E6E1]/90 backdrop-blur-md border border-[#0D0D0D] p-1.5 shadow-[4px_4px_0px_0px_#0D0D0D] select-none text-xs font-mono"
      >
        {/* Current Active Card Display */}
        <div className="px-3 py-1 flex items-center gap-2 border-r border-[#0D0D0D]/30">
          <span className="w-2 h-2 rounded-full bg-[#0D0D0D] animate-pulse" />
          <span className="font-extrabold text-[#0D0D0D] tracking-wider">
            {current.num}
          </span>
          <span className="text-[#6F6D68] hidden sm:inline uppercase text-[10px] tracking-widest">
            {`// ${current.label}`}
          </span>
        </div>

        {/* 8 Card Dot Indicators */}
        <div className="hidden md:flex items-center gap-1.5 px-2">
          {cards.map((c, idx) => (
            <button
              key={c.id}
              onClick={() => scrollToCard(c.id)}
              aria-label={`Jump to ${c.label}`}
              className={`w-2 h-2 border border-[#0D0D0D] transition-all ${
                activeCardIndex === idx
                  ? "bg-[#0D0D0D] scale-125"
                  : "bg-transparent hover:bg-[#0D0D0D]/40"
              }`}
            />
          ))}
        </div>

        {/* Up / Down Navigation Buttons */}
        <div className="flex items-center gap-1">
          <button
            onClick={handlePrev}
            disabled={activeCardIndex === 0}
            aria-label="Scroll to previous section"
            className="w-7 h-7 flex items-center justify-center border border-[#0D0D0D] text-xs hover:bg-[#0D0D0D] hover:text-[#E8E6E1] disabled:opacity-25 disabled:pointer-events-none transition-colors"
          >
            ↑
          </button>
          <button
            onClick={handleNext}
            disabled={activeCardIndex === cards.length - 1}
            aria-label="Scroll to next section"
            className="w-7 h-7 flex items-center justify-center border border-[#0D0D0D] text-xs hover:bg-[#0D0D0D] hover:text-[#E8E6E1] disabled:opacity-25 disabled:pointer-events-none transition-colors"
          >
            ↓
          </button>
        </div>
      </aside>
    </>
  );
}
