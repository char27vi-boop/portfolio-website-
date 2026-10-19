import React from "react";

interface SectionLabelProps {
  number?: string;
  title: string;
  className?: string;
  inverted?: boolean;
}

export function SectionLabel({
  number,
  title,
  className = "",
  inverted = false,
}: SectionLabelProps) {
  return (
    <div
      className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] select-none ${
        inverted ? "text-[#E8E6E1]/70" : "text-[#6F6D68]"
      } ${className}`}
    >
      {number && (
        <>
          <span>{number}</span>
          <span className="opacity-40">/</span>
        </>
      )}
      <span>{title}</span>
    </div>
  );
}
