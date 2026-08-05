"use client";

import { useEffect } from "react";

export default function CanvasContextMenu({
  state,
  onClose,
  onOpenDock,
  onDelete,
  onDuplicate,
}) {
  useEffect(() => {
    if (!state) return;
    const close = () => onClose();
    window.addEventListener("click", close);
    window.addEventListener("scroll", close, true);
    window.addEventListener("contextmenu", close);
    return () => {
      window.removeEventListener("click", close);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("contextmenu", close);
    };
  }, [state, onClose]);

  if (!state) return null;

  const { x, y, hasSelection, hasSub } = state;

  return (
    <div
      className="fixed z-[150] min-w-[180px] py-1 rounded-lg border border-gray-700 bg-gray-900 shadow-2xl shadow-black/50"
      style={{ left: x, top: y }}
      onClick={(e) => e.stopPropagation()}
      onContextMenu={(e) => e.preventDefault()}
    >
      <p className="px-3 py-1.5 text-[9px] text-gray-600 uppercase tracking-wide border-b border-gray-800 mb-1">
        컨텍스트
      </p>
      {hasSelection && (
        <>
          <MenuItem label="🗂️ 레이어 패널" onClick={() => onOpenDock("layers")} />
          <MenuItem label="🔤 폰트 패널" onClick={() => onOpenDock("font")} />
          <MenuItem label="🎨 컬러 패널" onClick={() => onOpenDock("color")} />
          <MenuItem label="✨ 애니메이션" onClick={() => onOpenDock("animation")} />
          <MenuItem label="🧱 요소 속성" onClick={() => onOpenDock("elements")} />
          {!hasSub && (
            <MenuItem label="📐 정렬 · 분배" onClick={() => onOpenDock("align")} />
          )}
          <div className="my-1 border-t border-gray-800" />
          {onDuplicate && (
            <MenuItem label="복제 (Alt+드래그)" onClick={onDuplicate} />
          )}
          <MenuItem label="삭제" danger onClick={onDelete} />
        </>
      )}
      {!hasSelection && (
        <MenuItem label="🧩 컴포넌트 팔레트 열기" onClick={() => onOpenDock("palette")} />
      )}
    </div>
  );
}

function MenuItem({ label, onClick, danger }) {
  return (
    <button
      type="button"
      onClick={() => {
        onClick?.();
      }}
      className={`w-full text-left px-3 py-2 text-[12px] transition-colors ${
        danger
          ? "text-red-400 hover:bg-red-500/10"
          : "text-gray-300 hover:bg-gray-800 hover:text-white"
      }`}
    >
      {label}
    </button>
  );
}
