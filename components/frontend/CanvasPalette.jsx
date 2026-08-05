"use client";

import { PALETTE_ITEMS } from "@/lib/canvasTypes";

export default function CanvasPalette({ onAdd, onDragStart }) {
  return (
    <div className="space-y-2">
      {PALETTE_ITEMS.map((item) => (
        <div
          key={item.type}
          draggable
          onDragStart={(e) => {
            e.dataTransfer.setData("application/canvas-type", item.type);
            e.dataTransfer.effectAllowed = "copy";
            onDragStart?.(item.type);
          }}
          onClick={() => onAdd(item.type)}
          className="flex items-center gap-3 p-3 rounded-xl bg-gray-950/60 border border-gray-800 hover:border-orange-500/50 cursor-grab active:cursor-grabbing transition-all group"
        >
          <span className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">
            {item.icon}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-gray-200 group-hover:text-orange-300">
              {item.label}
            </p>
            <p className="text-[10px] text-gray-500">{item.desc}</p>
          </div>
        </div>
      ))}
      <p className="text-[10px] text-gray-600 px-1 pt-1">
        클릭 또는 드래그하여 캔버스에 배치
      </p>
    </div>
  );
}
