"use client";

import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { resumeData } from "@/data/resume";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { num: "01", label: "HERO ARCHIVE", href: "#hero" },
  { num: "02", label: "ACHIEVEMENTS", href: "#achievements" },
  { num: "03", label: "ABOUT", href: "#about" },
  { num: "04", label: "FEATURED WORK", href: "#work" },
  { num: "05", label: "EXPERIENCE", href: "#experience" },
  { num: "06", label: "SKILLS", href: "#skills" },
  { num: "07", label: "EDUCATION", href: "#education" },
  { num: "08", label: "CONTACT", href: "#contact" },
];

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close on Escape & Lock body scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      setTimeout(() => closeButtonRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onClose();
    const element = document.querySelector(href);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: "smooth" });
      }, 200);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0D0D0D] text-[#E8E6E1] p-6 md:p-12"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-[#E8E6E1]/20 pb-6">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-[#E8E6E1]" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E8E6E1]">
                {resumeData.name} — NAVIGATION
              </span>
            </div>
            <button
              ref={closeButtonRef}
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex items-center gap-2 border border-[#E8E6E1] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#E8E6E1] hover:bg-[#E8E6E1] hover:text-[#0D0D0D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E6E1]"
            >
              <span>CLOSE</span>
              <span>[ ESC ]</span>
            </button>
          </div>

          {/* Main Navigation Links */}
          <nav className="my-auto py-8">
            <ul className="flex flex-col gap-3 md:gap-5">
              {menuItems.map((item, index) => (
                <motion.li
                  key={item.num}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index, duration: 0.25 }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="group flex items-baseline gap-4 md:gap-8 border-b border-[#E8E6E1]/10 py-3 hover:border-[#E8E6E1] transition-colors"
                  >
                    <span className="text-xs md:text-sm font-mono text-[#E8E6E1]/40 group-hover:text-[#E8E6E1] transition-colors">
                      {item.num}
                    </span>
                    <span className="text-3xl md:text-6xl font-extrabold uppercase tracking-tight text-[#E8E6E1] group-hover:translate-x-3 transition-transform duration-200">
                      {item.label}
                    </span>
                    <span className="ml-auto text-xs uppercase tracking-widest text-[#E8E6E1]/30 group-hover:text-[#E8E6E1] opacity-0 group-hover:opacity-100 transition-opacity">
                      EXPLORE ↗
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Footer Info */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-[#E8E6E1]/20 pt-6 text-xs text-[#E8E6E1]/60">
            <div className="flex flex-col gap-1">
              <span className="uppercase tracking-widest font-bold text-[#E8E6E1]">DIRECT CONTACT</span>
              <a
                href={resumeData.socialLinks.email}
                className="hover:text-[#E8E6E1] underline underline-offset-4"
              >
                {resumeData.email}
              </a>
            </div>
            <div className="flex gap-6 uppercase tracking-widest">
              <a
                href={resumeData.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E8E6E1] transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href={resumeData.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E8E6E1] transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
            <div>
              <span>© 2026 {resumeData.name}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
