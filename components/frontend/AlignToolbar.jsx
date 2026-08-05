"use client";

import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignStartVertical,
  AlignCenterVertical,
  AlignEndVertical,
  ArrowLeftRight,
  ArrowUpDown,
} from "lucide-react";

const BTNS = [
  { id: "left", icon: AlignLeft, title: "좌측 정렬" },
  { id: "centerH", icon: AlignCenter, title: "수평 가운데" },
  { id: "right", icon: AlignRight, title: "우측 정렬" },
  { id: "top", icon: AlignStartVertical, title: "상단 정렬" },
  { id: "centerV", icon: AlignCenterVertical, title: "수직 가운데" },
  { id: "bottom", icon: AlignEndVertical, title: "하단 정렬" },
  { id: "distributeH", icon: ArrowLeftRight, title: "가로 균등 분배" },
  { id: "distributeV", icon: ArrowUpDown, title: "세로 균등 분배" },
];

export default function AlignToolbar({ count, onAlign, compact, inline }) {
  if (count < 2) return null;

  return (
    <div
      className={
        inline
          ? "flex items-center gap-1"
          : `${compact ? "p-2" : "px-3 py-2"} border-b border-gray-800 bg-gray-900/80`
      }
    >
      {!inline && (
        <p className="text-[10px] text-gray-500 mb-1.5 font-medium w-full">
          정렬 · 분배 ({count}개 선택)
        </p>
      )}
      <div className={`flex flex-wrap gap-1 ${inline ? "" : "w-full"}`}>
        {BTNS.map(({ id, icon: Icon, title }) => (
          <button
            key={id}
            type="button"
            title={title}
            onClick={() => onAlign(id)}
            className="p-1.5 rounded-md bg-gray-800 border border-gray-700 text-gray-400 hover:text-orange-300 hover:border-orange-500/40 transition-colors"
          >
            <Icon size={14} />
          </button>
        ))}
      </div>
    </div>
  );
}
