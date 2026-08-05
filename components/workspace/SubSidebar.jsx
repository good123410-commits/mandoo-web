"use client";

import { useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, ChevronLeft, GripVertical } from "lucide-react";
import {
  WORKSPACE_STAGES,
  getStageFromPathname,
  isWorkspaceRoute,
} from "@/lib/subSidebarConfig";
import {
  useWorkspace,
  SUB_SIDEBAR_MIN_WIDTH,
  SUB_SIDEBAR_MAX_WIDTH,
  SUB_SIDEBAR_DEFAULT_WIDTH,
  LAST_WORKSPACE_PATH_KEY,
} from "./WorkspaceContext";
import { SubPanelContent } from "./SubPanel";

const WIDTH_KEY = "mandooweb-sub-sidebar-width";
const COLLAPSED_W = 40;

function clampWidth(value) {
  return Math.min(SUB_SIDEBAR_MAX_WIDTH, Math.max(SUB_SIDEBAR_MIN_WIDTH, value));
}

export default function SubSidebar() {
  const pathname = usePathname();
  const currentStage = getStageFromPathname(pathname);
  const inWorkspace = isWorkspaceRoute(pathname);
  const {
    activeSubPanel,
    openSubPanel,
    closeSubPanel,
    subSidebarWidth,
    setSubSidebarWidth,
    subSidebarCollapsed,
    toggleSubSidebarCollapsed,
    setSubSidebarCollapsed,
  } = useWorkspace();

  const isResizing = useRef(false);
  const startX = useRef(0);
  const startWidth = useRef(SUB_SIDEBAR_DEFAULT_WIDTH);

  useEffect(() => {
    if (inWorkspace) {
      localStorage.setItem(LAST_WORKSPACE_PATH_KEY, pathname);
    }
  }, [inWorkspace, pathname]);

  useEffect(() => {
    closeSubPanel();
  }, [pathname, closeSubPanel]);

  useEffect(() => {
    const saved = localStorage.getItem(WIDTH_KEY);
    if (saved) {
      const parsed = Number(saved);
      if (!Number.isNaN(parsed)) setSubSidebarWidth(clampWidth(parsed));
    }
  }, [setSubSidebarWidth]);

  useEffect(() => {
    if (!subSidebarCollapsed) {
      localStorage.setItem(WIDTH_KEY, String(subSidebarWidth));
    }
  }, [subSidebarWidth, subSidebarCollapsed]);

  const handleResizeStart = useCallback(
    (e) => {
      if (subSidebarCollapsed) return;
      e.preventDefault();
      isResizing.current = true;
      startX.current = e.clientX;
      startWidth.current = subSidebarWidth;
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
    },
    [subSidebarWidth, subSidebarCollapsed]
  );

  useEffect(() => {
    const onMove = (e) => {
      if (!isResizing.current) return;
      setSubSidebarWidth(
        clampWidth(startWidth.current + (e.clientX - startX.current))
      );
    };
    const onUp = () => {
      if (!isResizing.current) return;
      isResizing.current = false;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
    };
  }, [setSubSidebarWidth]);

  const handleToolClick = (itemId) => {
    if (subSidebarCollapsed) {
      setSubSidebarCollapsed(false);
    }
    if (activeSubPanel === itemId) closeSubPanel();
    else {
      openSubPanel(itemId);
      if (subSidebarWidth < 300) setSubSidebarWidth(320);
    }
  };

  if (!inWorkspace) return null;

  const stage = currentStage ?? WORKSPACE_STAGES[0];
  const panelWidth = subSidebarCollapsed ? COLLAPSED_W : subSidebarWidth;

  if (subSidebarCollapsed) {
    return (
      <aside
        style={{ width: COLLAPSED_W }}
        className="hidden md:flex shrink-0 relative flex-col h-full bg-gray-950 border-r border-gray-800/80 items-center py-3"
        aria-label="워크스페이스 (접힘)"
      >
        <button
          type="button"
          onClick={toggleSubSidebarCollapsed}
          title="3단 네비게이션 펼치기"
          className="p-2 rounded-lg text-gray-400 hover:text-orange-300 hover:bg-gray-900 transition-colors"
        >
          <ChevronRight size={18} />
        </button>
        <span
          className="mt-4 text-[9px] text-gray-600 font-bold uppercase tracking-widest"
          style={{ writingMode: "vertical-rl" }}
        >
          Workspace
        </span>
      </aside>
    );
  }

  return (
    <aside
      style={{ width: panelWidth }}
      className="hidden md:flex shrink-0 relative flex-col h-full bg-gray-950 border-r border-gray-800/80 overflow-hidden"
      aria-label="워크스페이스 서브 사이드바"
    >
      <div className="shrink-0 px-2 py-2 border-b border-gray-800/80 flex items-center gap-1">
        <button
          type="button"
          onClick={toggleSubSidebarCollapsed}
          title="네비게이션 접기"
          className="p-1.5 rounded-md text-gray-500 hover:text-orange-300 hover:bg-gray-900 shrink-0"
        >
          <ChevronLeft size={16} />
        </button>
        <div className="min-w-0 flex-1 px-1">
          <p className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">
            Workspace
          </p>
          <h2 className="text-[11px] font-bold text-white leading-snug truncate">
            3단 자유 네비게이션
          </h2>
        </div>
      </div>

      <nav className="shrink-0 p-2 space-y-1 border-b border-gray-800/60">
        {WORKSPACE_STAGES.map((s) => {
          const isActive = pathname.startsWith(s.href);
          return (
            <Link
              key={s.id}
              href={s.href}
              className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-[11px] font-semibold transition-all border ${
                isActive
                  ? s.activeBg
                  : "border-transparent text-gray-400 hover:bg-gray-900 hover:text-white"
              }`}
            >
              <span>{s.emoji}</span>
              <span className="truncate">{s.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-2 shrink-0">
        <p className={`text-[10px] font-bold ${stage.accent}`}>{stage.shortLabel} 도구</p>
      </div>

      <nav
        className={`shrink-0 overflow-y-auto px-2 pb-2 space-y-0.5 ${
          activeSubPanel ? "max-h-[32%] border-b border-gray-800/60" : ""
        }`}
      >
        {stage.items.map((item) => {
          const isActive = activeSubPanel === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleToolClick(item.id)}
              className={`w-full text-left px-2.5 py-2 rounded-lg transition-all group ${
                isActive
                  ? "bg-orange-500/15 border border-orange-500/30 text-orange-200"
                  : "hover:bg-gray-900/80 border border-transparent text-gray-300 hover:text-white"
              }`}
            >
              <div className="flex items-start gap-2">
                <span className="text-sm leading-none mt-0.5">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-semibold leading-snug">{item.label}</span>
                    <ChevronRight
                      size={12}
                      className={`shrink-0 transition-transform ${
                        isActive ? "rotate-90 text-orange-400" : "text-gray-600"
                      }`}
                    />
                  </div>
                  {!activeSubPanel && (
                    <p className="text-[10px] text-gray-500 mt-0.5 line-clamp-2">{item.description}</p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </nav>

      {activeSubPanel && (
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
          <SubPanelContent panelId={activeSubPanel} />
        </div>
      )}

      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="서브 사이드바 너비 조절"
        onMouseDown={handleResizeStart}
        className="absolute top-0 right-0 z-10 h-full w-1.5 cursor-col-resize group touch-none"
      >
        <div className="absolute inset-y-0 right-0 w-px bg-gray-800 group-hover:bg-orange-500/60 transition-colors" />
        <div className="absolute top-1/2 -translate-y-1/2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <GripVertical size={14} className="text-gray-500" />
        </div>
      </div>
    </aside>
  );
}
