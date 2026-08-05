"use client";

import { Trash2 } from "lucide-react";
import {
  resolveBoxShadow,
  resolveAnimationPreset,
} from "@/lib/canvasStyleOptions";

function alignClass(align) {
  if (align === "center") return "justify-center text-center";
  if (align === "right") return "justify-end text-right";
  return "justify-start text-left";
}

export default function SubElementView({
  sub,
  parentSelected,
  selected,
  onSelect,
  onMoveStart,
  onResizeStart,
  onDelete,
  onSubContextMenu,
}) {
  const { styles, type, content } = sub;

  const boxStyle = {
    color: styles.textColor,
    backgroundColor:
      styles.backgroundColor === "transparent" ? undefined : styles.backgroundColor,
    fontSize: styles.fontSize,
    fontWeight: styles.fontWeight,
    borderRadius: styles.borderRadius,
    padding: styles.padding,
    boxShadow: resolveBoxShadow(styles.boxShadow ?? "none"),
    animation: resolveAnimationPreset(styles.animation ?? "none").css || undefined,
    width: "100%",
    height: "100%",
    boxSizing: "border-box",
  };

  return (
    <div
      key={`${sub.id}-anim-${styles.animation ?? "none"}`}
      className={`absolute group/sub ${
        selected
          ? "ring-2 ring-violet-500 ring-offset-1 z-30 cursor-move"
          : parentSelected
            ? "hover:ring-1 hover:ring-violet-300/60 z-20 cursor-pointer"
            : "z-10 cursor-pointer"
      }`}
      style={{
        left: sub.x,
        top: sub.y,
        width: sub.width,
        height: sub.height,
      }}
      onMouseDown={(e) => {
        if (e.target.closest("[data-sub-delete], [data-sub-resize]")) return;
        e.stopPropagation();
        onSelect?.(sub.id);
        onMoveStart?.(e, sub.id);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.(sub.id);
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onSubContextMenu?.(e, sub.id);
      }}
    >
      {selected && (
        <button
          type="button"
          data-sub-delete
          onMouseDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onDelete?.(sub.id);
          }}
          className="absolute -top-2 -right-2 z-40 w-4 h-4 flex items-center justify-center rounded bg-red-500 text-white shadow"
          title="서브 요소 삭제"
        >
          <Trash2 size={9} />
        </button>
      )}

      {type === "text" && (
        <div
          className={`w-full h-full flex items-center overflow-hidden pointer-events-none ${alignClass(styles.textAlign)}`}
          style={boxStyle}
        >
          <span className="truncate w-full">{content}</span>
        </div>
      )}

      {type === "button" && (
        <div
          className={`w-full h-full flex items-center overflow-hidden pointer-events-none ${alignClass(styles.textAlign)}`}
          style={boxStyle}
        >
          {content}
        </div>
      )}

      {type === "badge" && (
        <div
          className="w-full h-full flex items-center justify-center pointer-events-none"
          style={boxStyle}
        >
          {content}
        </div>
      )}

      {type === "input" && (
        <div
          className="w-full h-full flex items-center border border-gray-500/40 pointer-events-none"
          style={boxStyle}
        >
          <span className="truncate opacity-70">{content}</span>
        </div>
      )}

      {type === "icon" && (
        <div
          className="w-full h-full flex items-center justify-center pointer-events-none border border-dashed border-gray-500/30"
          style={boxStyle}
        >
          {content}
        </div>
      )}

      {type === "image" && (
        <div
          className="w-full h-full flex items-center justify-center pointer-events-none border border-gray-500/40"
          style={boxStyle}
        >
          <span className="text-[10px] uppercase tracking-wider">{content}</span>
        </div>
      )}

      {selected && (
        <>
          <div
            data-sub-resize
            role="presentation"
            onMouseDown={(e) => onResizeStart?.(e, sub.id, "se")}
            className="absolute right-0 bottom-0 translate-x-1/2 translate-y-1/2 w-2.5 h-2.5 rounded-sm bg-violet-500 border border-white z-40 cursor-nwse-resize"
          />
          <span className="absolute -bottom-4 left-0 text-[8px] font-mono text-violet-500 whitespace-nowrap pointer-events-none">
            {sub.label}
          </span>
        </>
      )}
    </div>
  );
}
