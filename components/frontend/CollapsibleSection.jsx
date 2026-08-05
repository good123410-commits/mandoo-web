"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

/**
 * @param {{ title: string; subtitle?: string; count?: number; defaultOpen?: boolean; accent?: 'orange'|'violet'|'gray'; children: React.ReactNode; className?: string }} props
 */
export default function CollapsibleSection({
  title,
  subtitle,
  count,
  defaultOpen = true,
  accent = "gray",
  children,
  className = "",
}) {
  const [open, setOpen] = useState(defaultOpen);

  const accentBorder =
    accent === "violet"
      ? "border-violet-500/20"
      : accent === "orange"
        ? "border-orange-500/20"
        : "border-gray-800";

  const accentText =
    accent === "violet"
      ? "text-violet-300"
      : accent === "orange"
        ? "text-orange-300"
        : "text-gray-300";

  return (
    <div className={`rounded-lg border ${accentBorder} overflow-hidden ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-2 px-3 py-2.5 bg-gray-900/90 hover:bg-gray-800/90 transition-colors text-left"
        aria-expanded={open}
      >
        <ChevronRight
          size={14}
          className={`shrink-0 text-gray-500 transition-transform duration-200 ${
            open ? "rotate-90" : ""
          }`}
        />
        <div className="flex-1 min-w-0">
          <span className={`text-[11px] font-semibold ${accentText}`}>{title}</span>
          {subtitle && (
            <p className="text-[9px] text-gray-600 truncate mt-0.5">{subtitle}</p>
          )}
        </div>
        {count != null && (
          <span className="shrink-0 text-[10px] text-gray-500 tabular-nums">{count}</span>
        )}
      </button>
      {open && <div className="px-3 pb-3 pt-1 space-y-3 border-t border-gray-800/80">{children}</div>}
    </div>
  );
}
