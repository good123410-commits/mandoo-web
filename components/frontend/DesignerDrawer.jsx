"use client";

import { X } from "lucide-react";

export default function DesignerDrawer({
  side = "left",
  open,
  onClose,
  title,
  icon: Icon,
  width = 288,
  children,
}) {
  const isLeft = side === "left";

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="패널 닫기"
          onClick={onClose}
          className="absolute inset-0 z-40 bg-black/30 backdrop-blur-[1px] lg:bg-transparent lg:backdrop-blur-none lg:pointer-events-none"
        />
      )}

      <aside
        aria-hidden={!open}
        className={`absolute top-0 bottom-0 z-50 flex flex-col bg-gray-900/98 backdrop-blur-md border-gray-800 shadow-2xl transition-transform duration-300 ease-out ${
          isLeft ? "left-0 border-r" : "right-0 border-l"
        }`}
        style={{
          width,
          transform: open
            ? "translateX(0)"
            : isLeft
              ? "translateX(-100%)"
              : "translateX(100%)",
        }}
      >
        <header className="flex items-center justify-between px-4 py-3 border-b border-gray-800 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            {Icon && <Icon size={15} className="text-orange-400 shrink-0" />}
            <h3 className="text-xs font-bold text-white truncate">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-gray-800 transition-colors"
            aria-label={`${title} 닫기`}
          >
            <X size={14} />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto p-4 min-h-0">{children}</div>
      </aside>
    </>
  );
}
