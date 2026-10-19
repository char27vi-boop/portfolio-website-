"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface ModalBlockData {
  categoryLabel?: string;
  title: string;
  subtitle?: string;
  period?: string;
  location?: string;
  description?: string;
  points?: string[];
  tags?: string[];
  metric?: { value: string; label: string };
  link?: { label: string; url: string };
}

interface ModalContextType {
  openModal: (data: ModalBlockData) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function useBlockModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useBlockModal must be used within a BlockModalProvider");
  }
  return context;
}

export function BlockModalProvider({ children }: { children: React.ReactNode }) {
  const [modalData, setModalData] = useState<ModalBlockData | null>(null);

  const openModal = (data: ModalBlockData) => {
    setModalData(data);
  };

  const closeModal = () => {
    setModalData(null);
  };

  // Close on Escape & Lock body scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };

    if (modalData) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalData]);

  return (
    <ModalContext.Provider value={{ openModal, closeModal }}>
      {children}

      <AnimatePresence>
        {modalData && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={modalData.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#0D0D0D]/75 backdrop-blur-sm"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.93, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.93, opacity: 0, y: 15 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#E8E6E1] text-[#0D0D0D] border-2 border-[#0D0D0D] shadow-[8px_8px_0px_0px_#0D0D0D] md:shadow-[12px_12px_0px_0px_#0D0D0D] overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Modal Editorial Header */}
              <div className="flex items-center justify-between border-b-2 border-[#0D0D0D] px-5 py-3.5 bg-[#E8E6E1] text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#0D0D0D]" />
                  <span className="font-extrabold uppercase tracking-widest text-[#0D0D0D]">
                    {modalData.categoryLabel || "DETAILS"}
                  </span>
                </div>
                <button
                  onClick={closeModal}
                  aria-label="Close dialog"
                  className="flex items-center gap-1.5 px-3 py-1 border border-[#0D0D0D] text-[11px] font-bold uppercase tracking-widest hover:bg-[#0D0D0D] hover:text-[#E8E6E1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D0D0D]"
                >
                  <span>CLOSE</span>
                  <span className="font-mono">[ESC]</span>
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-6">
                {/* Header Information */}
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs font-mono text-[#6F6D68] uppercase tracking-wider mb-2">
                    {modalData.subtitle && <span>{modalData.subtitle}</span>}
                    {modalData.period && <span className="ml-auto font-bold text-[#0D0D0D]">{modalData.period}</span>}
                  </div>

                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#0D0D0D] leading-tight">
                    {modalData.title}
                  </h3>

                  {modalData.location && (
                    <p className="text-xs font-mono text-[#6F6D68] mt-1 uppercase">
                      Location: {modalData.location}
                    </p>
                  )}
                </div>

                {/* Metric Box if available */}
                {modalData.metric && (
                  <div className="p-4 border border-[#0D0D0D] bg-[#E8E6E1] flex items-center justify-between">
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-widest text-[#6F6D68]">
                        {modalData.metric.label}
                      </span>
                      <span className="text-3xl font-black font-mono text-[#0D0D0D]">
                        {modalData.metric.value}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-[#6F6D68]">[ HIGHLIGHT ]</span>
                  </div>
                )}

                {/* Description */}
                {modalData.description && (
                  <p className="text-sm text-[#0D0D0D] leading-relaxed">
                    {modalData.description}
                  </p>
                )}

                {/* Bullet Points */}
                {modalData.points && modalData.points.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <span className="block text-xs font-mono font-bold uppercase tracking-widest text-[#6F6D68]">
                      KEY HIGHLIGHTS:
                    </span>
                    <ul className="space-y-2.5">
                      {modalData.points.map((pt, pIdx) => (
                        <li key={pIdx} className="text-xs md:text-sm text-[#0D0D0D] leading-relaxed flex items-start gap-2.5">
                          <span className="font-mono text-[#0D0D0D] mt-0.5">—</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tags */}
                {modalData.tags && modalData.tags.length > 0 && (
                  <div className="pt-2">
                    <span className="block text-[11px] font-mono font-bold uppercase tracking-widest text-[#6F6D68] mb-2">
                      ASSOCIATED TECHNOLOGIES & TOOLS:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {modalData.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-xs font-mono border border-[#0D0D0D] px-2.5 py-1 text-[#0D0D0D] bg-[#E8E6E1]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="border-t-2 border-[#0D0D0D] px-6 py-4 bg-[#E8E6E1] flex items-center justify-between">
                {modalData.link ? (
                  <a
                    href={modalData.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 border border-[#0D0D0D] bg-[#0D0D0D] text-[#E8E6E1] text-xs font-mono font-bold uppercase tracking-wider hover:bg-transparent hover:text-[#0D0D0D] transition-colors"
                  >
                    <span>{modalData.link.label}</span>
                    <span>↗</span>
                  </a>
                ) : (
                  <span className="text-xs font-mono text-[#6F6D68]">CHARVI MANTRI // PORTFOLIO</span>
                )}

                <button
                  onClick={closeModal}
                  className="text-xs font-mono uppercase underline underline-offset-4 hover:text-[#6F6D68]"
                >
                  DISMISS
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </ModalContext.Provider>
  );
}
