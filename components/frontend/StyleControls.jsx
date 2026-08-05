"use client";

import {
  FONT_SIZE_MIN,
  FONT_SIZE_MAX,
  SHADOW_PRESETS,
  ANIMATION_PRESETS,
} from "@/lib/canvasStyleOptions";

export function FontSizeControl({ value, onChange, accent = "orange" }) {
  const accentClass = accent === "violet" ? "accent-violet-500" : "accent-orange-500";
  const focusClass =
    accent === "violet" ? "focus:border-violet-500" : "focus:border-orange-500";
  const num = Number(value) || FONT_SIZE_MIN;
  const clamped = Math.min(FONT_SIZE_MAX, Math.max(FONT_SIZE_MIN, num));

  return (
    <div className="w-full min-w-0">
      <div className="flex items-center justify-between gap-2 mb-2">
        <label className="text-[11px] text-gray-500 shrink-0">글자 크기</label>
        <div className="flex items-center gap-1.5 shrink-0">
          <input
            type="number"
            min={FONT_SIZE_MIN}
            max={FONT_SIZE_MAX}
            value={clamped}
            onChange={(e) => {
              const next = Math.min(
                FONT_SIZE_MAX,
                Math.max(FONT_SIZE_MIN, Number(e.target.value) || FONT_SIZE_MIN)
              );
              onChange(next);
            }}
            className={`w-[4.5rem] bg-gray-950 border border-gray-800 rounded-lg px-2 py-1 text-xs text-white text-right focus:outline-none ${focusClass}`}
          />
          <span className="text-[10px] text-gray-600">px</span>
        </div>
      </div>
      <input
        type="range"
        min={FONT_SIZE_MIN}
        max={FONT_SIZE_MAX}
        value={clamped}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`block w-full min-w-0 ${accentClass}`}
      />
      <p className="text-[9px] text-gray-600 mt-1">8px – 128px · 박스 자동 맞춤</p>
    </div>
  );
}

export function BorderRadiusControl({ value, onChange, accent = "orange", max = 32 }) {
  const accentClass = accent === "violet" ? "accent-violet-500" : "accent-orange-500";
  const num = Number(value) || 0;

  return (
    <div className="w-full min-w-0">
      <div className="flex items-center justify-between gap-2 mb-2">
        <label className="text-[11px] text-gray-500">모서리 둥글기</label>
        <span className="text-[11px] text-gray-400 font-mono">{num}px</span>
      </div>
      <input
        type="range"
        min={0}
        max={max}
        value={num}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`block w-full min-w-0 ${accentClass}`}
      />
    </div>
  );
}

export function ShadowControl({ value, onChange, accent = "orange" }) {
  const activeRing =
    accent === "violet"
      ? "ring-violet-500 border-violet-500/50 text-violet-300"
      : "ring-orange-500 border-orange-500/50 text-orange-300";

  return (
    <div className="w-full">
      <label className="text-[11px] text-gray-500 mb-2 block">그림자 (Box Shadow)</label>
      <div className="grid grid-cols-3 gap-1.5">
        {SHADOW_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            title={preset.label}
            onClick={() => onChange(preset.id)}
            className={`px-2 py-2 rounded-lg text-[10px] font-medium border transition-all ${
              value === preset.id
                ? `bg-gray-800 ${activeRing} ring-1`
                : "bg-gray-950 border-gray-800 text-gray-400 hover:border-gray-600 hover:text-gray-200"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function AnimationControl({ value, onChange, accent = "orange" }) {
  const activeRing =
    accent === "violet"
      ? "ring-violet-500 border-violet-500/50 text-violet-300"
      : "ring-orange-500 border-orange-500/50 text-orange-300";

  return (
    <div className="w-full">
      <label className="text-[11px] text-gray-500 mb-2 block">등장 애니메이션</label>
      <div className="grid grid-cols-2 gap-1.5">
        {ANIMATION_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => onChange(preset.id)}
            className={`px-2.5 py-2 rounded-lg text-[10px] font-medium border text-left transition-all ${
              value === preset.id
                ? `bg-gray-800 ${activeRing} ring-1`
                : "bg-gray-950 border-gray-800 text-gray-400 hover:border-gray-600 hover:text-gray-200"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>
      <p className="text-[9px] text-gray-600 mt-1.5">코드 추출 시 React/Tailwind · JSON에 반영</p>
    </div>
  );
}
