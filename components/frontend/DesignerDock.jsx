"use client";

import { X } from "lucide-react";

export const DOCK_TABS = [
  { id: "layers", emoji: "🗂️", title: "레이어" },
  { id: "font", emoji: "🔤", title: "폰트" },
  { id: "color", emoji: "🎨", title: "컬러" },
  { id: "animation", emoji: "✨", title: "애니메이션" },
  { id: "elements", emoji: "🧱", title: "요소" },
  { id: "align", emoji: "📐", title: "정렬" },
];

const RAIL_W = 44;
const PANEL_W = 300;

export default function DesignerDock({
  activeTab,
  dockOpen,
  onTabClick,
  onClose,
  children,
}) {
  return (
    <div
      className="shrink-0 flex h-full min-h-0 border-l border-gray-800 bg-gray-950"
      style={{ width: RAIL_W + (dockOpen ? PANEL_W : 0) }}
    >
      {/* Icon rail — 항상 표시 */}
      <div
        className="shrink-0 flex flex-col items-center py-2 gap-0.5 border-r border-gray-800/80 bg-gray-900/90"
        style={{ width: RAIL_W }}
      >
        {DOCK_TABS.map((tab) => {
          const active = dockOpen && activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              title={tab.title}
              onClick={() => onTabClick(tab.id)}
              className={`w-9 h-9 flex items-center justify-center rounded-md text-base transition-all ${
                active
                  ? "bg-orange-500/20 ring-1 ring-orange-500/50 shadow-inner"
                  : "hover:bg-gray-800 opacity-70 hover:opacity-100"
              }`}
            >
              <span className="leading-none">{tab.emoji}</span>
            </button>
          );
        })}
      </div>

      {/* Sliding panel */}
      <aside
        className={`flex flex-col min-h-0 overflow-hidden transition-all duration-300 ease-out ${
          dockOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        style={{ width: dockOpen ? PANEL_W : 0 }}
        aria-hidden={!dockOpen}
      >
        {dockOpen && activeTab && (
          <>
            <header className="shrink-0 flex items-center justify-between px-3 py-2.5 border-b border-gray-800 bg-gray-900/95">
              <h3 className="text-[11px] font-bold text-white">
                {DOCK_TABS.find((t) => t.id === activeTab)?.title ?? "패널"}
              </h3>
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-md text-gray-500 hover:text-white hover:bg-gray-800"
                aria-label="패널 닫기"
              >
                <X size={14} />
              </button>
            </header>
            <div className="flex-1 min-h-0 overflow-y-auto p-3">{children}</div>
          </>
        )}
      </aside>
    </div>
  );
}

export { RAIL_W as DOCK_RAIL_WIDTH, PANEL_W as DOCK_PANEL_WIDTH };
