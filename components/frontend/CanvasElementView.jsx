"use client";

import { GripVertical, Trash2 } from "lucide-react";
import SubElementView from "./SubElementView";
import {
  resolveBoxShadow,
  resolveAnimationPreset,
} from "@/lib/canvasStyleOptions";

const RESIZE_HANDLES = [
  { dir: "e", className: "right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-6 cursor-ew-resize" },
  { dir: "s", className: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-6 h-2 cursor-ns-resize" },
  { dir: "se", className: "right-0 bottom-0 translate-x-1/2 translate-y-1/2 w-3 h-3 cursor-nwse-resize" },
];

export default function CanvasElementView({
  element,
  selected,
  isPrimary = false,
  multiSelected = false,
  selectedSubId,
  isDragging,
  isResizing,
  isReorderTarget,
  onSelect,
  onSelectSub,
  onMoveStart,
  onResizeStart,
  onReorderStart,
  onDelete,
  onSubMoveStart,
  onSubResizeStart,
  onSubDelete,
  onElementContextMenu,
  onSubContextMenu,
}) {
  const { styles, type, width, height, children = [] } = element;

  const containerStyle = {
    backgroundColor:
      styles.backgroundColor === "transparent"
        ? undefined
        : styles.backgroundColor,
    borderRadius: styles.borderRadius,
    padding: styles.padding,
    boxShadow: resolveBoxShadow(styles.boxShadow ?? "none"),
    animation: resolveAnimationPreset(styles.animation ?? "none").css || undefined,
    width: "100%",
    height: "100%",
    boxSizing: "border-box",
  };

  const draggingMove = isDragging && !isReorderTarget && !isResizing;
  const draggingReorder = isDragging && !isResizing;

  return (
    <div
      className={`absolute select-none ${
        isResizing
          ? "ring-2 ring-blue-500 ring-offset-1 ring-offset-white z-30"
          : draggingReorder
            ? "opacity-60 scale-[1.01] shadow-2xl shadow-orange-500/30 z-30 cursor-grabbing"
            : isReorderTarget
              ? "ring-2 ring-dashed ring-emerald-400 ring-offset-2 ring-offset-gray-950 z-[25]"
              : selected && !selectedSubId
                ? multiSelected
                  ? "ring-2 ring-orange-400 ring-offset-1 ring-offset-white shadow-md z-20 cursor-move"
                  : "ring-2 ring-orange-500 ring-offset-1 ring-offset-white shadow-lg shadow-orange-500/20 z-20 cursor-move"
                : selected
                  ? "ring-1 ring-orange-500/50 z-20 cursor-move"
                  : "hover:ring-1 hover:ring-gray-400 z-10 cursor-move"
      }`}
      style={{
        left: element.x,
        top: element.y,
        width,
        height,
        transition: draggingReorder || isResizing ? "none" : "box-shadow 0.15s, opacity 0.15s",
      }}
    >
      <button
        type="button"
        data-drag-handle
        aria-label="순서 변경"
        onMouseDown={(e) => onReorderStart?.(e, element.id)}
        onClick={(e) => e.stopPropagation()}
        className={`absolute left-1 top-1 z-10 flex items-center justify-center w-5 h-7 rounded-md border transition-all ${
          selected || isDragging
            ? "bg-orange-500/90 border-orange-400 text-white shadow-md opacity-100"
            : "bg-white/90 border-gray-300 text-gray-500 opacity-0 group-hover:opacity-100"
        } cursor-grab active:cursor-grabbing`}
      >
        <GripVertical size={12} />
      </button>

      <button
        type="button"
        data-delete-handle
        aria-label="컴포넌트 삭제"
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          onDelete?.(element.id);
        }}
        className={`absolute right-1 top-1 z-10 flex items-center justify-center w-6 h-6 rounded-md border transition-all ${
          selected
            ? "bg-red-500/90 border-red-400 text-white shadow-md opacity-100"
            : "bg-white/90 border-gray-300 text-red-500 opacity-0 group-hover:opacity-100"
        }`}
      >
        <Trash2 size={12} />
      </button>

      <div
        role="button"
        tabIndex={0}
        key={`${element.id}-anim-${styles.animation ?? "none"}`}
        className="group relative w-full h-full overflow-hidden"
        style={containerStyle}
        onMouseDown={(e) => {
          if (
            e.target.closest(
              "[data-drag-handle], [data-delete-handle], [data-resize-handle], [data-sub-delete], [data-sub-resize]"
            )
          ) {
            return;
          }
          if (e.target.closest("[data-sub-element]")) return;
          if (e.getModifierState?.("Space")) return;
          e.stopPropagation();
          const multi = e.shiftKey || e.ctrlKey || e.metaKey;
          onSelect(element.id, null, { multi });
          onMoveStart?.(e, element.id);
        }}
        onClick={(e) => {
          if (e.target.closest("[data-sub-element]")) return;
          e.stopPropagation();
          const multi = e.shiftKey || e.ctrlKey || e.metaKey;
          onSelect(element.id, null, { multi });
        }}
        onContextMenu={(e) => {
          if (e.target.closest("[data-sub-element]")) return;
          e.preventDefault();
          e.stopPropagation();
          onElementContextMenu?.(e, element.id);
        }}
      >
        {/* Container type hint border for card */}
        {type === "card" && (
          <div className="absolute inset-0 border border-gray-600/20 pointer-events-none rounded-[inherit]" />
        )}

        {children.map((sub) => (
          <div key={sub.id} data-sub-element>
            <SubElementView
              sub={sub}
              parentSelected={selected}
              selected={selectedSubId === sub.id}
              onSelect={(subId) => onSelectSub?.(element.id, subId)}
              onMoveStart={(e, subId) => onSubMoveStart?.(e, element.id, subId)}
              onResizeStart={(e, subId, dir) =>
                onSubResizeStart?.(e, element.id, subId, dir)
              }
              onDelete={(subId) => onSubDelete?.(element.id, subId)}
              onSubContextMenu={(e, subId) => onSubContextMenu?.(e, element.id, subId)}
            />
          </div>
        ))}

        {selected && isPrimary && !selectedSubId && !multiSelected && (
          <span className="absolute -bottom-2 -left-2 px-1.5 py-0.5 rounded bg-orange-500 text-[9px] font-bold text-white uppercase pointer-events-none">
            {type}
          </span>
        )}

        {(draggingMove || isResizing) && (
          <span className="absolute -bottom-5 left-0 text-[9px] font-mono text-orange-500 pointer-events-none whitespace-nowrap z-20">
            {Math.round(width)}×{Math.round(height)}
            {draggingMove && ` · x:${Math.round(element.x)} y:${Math.round(element.y)}`}
          </span>
        )}
      </div>

      {selected && isPrimary && !selectedSubId && !multiSelected &&
        RESIZE_HANDLES.map(({ dir, className }) => (
          <div
            key={dir}
            data-resize-handle
            role="presentation"
            onMouseDown={(e) => onResizeStart?.(e, element.id, dir)}
            className={`absolute z-20 rounded-sm bg-orange-500 border border-white shadow ${className}`}
          />
        ))}
    </div>
  );
}
