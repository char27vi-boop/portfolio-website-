"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface FlashCardProps {
  cardIndex: number;
  totalCards: number;
  sectionId: string;
  sectionName: string;
  children: React.ReactNode;
  inverted?: boolean;
}

export function FlashCard({
  cardIndex,
  totalCards,
  sectionId,
  sectionName,
  children,
  inverted = false,
}: FlashCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isFirst = cardIndex === 1;

  // 1. Entrance progress: tracks as the card approaches from below into the viewport center
  const { scrollYProgress: entranceProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start 60%"],
  });

  // 2. Exit progress: tracks as the card hits sticky top and recedes upward
  const { scrollYProgress: exitProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Spring physics for organic, buttery-smooth transition
  const smoothEntrance = useSpring(entranceProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const smoothExit = useSpring(exitProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  // Dynamic Blur:
  // - Card 1 starts 100% sharp (0px blur)
  // - Cards below start blurred (~8px) and dissolve to 0px as they reach active center
  // - Cards exiting upwards re-blur smoothly up to 10px
  const blurVal = useTransform([smoothEntrance, smoothExit], ([ent, ex]) => {
    const exitVal = Number(ex);
    const entVal = Number(ent);

    // If card is receding upward (upper card)
    if (exitVal > 0.01) {
      const exitRatio = Math.min(Math.max(exitVal / 0.45, 0), 1);
      return exitRatio * 10;
    }

    // First card is always 100% sharp until it scrolls up
    if (isFirst) {
      return 0;
    }

    // Approaching card from below (down card)
    const entRatio = Math.min(Math.max((0.85 - entVal) / 0.85, 0), 1);
    return entRatio * 8;
  });

  // Dynamic Opacity:
  // - Center active: 1.0
  // - Down card: ~0.4
  // - Upper card: ~0.2
  const opacity = useTransform([smoothEntrance, smoothExit], ([ent, ex]) => {
    const exitVal = Number(ex);
    const entVal = Number(ent);

    if (exitVal > 0.01) {
      const exitRatio = Math.min(Math.max(exitVal / 0.45, 0), 1);
      return 1 - exitRatio * 0.8;
    }

    if (isFirst) {
      return 1;
    }

    const entRatio = Math.min(Math.max(entVal / 0.85, 0), 1);
    return 0.4 + entRatio * 0.6;
  });

  // Dynamic Scale:
  // - Center active: 1.0
  // - Down card: 0.95
  // - Upper card: 0.92
  const scale = useTransform([smoothEntrance, smoothExit], ([ent, ex]) => {
    const exitVal = Number(ex);
    const entVal = Number(ent);

    if (exitVal > 0.01) {
      const exitRatio = Math.min(Math.max(exitVal / 0.45, 0), 1);
      return 1 - exitRatio * 0.08;
    }

    if (isFirst) {
      return 1;
    }

    const entRatio = Math.min(Math.max(entVal / 0.85, 0), 1);
    return 0.95 + entRatio * 0.05;
  });

  // 3D tilt when receding upward
  const rotateX = useTransform(smoothExit, [0, 0.45], [0, 4]);
  const translateY = useTransform(smoothExit, [0, 0.45], [0, -24]);

  const filter = useTransform(blurVal, (v) =>
    v <= 0.2 ? "none" : `blur(${v.toFixed(1)}px)`
  );

  const pointerEvents = useTransform(blurVal, (v) =>
    v > 2.5 ? "none" : "auto"
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full mb-20 md:mb-32 perspective-[1200px]"
    >
      <motion.section
        id={sectionId}
        aria-label={`${sectionName} Flashcard`}
        style={{
          scale,
          opacity,
          filter,
          rotateX,
          y: translateY,
          pointerEvents,
        }}
        className={`sticky top-4 md:top-8 w-full border-2 border-[#0D0D0D] ${
          inverted ? "bg-[#0D0D0D] text-[#E8E6E1]" : "bg-[#E8E6E1] text-[#0D0D0D]"
        } shadow-[6px_6px_0px_0px_#0D0D0D] md:shadow-[10px_10px_0px_0px_#0D0D0D] overflow-hidden transition-shadow origin-top transform-gpu`}
      >
        {/* Editorial Flashcard Top Index Tab */}
        <header
          className={`flex items-center justify-between border-b ${
            inverted
              ? "border-[#E8E6E1]/25 bg-[#0D0D0D]"
              : "border-[#0D0D0D] bg-[#E8E6E1]"
          } px-4 md:px-8 py-3 text-[11px] font-mono select-none`}
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`w-2.5 h-2.5 ${
                inverted ? "bg-[#E8E6E1]" : "bg-[#0D0D0D]"
              }`}
            />
            <span className="font-extrabold uppercase tracking-widest">
              SECTION // 0{cardIndex}
            </span>
          </div>

          <span
            className={`font-black uppercase tracking-[0.2em] hidden sm:inline ${
              inverted ? "text-[#E8E6E1]" : "text-[#0D0D0D]"
            }`}
          >
            {sectionName}
          </span>

          <div className="flex items-center gap-3 font-mono font-bold tracking-widest">
            <div className="flex items-center gap-1.5">
              <span>0{cardIndex}</span>
              <span className={inverted ? "text-[#E8E6E1]/40" : "text-[#6F6D68]"}>
                /
              </span>
              <span className={inverted ? "text-[#E8E6E1]/60" : "text-[#6F6D68]"}>
                0{totalCards}
              </span>
            </div>
          </div>
        </header>

        {/* Main Flashcard Content */}
        <div className="w-full">{children}</div>
      </motion.section>
    </div>
  );
}
